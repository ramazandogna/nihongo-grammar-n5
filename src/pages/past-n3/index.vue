<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'

import LeaveTestSheet from '@/components/LeaveTestSheet.vue'
import { Check, Headphones, Target, X } from 'lucide-vue-next'
import { BaseButton, BaseCard, SegmentedControl } from 'rei-kit'

import JlptExam from '@/components/JlptExam.vue'
import JpText from '@/components/JpText.vue'
import LearnedStamp from '@/components/LearnedStamp.vue'
import PagerNav from '@/components/PagerNav.vue'
import RevealText from '@/components/RevealText.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StudyHeader from '@/components/StudyHeader.vue'
import { usePage } from '@/lib/page'
import { notation } from '@/lib/ruby'
import { read, write } from '@/lib/quiz-store'
import { toTop } from '@/lib/scroll'
import type { Exam, ExamGroup, ExamQuestion, ExamSection } from './types'

/**
 * Past N3 papers, one question at a time, each with its reasoning.
 *
 * The papers are copyrighted and gitignored, so both the data and the audio
 * are picked up only if they exist on this machine; the public build shows
 * the page with a notice instead.
 */
const examFiles = import.meta.glob<{ default: Exam }>('/assets/past-n3/app/????-??.ts', { eager: true })
// Only the chosen papers' audio, copied beside their data — globbing the whole
// archive would put every year's MP3 into the build.
const audioFiles = import.meta.glob<string>('/assets/past-n3/app/audio/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})
const exams = Object.values(examFiles)
  .map((m) => m.default)
  .sort((a, b) => b.id.localeCompare(a.id))
const audioOf = (e: Exam) => (e.audio ? audioFiles[`/assets/past-n3/app/audio/${e.audio}`] : undefined)

usePage('/past-n3/')

const PARTS = ['文字・語彙', '文法', '読解', '聴解'] as const
type Part = (typeof PARTS)[number]
const PART_TR: Record<Part, string> = { '文字・語彙': 'Kelime', 文法: 'Gramer', 読解: 'Okuma', 聴解: 'Dinleme' }

/** Papers by year, newest first; inside a year July comes before December. */
const MONTH_TR: Record<string, string> = { '07': 'Temmuz', '12': 'Aralık' }
const years = [...new Set(exams.map((e) => e.id.slice(0, 4)))]
/*
 * Where the reader is lives in the URL (?y=2025&e=2025-12&p=文法&s=<section>&m=test),
 * so the phone's back button steps up one level — section → paper → year — instead
 * of leaving the page. Leaving an open section asks first.
 */
const route = useRoute()
const router = useRouter()
const qs = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : null)
type Q = Partial<Record<'y' | 'e' | 'p' | 's' | 'm', string>>
function go(q: Q, replace = false) {
  const query = Object.fromEntries(Object.entries(q).filter(([, v]) => v))
  // Going up to the level we came from: step back so history doesn't pile up.
  const target = router.resolve({ query }).fullPath
  if (!replace && window.history.state?.back === target) router.back()
  else if (replace) router.replace({ query })
  else router.push({ query })
}
const year = computed<string | null>({
  get: () => qs('y'),
  set: (v) => go({ y: v ?? undefined }),
})
const examsOf = (y: string) => exams.filter((e) => e.id.startsWith(y)).sort((a, b) => a.id.localeCompare(b.id))
const exam = computed<Exam | null>({
  get: () => exams.find((e) => e.id === qs('e')) ?? null,
  set: (v) => go({ y: qs('y') ?? undefined, e: v?.id }),
})
const part = computed<Part>({
  get: () => (PARTS.includes(qs('p') as Part) ? (qs('p') as Part) : '文字・語彙'),
  set: (v) => go({ y: qs('y') ?? undefined, e: qs('e') ?? undefined, p: v }, true),
})
const section = computed<ExamSection | null>({
  get: () => exam.value?.sections.find((s) => s.id === qs('s')) ?? null,
  set: (v) => go({ y: qs('y') ?? undefined, e: qs('e') ?? undefined, p: qs('p') ?? undefined, s: v?.id }),
})
const mode = computed<'learn' | 'test'>({
  get: () => (qs('m') === 'test' ? 'test' : 'learn'),
  set: (v) =>
    go({ y: qs('y') ?? undefined, e: qs('e') ?? undefined, p: qs('p') ?? undefined, s: qs('s') ?? undefined, m: v === 'test' ? 'test' : undefined }, true),
})

/* Leaving an open section — back button, a link, or the page's own back — asks first. */
const pendingLeave = ref<string | null>(null)
let leaveOk = false
function guard(to: { query: Record<string, unknown>; fullPath: string; path: string }) {
  const inSection = !!qs('s')
  const staysInSection = to.path === route.path && to.query.s === qs('s')
  if (!inSection || staysInSection || leaveOk) {
    leaveOk = false
    return true
  }
  pendingLeave.value = to.fullPath
  return false
}
onBeforeRouteUpdate(guard)
onBeforeRouteLeave(guard)
function confirmLeave() {
  const to = pendingLeave.value
  pendingLeave.value = null
  if (!to) return
  leaveOk = true
  if (window.history.state?.back === to) router.back()
  else void router.push(to)
}
const page = ref(0)
/** Picks per question number, per section: `${section.id}:${no}`. */
const picks = ref<Record<string, number>>({})
const shown = ref<Record<string, boolean>>({})
const scriptOpen = ref<Record<string, boolean>>({})

/* Learn-mode answers, kept per exam so they survive a reload and travel with sync. */
type Learned = { picks: Record<string, number>; shown: Record<string, boolean> }
const LEARN_KEY = (id: string) => `nihongo-past-n3:${id}`
watch(exam, (e) => {
  const v = e ? read<Learned>(LEARN_KEY(e.id)) : null
  picks.value = v?.picks && typeof v.picks === 'object' ? v.picks : {}
  shown.value = v?.shown && typeof v.shown === 'object' ? v.shown : {}
})
watch(
  [picks, shown],
  () => {
    if (exam.value) write(LEARN_KEY(exam.value.id), { picks: picks.value, shown: shown.value })
  },
  { deep: true },
)

watch([exam, part, section, mode], () => {
  page.value = 0
  toTop()
})
watch(page, toTop)

const sections = computed(() => exam.value?.sections.filter((s) => s.part === part.value) ?? [])
const partTabs = PARTS.map((p) => ({ value: p, label: PART_TR[p] }))
const modeTabs = [
  { value: 'learn' as const, label: 'Öğren' },
  { value: 'test' as const, label: 'Test' },
]
/**
 * A rough time for a sitting: about the real paper's pace per question.
 * Listening has none — the recording sets the pace.
 */
const examMinutes = computed(() => {
  const s = section.value
  if (!s || s.part === '聴解') return null
  const n = s.groups.reduce((m, g) => m + g.items.length, 0)
  const per = s.part === '読解' ? 3 : s.part === '文法' ? 1.5 : 1
  return Math.max(5, Math.ceil(n * per))
})

const key = (q: ExamQuestion) => `${section.value!.id}:${q.no}`
function pick(q: ExamQuestion, i: number) {
  if (picks.value[key(q)] === undefined) picks.value[key(q)] = i
}
const solved = (q: ExamQuestion) => picks.value[key(q)] !== undefined || !!shown.value[key(q)]
/**
 * One focus per page: a passage or a listening script with its questions, or
 * — for the vocabulary and grammar sets, which have neither — one question.
 */
const pages = computed<{ g: ExamGroup; items: ExamQuestion[] }[]>(() =>
  (section.value?.groups ?? []).flatMap((g) =>
    g.passage || g.script ? [{ g, items: g.items }] : g.items.map((q) => ({ g, items: [q] })),
  ),
)
/** The lines that decide the answers are marked; they stay plain until every question on the page is done. */
const groupSolved = computed(() => {
  const pg = pages.value[page.value]
  return !!pg && pg.items.every(solved)
})
const show = (s: string) => (groupSolved.value ? s : s.replace(/\[\[|\]\]/g, ''))
const itemsOf = (s: ExamSection) => s.groups.flatMap((g) => g.items)
const learnScore = (s: ExamSection) => {
  const items = itemsOf(s)
  return `${items.filter((q) => picks.value[`${s.id}:${q.no}`] !== undefined || shown.value[`${s.id}:${q.no}`]).length}/${items.length}`
}
/** The section's last submitted test (JlptExam's saved sitting), as "correct/total", or null. */
type Sitting = { submitted?: boolean; answers?: Record<string, number> }
function testScore(examId: string, s: ExamSection): string | null {
  const v = read<Sitting>(`nihongo-exam:${examId}:${s.id}`)
  if (!v?.submitted || !v.answers) return null
  const items = itemsOf(s)
  return `${items.filter((q) => v.answers![`${s.id}:${q.no}`] === q.a).length}/${items.length}`
}
const testsDone = (e: Exam) => e.sections.filter((s) => testScore(e.id, s) !== null).length
/** Bumped on the way back to a list, so saved scores are read again. */
const seen = ref(0)

/** The section's player; each conversation and question can jump it to where it starts. */
const player = ref<HTMLAudioElement | null>(null)
function playFrom(t: number) {
  const a = player.value
  if (!a) return
  a.currentTime = t
  void a.play()
}
const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

/** Back to the exam's section list. */
function closeSection() {
  section.value = null
  seen.value++
}
</script>

<template>
  <SiteLayout>
    <!-- No data on this machine -->
    <BaseCard v-if="!exams.length" class="my-8 text-center">
      <p class="font-jp text-primary text-5xl" aria-hidden="true">過去問</p>
      <p class="mt-3 font-bold">Sınav verisi bu cihazda yok.</p>
      <p class="text-ink-soft mt-1 text-[15px]">
        Geçmiş sınavlar telif hakkı nedeniyle depoya konmuyor. Verileri <code>assets/past-n3/app/</code> klasörüne
        koyunca burada açılır.
      </p>
    </BaseCard>

    <!-- Years -->
    <template v-else-if="!year">
      <section class="py-6 text-center">
        <p class="font-jp text-primary text-6xl leading-none" aria-hidden="true">過去問</p>
        <p class="text-ink-soft mt-3">Çıkmış N3 sınavları · önce yılı, sonra Temmuz ya da Aralık'ı seç</p>
      </section>
      <div class="grid grid-cols-2 gap-3">
        <BaseCard v-for="y in years" :key="y" interactive as="button" class="text-center" @click="year = y">
          <p class="text-2xl font-bold">{{ y }}</p>
          <p :key="seen" class="text-ink-soft text-sm">
            {{
              examsOf(y)
                .map((e) => MONTH_TR[e.id.slice(5)] ?? e.id.slice(5))
                .join(' · ')
            }}
          </p>
        </BaseCard>
      </div>
    </template>

    <!-- Months of a year -->
    <template v-else-if="!exam">
      <StudyHeader :title="`${year} · N3`" sub="Temmuz mu Aralık mı?" @back="year = null" />
      <div class="grid gap-3">
        <BaseCard v-for="e in examsOf(year)" :key="e.id" interactive as="button" class="text-start" @click="exam = e">
          <p class="text-lg font-bold">{{ MONTH_TR[e.id.slice(5)] ?? e.title }}</p>
          <p :key="seen" class="text-ink-soft text-sm">
            {{ testsDone(e) }}/{{ e.sections.length }} test bitti ·
            {{ e.sections.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0) }} soru ·
            <template v-if="audioOf(e)"
              ><Headphones
                class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle"
                aria-hidden="true"
              />ses var</template
            ><template v-else>ses yok</template>
          </p>
        </BaseCard>
      </div>
    </template>

    <!-- One exam: parts and their sections -->
    <template v-else-if="!section">
      <StudyHeader :title="exam.title" sub="Bir bölüm seç" @back="((exam = null), seen++)" />
      <SegmentedControl v-model="part" :options="partTabs" class="mb-4" />
      <BaseCard v-if="part === '聴解' && audioOf(exam)" class="mb-4">
        <p class="mb-2 text-sm font-semibold">
          <Headphones
            class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle"
            aria-hidden="true"
          />Dinleme sesi (bütün bölüm)
        </p>
        <audio :src="audioOf(exam)" controls preload="none" class="w-full" />
      </BaseCard>
      <div class="grid gap-3">
        <BaseCard v-for="s in sections" :key="s.id" interactive as="button" class="text-start" @click="section = s">
          <p class="jp font-bold">{{ s.title }}</p>
          <p :key="seen" class="text-ink-soft text-sm">
            {{ itemsOf(s).length }} soru · öğrenilen {{ learnScore(s) }} ·
            <span :class="testScore(exam.id, s) ? 'text-positive font-semibold' : ''">{{
              testScore(exam.id, s) ? `test ${testScore(exam.id, s)}` : 'test yok'
            }}</span>
          </p>
        </BaseCard>
      </div>
    </template>

    <!-- One section -->
    <template v-else>
      <StudyHeader v-model="mode" :title="section.title" :sub="exam.title" :tabs="modeTabs" @back="closeSection" />

      <JlptExam
        v-if="mode === 'test'"
        :key="`${exam.id}:${section.id}`"
        :exam-id="exam.id"
        :section="section"
        :audio="audioOf(exam)"
        :minutes="examMinutes"
      />
      <template v-else>
        <BaseCard v-if="page === 0" class="mb-4">
          <p class="mb-1 text-sm font-semibold">
            <Target class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle" aria-hidden="true" />Bu soru
            tipi nasıl çözülür?
          </p>
          <p class="text-[15px]">{{ section.how }}</p>
        </BaseCard>
        <BaseCard v-if="section.part === '聴解' && audioOf(exam)" class="mb-4">
          <p class="text-ink-soft mb-1 text-sm">
            <Headphones class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle" aria-hidden="true" />Ses
            · her sorunun “▶” düğmesi sesi o soruya götürür
          </p>
          <audio ref="player" :src="audioOf(exam)" controls preload="metadata" class="w-full" />
        </BaseCard>

        <div v-for="({ g, items }, gi) in pages" v-show="page === gi" :key="gi" class="grid gap-4">
          <!-- Reading passage -->
          <BaseCard v-if="g.passage">
            <JpText v-if="g.title" :text="g.title" as="h2" class="mb-2 text-xl font-bold" />
            <div v-for="(p, pi) in g.passage" :key="pi" class="mb-3">
              <JpText :text="show(p.jp)" as="p" class="text-[1.2rem] leading-[2.2]" />
              <p class="text-ink-soft text-[15px]"><RevealText :text="p.tr" /></p>
            </div>
          </BaseCard>

          <!-- Listening script: hidden until asked for, so the ear goes first -->
          <BaseCard v-if="g.script">
            <div class="flex items-center justify-between gap-3">
              <JpText :text="g.title ?? 'Dinleme'" as="h2" class="text-lg font-bold" />
              <BaseButton
                v-if="g.start !== undefined && audioOf(exam)"
                size="sm"
                class="ms-auto"
                @click="playFrom(g.start)"
              >
                ▶ {{ clock(g.start) }}
              </BaseButton>
              <BaseButton
                size="sm"
                variant="secondary"
                @click="scriptOpen[`${section.id}:${gi}`] = !scriptOpen[`${section.id}:${gi}`]"
              >
                {{ scriptOpen[`${section.id}:${gi}`] ? 'Metni gizle' : 'Metni göster' }}
              </BaseButton>
            </div>
            <p v-if="!scriptOpen[`${section.id}:${gi}`]" class="text-ink-soft mt-2 text-sm">
              Önce sesi dinleyip cevapla; anlamadıysan metni aç.
            </p>
            <div v-else class="mt-3 grid gap-3">
              <div v-for="(l, li) in g.script" :key="li" class="flex gap-3">
                <span v-if="l.who" class="jp text-primary w-10 shrink-0 pt-1.5 font-bold">{{ l.who }}</span>
                <div class="min-w-0">
                  <JpText :text="show(l.jp)" as="p" class="text-[1.15rem] leading-[2.2]" />
                  <p class="text-ink-soft text-[15px]"><RevealText :text="l.tr" /></p>
                </div>
              </div>
            </div>
          </BaseCard>

          <!-- Questions -->
          <BaseCard v-for="q in items" :key="q.no">
            <div class="flex items-center justify-between">
              <p class="text-ink-soft text-sm">Soru {{ q.no }}</p>
              <BaseButton v-if="q.start !== undefined && audioOf(exam)" size="sm" @click="playFrom(q.start)">
                ▶ Bu sorudan dinle · {{ clock(q.start) }}
              </BaseButton>
            </div>
            <JpText :text="q.q" as="p" class="text-[1.25rem] leading-[2.2]" />
            <div class="mt-3 grid gap-2">
              <button
                v-for="(o, oi) in q.opts"
                :key="oi"
                type="button"
                class="control focus-ring rounded-control press jp px-3 py-2 text-start text-lg leading-loose [--control-border-width:2px]"
                :class="[
                  solved(q) && oi === q.a ? 'bg-positive/15 [--surface-border-color:var(--color-positive)]' : '',
                  picks[key(q)] === oi && oi !== q.a
                    ? 'bg-negative/15 [--surface-border-color:var(--color-negative)]'
                    : '',
                ]"
                :disabled="picks[key(q)] !== undefined"
                :aria-pressed="picks[key(q)] === oi"
                @click="pick(q, oi)"
              >
                <span class="text-ink-soft me-2 text-sm">{{ oi + 1 }}</span><span v-html="notation(o)" />
              </button>
            </div>
            <BaseButton v-if="!solved(q)" variant="ghost" size="sm" class="mt-2" @click="shown[key(q)] = true">
              Bilemedim, çözümü göster
            </BaseButton>
            <div
              v-else
              class="bg-surface rounded-control mt-3 border-s-4 px-3 py-2 text-[15px]"
              :class="picks[key(q)] === q.a ? 'border-positive' : 'border-negative'"
            >
              <p class="font-bold">
                <template v-if="picks[key(q)] === q.a"
                  ><Check
                    class="me-1 inline size-[1.1em] shrink-0 -translate-y-px align-middle"
                    aria-hidden="true"
                  />Doğru!</template
                ><template v-else>Doğrusu {{ q.a + 1 }}</template>
              </p>
              <p v-html="notation(q.why)" />
              <ul v-if="q.whyNot" class="mt-2 grid gap-1">
                <li v-for="(w, wi) in q.whyNot" v-show="wi !== q.a && w" :key="wi" class="flex gap-1.5">
                  <X class="text-negative mt-1 size-4 shrink-0" aria-hidden="true" /><span
                    ><b class="jp">{{ wi + 1 }}. <span v-html="notation(q.opts[wi] ?? '')" /></b> —
                    <span v-html="notation(w)"
                  /></span>
                </li>
              </ul>
            </div>
          </BaseCard>
        </div>
        <!-- One stamp per section, once its last page is reached -->
        <LearnedStamp v-if="page === pages.length - 1" :section-id="`${exam.id}:${section.id}`" />
        <PagerNav v-if="pages.length > 1" v-model="page" :count="pages.length" />
      </template>
    </template>
    <LeaveTestSheet :open="pendingLeave !== null" @leave="confirmLeave" @stay="pendingLeave = null" />
  </SiteLayout>
</template>
