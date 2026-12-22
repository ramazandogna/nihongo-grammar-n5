<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { BaseButton, BaseCard, BaseSheet } from 'rei-kit'
import { Lightbulb, Target } from 'lucide-vue-next'

import AppIcon from '@/components/AppIcon.vue'
import JpText from '@/components/JpText.vue'
import LearnedStamp from '@/components/LearnedStamp.vue'
import MasteryQuiz, { type Question } from '@/components/MasteryQuiz.vue'
import RevealText from '@/components/RevealText.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import StampToggle from '@/components/StampToggle.vue'
import StudyHeader from '@/components/StudyHeader.vue'
import StudyTabs from '@/components/StudyTabs.vue'
import { learnedKey, logLearnedOnce } from '@/lib/learned'
import { usePage } from '@/lib/page'
import { rubyWord } from '@/lib/ruby'
import { loadRun } from '@/lib/quiz-store'
import { shuffle } from '@/lib/shuffle'
import { requestSync } from '@/lib/sync'
import { GROUPS, readingTraps, type Group, type Word } from './data'

usePage('/n3-kelime/')

type Tab = Group['id'] | 'test'
const tab = ref<Tab>('body')
const tabs = [...GROUPS.map((g) => ({ value: g.id as Tab, label: g.title })), { value: 'test' as Tab, label: 'Test' }]

/* ── öğrendim ── */
const LEARNED_KEY = 'nihongo-kelime:learned'
const learned = ref(new Set<string>())
onMounted(() => {
  try {
    const raw = localStorage.getItem(LEARNED_KEY)
    if (raw) learned.value = new Set(JSON.parse(raw) as string[])
  } catch {
    /* depolama yok */
  }
})
function toggleLearned(w: string) {
  const s = new Set(learned.value)
  if (s.has(w)) s.delete(w)
  else {
    s.add(w)
    logLearnedOnce(learnedKey('/n3-kelime/', w))
  }
  learned.value = s
  try {
    localStorage.setItem(LEARNED_KEY, JSON.stringify([...s]))
    requestSync()
  } catch {
    /* depolama yok */
  }
}
const doneIn = (g: Group) => g.words.filter((w) => learned.value.has(w.w)).length

/* ── detay ── */
const open = ref<Word | null>(null)
const sheet = computed({
  get: () => open.value !== null,
  set: (v: boolean) => {
    if (!v) open.value = null
  },
})
const kana = (w: Word) => w.w === w.r || !/[㐀-鿿々]/.test(w.w)
const sectionsOf = (g: Group) =>
  g.subs.length ? g.subs.map((s) => ({ ...s, words: g.words.filter((w) => w.sub === s.id) })) : [{ id: 'all', label: '', words: g.words }]

/* ── test ── */
const running = ref<{ key: string; title: string; pool: string[] } | null>(null)
const ALL = GROUPS.flatMap((g) => g.words.map((w) => ({ g, w })))
const keyOf = (g: Group, w: Word) => `${g.id}:${w.w}`
const byKey = new Map(ALL.map((x) => [keyOf(x.g, x.w), x]))
function start(g: Group | null) {
  const pool = shuffle(g ? g.words.map((w) => keyOf(g, w)) : ALL.map((x) => keyOf(x.g, x.w)))
  // The general test draws 40 at random: an open run keeps its own 40, so it
  // resumes on the same question like every other test.
  const open = g ? null : loadRun<string>('kelime:all')
  const keep = open?.current != null && open.pool.every((k) => byKey.has(k)) ? open.pool : null
  running.value = {
    key: g ? `kelime:${g.id}` : 'kelime:all',
    title: g ? `${g.jp} · ${g.title} testi` : 'Genel test',
    pool: g ? pool : (keep ?? pool.slice(0, 40)),
  }
  window.scrollTo({ top: 0 })
}

const gloss = (w: Word) => `${w.r} · ${w.tr}`
function pick3<T>(xs: T[], not: (x: T) => boolean): T[] {
  return shuffle(xs.filter((x) => !not(x))).slice(0, 3)
}
const blankOf = (w: Word) => {
  const a = `{${w.w}|${w.r}}`
  if (w.ex.includes(a)) return w.ex.replace(a, '（　　）')
  if (kana(w) && w.ex.includes(w.w)) return w.ex.replace(w.w, '（　　）')
  return null
}

function build(key: string): Question {
  const { g, w } = byKey.get(key)!
  const peers = g.words.filter((x) => x !== w)
  const explain = `<b class="jp">${rubyWord(w.w, w.r)}</b> = ${w.tr}<br><span class="jp">${w.ex}</span><br>${w.exTr}${w.tip ? `<br>${w.tip}` : ''}`
  const stat = { label: `{${w.w}|${w.r}} ${w.tr}`, path: [g.title] }
  const types: string[] = ['meaning']
  if (!kana(w)) types.push('reading', 'spelling')
  if (blankOf(w)) types.push('context', 'context')
  const t = shuffle(types)[0]

  if (t === 'reading') {
    const traps = shuffle(readingTraps(w.r)).slice(0, 2)
    const others = pick3(peers.map((x) => x.r), (r) => r === w.r || traps.includes(r) || r.length > w.r.length + 3)
    const opts = [w.r, ...traps, ...others].slice(0, 4)
    return {
      kind: '漢字読み · okunuşu seç',
      prompt: `[${w.w}]`,
      size: 'big',
      options: opts,
      glosses: opts.map((o) => {
        const m = ALL.find((x) => x.w.r === o)
        return m ? gloss(m.w) : '✗ böyle bir okunuş yok (tuzak)'
      }),
      answer: 0,
      explain,
      stat,
    }
  }
  if (t === 'spelling') {
    const look = (w.look ?? []).slice(0, 2)
    const others = pick3(
      peers.filter((x) => !kana(x)).map((x) => x.w),
      (s) => look.includes(s),
    )
    const opts = [w.w, ...look, ...others].slice(0, 4)
    return {
      kind: '表記 · doğru yazımı seç',
      prompt: w.r,
      size: 'big',
      options: opts,
      glosses: opts.map((o) => {
        const m = ALL.find((x) => x.w.w === o)
        return m ? gloss(m.w) : '✗ yanlış/benzer yazım'
      }),
      answer: 0,
      explain,
      stat,
    }
  }
  if (t === 'context') {
    const same = peers.filter((x) => blankOf(x) && (x.sub ?? '') === (w.sub ?? ''))
    const pool = same.length >= 3 ? same : peers
    const ws = [w, ...pick3(pool, () => false)]
    return {
      kind: '文脈規定 · （　）に入るのは？',
      prompt: blankOf(w)!,
      size: 'jp',
      options: ws.map((x) => rubyWord(x.w, x.r)),
      glosses: ws.map(gloss),
      answer: 0,
      explain,
      stat,
    }
  }
  const ws = [w, ...pick3(peers, (x) => x.tr === w.tr)]
  return {
    kind: 'Anlam · hangi kelime?',
    prompt: w.tr,
    size: 'text',
    options: ws.map((x) => rubyWord(x.w, x.r)),
    glosses: ws.map(gloss),
    answer: 0,
    explain,
    stat,
  }
}
const label = (key: string) => {
  const x = byKey.get(key)
  return x ? `{${x.w.w}|${x.w.r}} ${x.w.tr}` : key
}
</script>

<template>
  <SiteLayout>
    <template v-if="running">
      <StudyHeader :title="running.title" sub="Her kelimeyi iki kez doğru bil." @back="running = null" />
      <MasteryQuiz
        :key="running.key"
        :pool="running.pool"
        :build="build"
        :storage-key="running.key"
        :label="label"
        @finish="() => {}"
      />
    </template>

    <template v-else>
      <header class="mb-4">
        <h1 class="text-2xl font-bold">N3 kelime grupları</h1>
        <p class="text-ink-soft">Vücut, duygular ve sık sıfatlar — resimli kartlar, ipuçları ve JLPT tarzı testler.</p>
      </header>
      <StudyTabs v-model="tab" :tabs="tabs" class="mb-4" />

      <template v-for="g in GROUPS" :key="g.id">
        <div v-if="tab === g.id" class="learn-open learn-kids grid grid-cols-[minmax(0,1fr)] gap-4">
          <BaseCard>
            <div class="flex items-center gap-3">
              <span class="icon-plate size-14"><AppIcon :name="g.icon" class="size-8" /></span>
              <div class="min-w-0">
                <h2 class="jp text-xl font-bold">{{ g.jp }} · {{ g.title }}</h2>
                <p class="text-ink-soft text-sm">{{ g.lead }}</p>
                <p class="text-sm font-semibold">{{ doneIn(g) }}/{{ g.words.length }} öğrenildi</p>
              </div>
            </div>
          </BaseCard>

          <section v-for="s in sectionsOf(g)" :key="s.id">
            <h3 v-if="s.label" class="mb-2 text-lg font-bold">{{ s.label }}</h3>
            <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              <BaseCard
                v-for="w in s.words"
                :key="w.w"
                class="kanji-card tap relative min-w-0 cursor-pointer text-center"
                :class="learned.has(w.w) ? 'kanji-learned' : ''"
                role="button"
                tabindex="0"
                @click="open = w"
                @keydown.enter="open = w"
              >
                <span class="icon-plate tap-ico mx-auto size-12"><AppIcon :name="w.icon" class="size-7" /></span>
                <div class="jp word-ruby mt-1 text-2xl leading-[1.9] break-all" lang="ja" v-html="rubyWord(w.w, w.r)" />
                <div class="text-sm" @click.stop><RevealText :text="w.tr" /></div>
                <span v-if="learned.has(w.w)" class="text-ink-positive absolute top-1 right-2 text-sm font-bold">済</span>
              </BaseCard>
            </div>
          </section>

          <BaseCard>
            <h3 class="mb-2 flex items-center gap-2 text-lg font-bold">
              <span class="icon-plate size-8" aria-hidden="true"><Lightbulb class="size-5" /></span> Sınavda nasıl çözülür
            </h3>
            <div class="grid gap-3">
              <div v-for="b in g.exam" :key="b.title">
                <p class="jp font-semibold">{{ b.title }}</p>
                <ol class="ml-5 list-decimal text-sm">
                  <li v-for="st in b.steps" :key="st" class="jp">{{ st }}</li>
                </ol>
              </div>
            </div>
          </BaseCard>

          <LearnedStamp :section-id="g.id" />
          <BaseButton @click="start(g)"><Target class="size-4" /> {{ g.title }} testi</BaseButton>
        </div>
      </template>

      <div v-if="tab === 'test'" class="grid grid-cols-[minmax(0,1fr)] gap-3">
        <BaseCard>
          <p class="mb-1 font-semibold">Soru tipleri</p>
          <p class="text-ink-soft text-sm">
            漢字読み (゛ ve uzun ünlü tuzakları), 表記 (benzer kanji), anlam (Türkçe → kelime) ve 文脈規定 (（　）).
          </p>
        </BaseCard>
        <BaseButton v-for="g in GROUPS" :key="g.id" variant="secondary" @click="start(g)">
          {{ g.title }} ({{ g.words.length }} kelime)
        </BaseButton>
        <BaseButton @click="start(null)"><Target class="size-4" /> Genel test (karışık 40)</BaseButton>
      </div>
    </template>

    <BaseSheet v-model="sheet" :title="open ? open.w : ''" close-label="Kapat">
      <div v-if="open" class="grid gap-3 pb-2">
        <div class="flex items-center gap-4">
          <span class="icon-plate size-16"><AppIcon :name="open.icon" class="size-9" /></span>
          <div class="min-w-0">
            <div class="jp word-ruby text-3xl leading-[1.9]" lang="ja" v-html="rubyWord(open.w, open.r)" />
            <p class="text-lg font-semibold">{{ open.tr }}</p>
          </div>
        </div>
        <div class="bg-muted rounded-card px-4 py-3">
          <JpText :text="open.ex" as="p" class="text-lg leading-[2]" />
          <p class="text-ink-soft text-sm">{{ open.exTr }}</p>
        </div>
        <p v-if="open.tip" class="text-sm"><b>İpucu:</b> <span class="jp">{{ open.tip }}</span></p>
        <p v-if="open.pair" class="text-sm">
          <b>Zıt / çift:</b> <span class="jp">{{ open.pair }}</span>
        </p>
        <StampToggle :checked="learned.has(open.w)" label="öğrendim" @toggle="toggleLearned(open.w)" />
      </div>
    </BaseSheet>
  </SiteLayout>
</template>
