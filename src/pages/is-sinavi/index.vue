<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { BaseButton, SegmentedControl } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import LearnedStamp from '@/components/LearnedStamp.vue'
import MasteryQuiz from '@/components/MasteryQuiz.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StudyHeader from '@/components/StudyHeader.vue'
import TypedQuiz from '@/components/chukyu/TypedQuiz.vue'
import { usePage } from '@/lib/page'
import { accuracy, loadHistory } from '@/lib/quiz-store'
import { toTop } from '@/lib/scroll'
import { logSession } from '@/lib/study-log'
import { EASY, BLANKS, CONVERT, CRITERIA, CRITERIA_NOTE, DEFINITION, POLITE, RP, RULES, RULE_TRAP, SHEETS, VERBS } from './prep'
import { KEY } from './bunpo-key'
import { notation } from '@/lib/ruby'
import { ITEMS as BP, SECTIONS as BP_SECTIONS } from './bunpo'
import { MODEL, OUTLINE, SECTION_TR, SPEECH, TEMPLATE, THEMES, TIPS } from './sakubun'
import { POOLS, VOCAB, build, labelOf } from './quiz'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The three business-Japanese exams as three small apps: role-play, the
 * written test, keigo. Each has “Çalış” (every line with furigana and its
 * Turkish) and “Test”. Where the reader is lives in the URL (?app=&tab=&set=).
 */
usePage('/is-sinavi/')

type App = 'bunpo' | 'rp' | 'yazili' | 'keigo' | 'sakubun' | 'speech'
const APPS: { id: App; icon: string; title: string; sub: string; when: string }[] = [
  { id: 'bunpo', icon: '文', title: 'Bunpō · Goi', sub: 'Öğretmenin verdiği liste: 8 bölüm, 74 madde', when: '15 Aralık Salı' },
  { id: 'rp', icon: '話', title: 'Rol Yapma', sub: 'A · B · C konuşmaları, sadece puan getiren cümleler', when: '14 Aralık' },
  { id: 'yazili', icon: '書', title: 'Yazılı Sınav', sub: 'Kâğıt A–D boşlukları, 40 kelime, okunuş', when: '14 Aralık' },
  { id: 'keigo', icon: '敬', title: 'Keigo', sub: '尊敬語・謙譲語, kibar kelimeler, cümle çevirme', when: '5 dk sınav' },
  { id: 'sakubun', icon: '作', title: 'Kompozisyon (意見文)', sub: 'Her konuya uyan 6 adımlık şablon, örnek yazı', when: '15 Aralık' },
  { id: 'speech', icon: '声', title: 'Konuşma (スピーチ)', sub: 'Zamanımı nasıl kullanıyorum · cümle cümle', when: '16 Aralık' },
]
const TESTS: Record<App, string[]> = {
  bunpo: [...BP_SECTIONS.map((x) => `bp-${x.id}`), 'bp-mean', 'bp-all'],
  rp: ['rp-A-n', 'rp-A-h', 'rp-B-n', 'rp-B-h', 'rp-C-n', 'rp-C-h', 'rp-all'],
  yazili: ['ws-choice', 'ws-typed', 'vo-read', 'vo-mean'],
  keigo: ['kg-son', 'kg-ken', 'kg-pol', 'kg-cv', 'kg-type'],
  sakubun: ['sk-step', 'sk-pat', 'sk-type', 'sk-model'],
  speech: ['sp-next', 'sp-how'],
}

const route = useRoute()
const router = useRouter()
const qs = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : null)
function go(q: Partial<Record<'app' | 'tab' | 'set', string | null>>, replace = false) {
  const query = Object.fromEntries(Object.entries(q).filter(([, v]) => v)) as Record<string, string>
  void (replace ? router.replace({ query }) : router.push({ query }))
}
const app = computed(() => APPS.find((a) => a.id === qs('app')) ?? null)
const tabs = [
  { value: 'learn' as const, label: 'Çalış' },
  { value: 'test' as const, label: 'Test' },
]
const tab = computed<'learn' | 'test'>({
  get: () => (qs('tab') === 'test' ? 'test' : 'learn'),
  set: (v) => go({ app: qs('app'), tab: v }, true),
})
const setId = computed(() => (qs('set') && POOLS[qs('set')!] ? qs('set') : null))
watch(() => [qs('app'), qs('tab'), qs('set')], toTop)

/* ── Test runs ── */
const mounted = ref(false)
onMounted(() => (mounted.value = true))
const tick = ref(0)
const keyOf = (id: string) => `is-sinavi:${id}`
const score = (id: string) => {
  void tick.value
  if (!mounted.value) return null
  const h = loadHistory(keyOf(id))
  return h.length ? accuracy(h.at(-1)!) : null
}
let startedAt = Date.now()
watch(setId, (v) => v && (startedAt = Date.now()), { immediate: true })
const minutes = () => Math.min(60, Math.max(1, Math.round((Date.now() - startedAt) / 60000)))
function onChoiceFinish() {
  const id = setId.value
  if (!id) return
  queueMicrotask(() => {
    const last = loadHistory(keyOf(id)).at(-1)
    logSession({ kind: 'quiz', exam: 'biz', minutes: minutes(), correct: (last?.tries ?? 0) - (last?.wrong ?? 0), total: last?.tries ?? 0 })
    tick.value++
  })
}
function onTypedFinish(_r: unknown, t: { tries: number; wrong: number }) {
  logSession({ kind: 'quiz', exam: 'biz', minutes: minutes(), correct: t.tries - t.wrong, total: t.tries })
  tick.value++
}
const running = computed(() => (setId.value ? { id: setId.value, ...POOLS[setId.value]! } : null))
const pool = computed(() => running.value?.keys() ?? [])
const typed = computed(() => running.value?.typed?.() ?? [])

/* ── Learn state ── */
const rpSet = ref<'A' | 'B' | 'C'>('A')
const rp = computed(() => RP.find((s) => s.id === rpSet.value)!)
const hideMine = ref(false)
const easy = ref<'easy' | 'full'>('easy')
const steps = computed(() => (easy.value === 'easy' ? EASY[rpSet.value] : rp.value.steps))
const shown = ref(new Set<string>())
const reveal = (k: string) => (shown.value = new Set(shown.value).add(k))
watch([rpSet, hideMine, easy], () => (shown.value = new Set()))

const wsPart = ref<'sheets' | 'vocab'>('sheets')
const kgPart = ref<'verbs' | 'words' | 'rules' | 'convert'>('verbs')
const skPart = ref<'template' | 'model' | 'outline'>('template')
const hideSpeech = ref(false)
const bpSec = ref('key')
const keyHtml = (s: string) => notation(s).replace(/【(.+?)】/g, '<b class="key-ans">$1</b>')
const filled = (q: string, show: string) => q.replace('（　）', `[[${show}]]`)
</script>

<template>
  <SiteLayout>
    <!-- ── A test running ── -->
    <template v-if="app && running">
      <StudyHeader :title="running.title" :sub="`${app.title} · her soru 2 kez doğru bilinene kadar`" @back="go({ app: app.id, tab: 'test' })" />
      <MasteryQuiz
        v-if="!running.typed"
        :key="running.id"
        :pool="pool"
        :build="build"
        :label="labelOf"
        :storage-key="keyOf(running.id)"
        @finish="onChoiceFinish"
      >
        <template #actions>
          <BaseButton variant="ghost" @click="go({ app: app.id, tab: 'test' })">Testlere dön</BaseButton>
        </template>
      </MasteryQuiz>
      <TypedQuiz v-else :key="running.id" :items="typed" :storage-key="keyOf(running.id)" @finish="onTypedFinish">
        <template #actions>
          <BaseButton variant="ghost" @click="go({ app: app.id, tab: 'test' })">Testlere dön</BaseButton>
        </template>
      </TypedQuiz>
    </template>

    <!-- ── One app ── -->
    <template v-else-if="app">
      <StudyHeader v-model="tab" :title="`${app.icon} ${app.title}`" :sub="app.sub" :tabs="tabs" @back="go({})">
        <!-- Tests -->
        <div v-if="tab === 'test'" class="test-open grid gap-2">
          <p class="text-ink-soft px-1 text-sm">
            Her test kısa: bir soruyu 2 kez doğru bilince biter. Seçeneklerin altında Türkçesi çıkar.
          </p>
          <button
            v-for="id in TESTS[app.id]"
            :key="id"
            type="button"
            class="surface rounded-card focus-ring press flex items-center gap-3 px-4 py-3 text-start"
            @click="go({ app: app.id, tab: 'test', set: id })"
          >
            <span class="min-w-0 flex-1">
              <span class="block font-semibold">{{ POOLS[id]!.title }}</span>
              <span class="text-ink-soft block text-sm">{{ POOLS[id]!.sub }}</span>
            </span>
            <span v-if="score(id) !== null" class="text-primary shrink-0 text-sm font-bold tabular-nums">%{{ score(id) }}</span>
            <AppIcon name="chevron-right" class="text-ink-soft size-5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <!-- Role-play: learn -->
        <div v-else-if="app.id === 'rp'" class="learn-open">
          <SegmentedControl
            v-model="rpSet"
            :options="RP.map((s) => ({ value: s.id, label: `${s.id} · ${s.lesson}` }))"
            class="seg mb-3"
          />
          <div class="surface rounded-card mb-3 px-4 py-3">
            <p class="font-bold">{{ rp.title }}</p>
            <p class="text-ink-soft text-sm">{{ rp.roles }}</p>
            <p class="mt-1 text-[15px]">{{ rp.situation }}</p>
            <div v-for="c in rp.card ?? []" :key="c.jp" class="bg-muted rounded-control mt-2 px-3 py-2">
              <JpText :text="c.jp" as="p" class="leading-[2]" />
              <p class="text-ink-soft text-sm">{{ c.tr }}</p>
            </div>
          </div>

          <details class="surface rounded-card mb-3 px-4 py-3">
            <summary class="cursor-pointer font-semibold">Geçme ölçütleri (öğretmen neye bakıyor?)</summary>
            <ul class="mt-2 grid gap-2">
              <li v-for="c in CRITERIA" :key="c.jp">
                <JpText :text="c.jp" as="p" class="leading-[2]" />
                <p class="text-ink-soft text-sm">{{ c.tr }}</p>
              </li>
            </ul>
            <p class="mt-2 text-sm">{{ CRITERIA_NOTE }}</p>
          </details>

          <SegmentedControl
            v-model="easy"
            :options="[
              { value: 'easy', label: 'Kolay versiyon' },
              { value: 'full', label: 'Tam metin' },
            ]"
            class="seg seg mb-2"
          />
          <p v-if="easy === 'easy'" class="text-ink-soft mb-2 px-1 text-sm">Geçmek için yeterli kısa cümleler. Öğretmen uzun konuşsa da sen bunları söyle.</p>
          <button
            type="button"
            class="text-primary focus-ring rounded-control mb-2 flex items-center gap-2 px-1 text-sm font-semibold"
            @click="hideMine = !hideMine"
          >
            <AppIcon :name="hideMine ? 'eye' : 'eye-off'" class="size-4" aria-hidden="true" />
            {{ hideMine ? 'Kendi cümlelerimi göster' : 'Kendi cümlelerimi gizle (ezber kontrolü)' }}
          </button>

          <ol class="grid gap-2">
            <li v-for="(st, i) in steps" :key="i" :style="{ '--stagger': i }" class="learn-card grid gap-1.5">
              <div v-if="st.cue" class="bg-muted rounded-card me-8 px-3 py-2">
                <p class="text-ink-soft text-xs font-bold">Öğretmen</p>
                <JpText :text="st.cue" as="p" class="leading-[2]" />
                <p class="text-ink-soft text-sm">{{ st.cueTr }}</p>
              </div>
              <div class="surface border-primary rounded-card ms-8 border-s-4 px-3 py-2">
                <p class="text-primary text-xs font-bold">Sen</p>
                <p class="text-[15px] font-semibold">{{ st.tr }}</p>
                <button
                  v-if="hideMine && !shown.has(`${rpSet}${i}`)"
                  type="button"
                  class="bg-muted rounded-control text-ink-soft focus-ring mt-1 w-full px-3 py-2 text-sm"
                  @click="reveal(`${rpSet}${i}`)"
                >
                  Önce kendin söyle, sonra dokun
                </button>
                <JpText v-else :text="st.say" as="p" class="jp text-lg leading-[2.1]" />
                <p v-if="st.tip" class="text-ink-soft flex items-start gap-2 text-sm">
                  <span class="icon-plate size-6" aria-hidden="true"><AppIcon name="tip" class="size-3.5" /></span><span class="min-w-0 self-center">{{ st.tip }}</span>
                </p>
              </div>
            </li>
          </ol>
          <p class="text-ink-soft mt-3 px-1 text-sm">
            İşaretli kısımlar puan getiren kalıplar. Öğretmenin cümleleri birebir aynı olmayabilir; anlamını yakalayıp kalıbı söylemen yeter.
          </p>
          <LearnedStamp :section-id="`rp-${rpSet}`" class="mt-4" />
        </div>

        <!-- Written test: learn -->
        <div v-else-if="app.id === 'yazili'" class="learn-open">
          <SegmentedControl
            v-model="wsPart"
            :options="[
              { value: 'sheets', label: 'Kâğıt A–D' },
              { value: 'vocab', label: 'Kelimeler' },
            ]"
            class="seg seg mb-3"
          />
          <template v-if="wsPart === 'sheets'">
            <section v-for="sh in SHEETS" :key="sh.id" class="surface rounded-card mb-3 px-4 py-3">
              <p class="font-bold">{{ sh.title }}</p>
              <p class="bg-muted rounded-control jp my-2 px-3 py-1.5 text-[15px]">［ {{ sh.box.join('・') }} ］</p>
              <ol class="grid gap-2.5">
                <li v-for="b in BLANKS.filter((x) => x.sheet === sh.id)" :key="b.id">
                  <JpText :text="`${b.id.slice(1)}. ${filled(b.q, b.show)}`" as="p" class="leading-[2.1]" />
                  <p class="text-ink-soft text-sm">{{ b.tr }}</p>
                  <p v-if="b.note" class="flex items-start gap-2 text-sm"><span class="icon-plate size-7" aria-hidden="true"><AppIcon name="tip" class="size-4" /></span><span class="min-w-0 self-center">{{ b.note }}</span></p>
                </li>
              </ol>
              <div v-if="sh.id === 'B'" class="border-line mt-3 border-t pt-2">
                <JpText :text="DEFINITION.q" as="p" class="leading-[2]" />
                <JpText :text="`→ ${DEFINITION.options[DEFINITION.answer]!.jp}`" as="p" class="leading-[2]" />
                <p class="text-ink-soft text-sm">{{ DEFINITION.options[DEFINITION.answer]!.tr }}</p>
              </div>
            </section>
            <LearnedStamp section-id="yazili-sheets" class="mt-2" />
          </template>
          <template v-else>
            <ul class="grid gap-1.5">
              <li v-for="v in VOCAB" :key="v.id" class="surface rounded-card flex items-baseline gap-3 px-4 py-2">
                <JpText :text="v.ruby" as="span" class="jp shrink-0 text-lg leading-[2]" />
                <span class="text-[15px]">{{ v.tr }}</span>
              </li>
            </ul>
            <LearnedStamp section-id="yazili-vocab" class="mt-4" />
          </template>
        </div>

        <!-- Bunpo: learn -->
        <div v-else-if="app.id === 'bunpo'" class="learn-open bunpo-big">
          <div class="mb-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              class="rounded-control focus-ring px-3 py-1.5 text-sm font-semibold"
              :class="bpSec === 'key' ? 'bg-primary text-on-primary' : 'bg-muted'"
              @click="bpSec = 'key'"
            >
              Çözümlü test
            </button>
            <button
              v-for="sec in BP_SECTIONS"
              :key="sec.id"
              type="button"
              class="rounded-control focus-ring px-3 py-1.5 text-sm font-semibold"
              :class="bpSec === sec.id ? 'bg-primary text-on-primary' : 'bg-muted'"
              @click="bpSec = sec.id"
            >
              {{ sec.id }}
            </button>
          </div>
          <template v-if="bpSec === 'key'">
            <p class="text-ink-soft mb-2 px-1 text-sm">できる日本語 中級 4課 ことば・文法まとめ · 4 sayfa, sırasıyla, cevaplar renkli.</p>
            <section v-for="sec in KEY" :key="sec.title" class="surface rounded-card mb-3 px-4 py-3">
              <p class="text-primary text-lg font-bold">{{ sec.title }}</p>
              <p class="jp text-[15px] leading-[2]" v-html="notation(sec.instr)" />
              <p class="text-ink-soft text-sm">{{ sec.instrTr }}</p>
              <p v-if="sec.box" class="bg-muted rounded-control jp my-2 px-3 py-1 leading-[2]" v-html="`［ ${notation(sec.box)} ］`" />
              <ol class="grid gap-3">
                <li v-for="(l, i) in sec.lines" :key="i" class="border-line border-t pt-2 first:border-0 first:pt-0">
                  <p class="jp text-[16px] leading-[2.3]"><b v-if="l.n" class="me-1">{{ l.n }}</b><span v-html="keyHtml(l.jp)" /></p>
                  <p class="text-ink-soft text-sm">{{ l.tr }}</p>
                  <p v-if="l.note" class="jp text-sm leading-[2]" v-html="notation(l.note)" />
                </li>
              </ol>
            </section>
          </template>
          <template v-else>
          <p class="mb-2 px-1 font-bold">{{ BP_SECTIONS.find((x) => x.id === bpSec)!.title }}</p>
          <ul class="grid gap-2">
            <li v-for="it in BP.filter((x) => x.sec === bpSec)" :key="it.id" class="surface rounded-card px-4 py-2">
              <p class="flex flex-wrap items-baseline gap-x-2">
                <JpText :text="it.w" as="b" class="jp text-primary text-lg leading-[2]" />
                <span class="text-[15px]">{{ it.tr }}</span>
              </p>
              <JpText v-if="it.note" :text="it.note" as="p" class="text-sm leading-[2]" />
              <JpText :text="it.ex" as="p" class="jp leading-[2.1]" />
              <p class="text-ink-soft text-sm">{{ it.exTr }}</p>
            </li>
          </ul>
          <LearnedStamp :section-id="`bunpo-${bpSec}`" class="mt-4" />
          </template>
        </div>

        <!-- Essay: learn -->
        <div v-else-if="app.id === 'sakubun'" class="learn-open">
          <SegmentedControl
            v-model="skPart"
            :options="[
              { value: 'template', label: 'Şablon' },
              { value: 'model', label: 'Örnek yazı' },
              { value: 'outline', label: 'Yeni konu' },
            ]"
            class="seg seg mb-3"
          />
          <template v-if="skPart === 'template'">
            <p class="text-ink-soft mb-2 px-1 text-sm">45 dk · en az 400 karakter · 3 konudan biri. Bu 6 adım her konuya uyar.</p>
            <ol class="grid gap-2">
              <li v-for="t in TEMPLATE" :key="t.step" class="surface border-primary rounded-card border-s-4 px-4 py-3">
                <p class="text-xs font-bold"><span class="text-primary">{{ t.step }}.</span> <JpText :text="t.name" as="span" /> · {{ t.nameTr }} · ~{{ t.chars }} karakter</p>
                <JpText :text="t.jp" as="p" class="jp text-lg leading-[2.1]" />
                <p class="text-ink-soft text-sm">{{ t.tr }}</p>
              </li>
            </ol>
            <ul class="surface rounded-card mt-3 grid gap-1 px-4 py-3 text-[15px]">
              <li v-for="x in TIPS" :key="x">{{ x }}</li>
            </ul>
            <LearnedStamp section-id="sakubun-template" class="mt-4" />
          </template>
          <template v-else-if="skPart === 'model'">
            <ol class="grid gap-2">
              <li v-for="(m, i) in MODEL" :key="i" class="surface rounded-card px-4 py-2">
                <p class="text-primary text-xs font-bold">{{ m.step }}. {{ TEMPLATE[m.step - 1]!.nameTr }}</p>
                <JpText :text="m.jp" as="p" class="jp leading-[2.1]" />
                <p class="text-ink-soft text-sm">{{ m.tr }}</p>
              </li>
            </ol>
            <LearnedStamp section-id="sakubun-model" class="mt-4" />
          </template>
          <template v-else>
            <div class="surface rounded-card mb-3 px-4 py-3">
              <JpText :text="OUTLINE.theme" as="p" class="font-bold leading-[2]" />
              <p class="text-ink-soft text-sm">{{ OUTLINE.themeTr }} — şablonla kısa bir iskelet:</p>
            </div>
            <ol class="grid gap-2">
              <li v-for="(l, i) in OUTLINE.lines" :key="i" class="surface rounded-card px-4 py-2">
                <p class="text-primary text-xs font-bold">{{ i + 1 }}. {{ TEMPLATE[i]!.nameTr }}</p>
                <JpText :text="l.jp" as="p" class="jp leading-[2.1]" />
                <p class="text-ink-soft text-sm">{{ l.tr }}</p>
              </li>
            </ol>
            <p class="mt-3 px-1 text-sm font-semibold">Alıştırma konuları (aynı şablonla dene):</p>
            <ul class="mt-1 grid gap-1">
              <li v-for="t in THEMES" :key="t.jp" class="bg-muted rounded-control px-3 py-1.5">
                <JpText :text="t.jp" as="span" class="jp leading-[2]" /> <span class="text-ink-soft text-sm">· {{ t.tr }}</span>
              </li>
            </ul>
          </template>
        </div>

        <!-- Speech: learn -->
        <div v-else-if="app.id === 'speech'" class="learn-open">
          <p class="text-ink-soft mb-2 px-1 text-sm">En fazla 3 dakika. Önce Türkçesine bakıp Japoncasını sesli söyle, sonra kontrol et.</p>
          <button
            type="button"
            class="text-primary focus-ring rounded-control mb-2 flex items-center gap-2 px-1 text-sm font-semibold"
            @click="hideSpeech = !hideSpeech"
          >
            <AppIcon :name="hideSpeech ? 'eye' : 'eye-off'" class="size-4" aria-hidden="true" />
            {{ hideSpeech ? 'Japoncayı göster' : 'Japoncayı gizle (ezber kontrolü)' }}
          </button>
          <ol class="grid gap-2">
            <li v-for="l in SPEECH" :key="l.n" class="surface rounded-card px-4 py-2">
              <p class="text-primary text-xs font-bold">{{ l.n }} · {{ SECTION_TR[l.section] ?? l.section }}</p>
              <p class="text-[15px] font-semibold">{{ l.tr }}</p>
              <button
                v-if="hideSpeech && !shown.has(`sp${l.n}`)"
                type="button"
                class="bg-muted rounded-control text-ink-soft focus-ring mt-1 w-full px-3 py-2 text-sm"
                @click="reveal(`sp${l.n}`)"
              >
                Önce kendin söyle, sonra dokun
              </button>
              <JpText v-else :text="l.jp" as="p" class="jp leading-[2.1]" />
            </li>
          </ol>
          <LearnedStamp section-id="speech" class="mt-4" />
        </div>

        <!-- Keigo: learn -->
        <div v-else class="learn-open">
          <SegmentedControl
            v-model="kgPart"
            :options="[
              { value: 'verbs', label: 'Fiiller' },
              { value: 'words', label: 'Kelimeler' },
              { value: 'rules', label: 'Kurallar' },
              { value: 'convert', label: 'Cümleler' },
            ]"
            class="seg seg mb-3"
          />
          <p class="rounded-control border-negative bg-muted mb-3 border-s-4 px-3 py-2 text-sm">{{ RULE_TRAP }}</p>

          <div v-if="kgPart === 'verbs'" class="surface rounded-card overflow-hidden">
            <div class="text-ink-soft grid grid-cols-[1fr_1.3fr_1.3fr] gap-2 px-3 py-2 text-xs font-bold">
              <span>Fiil</span><span>尊敬語 (o yapar)</span><span>謙譲語 (ben yaparım)</span>
            </div>
            <div
              v-for="v in VERBS"
              :key="v.plain"
              class="border-line grid grid-cols-[1fr_1.3fr_1.3fr] items-start gap-2 border-t px-3 py-2"
            >
              <span><JpText :text="v.plain" as="span" class="jp block leading-[2]" /><span class="text-ink-soft text-xs">{{ v.tr }}</span></span>
              <JpText :text="v.sonkei.join('、') || '—'" as="span" class="jp leading-[2]" />
              <JpText :text="v.kenjo.join('、') || '—'" as="span" class="jp leading-[2]" />
            </div>
          </div>

          <ul v-else-if="kgPart === 'words'" class="grid gap-1.5">
            <li v-for="p in POLITE" :key="p.plain" class="surface rounded-card px-4 py-2">
              <p class="flex flex-wrap items-baseline gap-x-2">
                <JpText :text="p.plain" as="span" class="jp" /> →
                <JpText :text="p.polite" as="b" class="jp text-primary text-lg leading-[2]" />
                <span class="text-ink-soft text-sm">({{ p.tr }})</span>
              </p>
              <p v-if="p.ex" class="text-sm"><JpText :text="p.ex" as="span" class="jp leading-[2]" /> · {{ p.exTr }}</p>
            </li>
          </ul>

          <div v-else-if="kgPart === 'rules'" class="grid gap-2">
            <section v-for="r in RULES" :key="r.name" class="surface rounded-card px-4 py-3">
              <JpText :text="r.name" as="p" class="font-bold leading-[2]" />
              <JpText :text="r.pattern" as="p" class="jp text-primary leading-[2]" />
              <p class="text-[15px]">{{ r.tr }}</p>
              <JpText v-for="e in r.ex" :key="e" :text="`・${e}`" as="p" class="jp leading-[2]" />
            </section>
          </div>

          <ol v-else class="grid gap-2">
            <li v-for="c in CONVERT" :key="c.id" class="surface rounded-card px-4 py-3">
              <p class="text-ink-soft text-sm">{{ c.qTr }}</p>
              <JpText :text="c.q" as="p" class="jp leading-[2]" />
              <JpText :text="`→ ${c.answer}`" as="p" class="jp text-primary text-lg font-semibold leading-[2.1]" />
            </li>
          </ol>
          <LearnedStamp :section-id="`keigo-${kgPart}`" class="mt-4" />
        </div>
      </StudyHeader>
    </template>

    <!-- ── The three apps ── -->
    <template v-else>
      <section class="py-5">
        <p class="font-jp text-primary text-4xl leading-none" aria-hidden="true">ビジネス日本語</p>
        <h1 class="mt-2 text-xl font-bold">Sınav uygulamaları</h1>
        <p class="text-ink-soft text-sm">Her sınav ayrı: önce Çalış, sonra kısa testler. Her Japonca satırın altında Türkçesi var.</p>
      </section>
      <div class="grid gap-3">
        <button
          v-for="(a, i) in APPS"
          :key="a.id"
          type="button"
          :style="{ '--stagger': i }"
          class="learn-card surface rounded-card focus-ring press lift flex items-center gap-3 p-4 text-start"
          @click="go({ app: a.id })"
        >
          <span class="font-jp bg-primary text-on-primary rounded-control grid size-12 shrink-0 place-items-center text-2xl" aria-hidden="true">{{
            a.icon
          }}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-lg font-bold">{{ i + 1 }}. {{ a.title }}</span>
            <span class="text-ink-soft block text-sm">{{ a.sub }}</span>
            <span class="text-primary block text-xs font-bold">{{ a.when }}</span>
          </span>
          <AppIcon name="chevron-right" class="text-ink-soft size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
      <p class="mt-4 text-center text-sm">
        <RouterLink to="/chukyu1/" class="text-primary font-semibold">Tüm dönem sonu sınavları →</RouterLink>
      </p>
    </template>
  </SiteLayout>
</template>
