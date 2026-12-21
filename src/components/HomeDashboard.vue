<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { CalendarCheck, ChevronDown, Flame, GraduationCap, Play, RotateCcw, Trophy } from 'lucide-vue-next'

import ActivityStreak from '@/components/ActivityStreak.vue'
import GlowNumber from '@/components/GlowNumber.vue'
import LiquidCell from '@/components/LiquidCell.vue'
import { examShort, summarize, type Summary } from '@/lib/dashboard'
import DayBadgeIcon from '@/components/DayBadgeIcon.vue'
import StartTestSheet from '@/components/StartTestSheet.vue'
import { EXTRAS, setCount, type Extra } from '@/lib/study-log'
import { usePageContext } from '@/lib/page'
import { notation } from '@/lib/ruby'

/**
 * The home page, top to bottom: the block tiles (the page's `tiles` slot)
 * beside the four headline numbers two by two and "continue"; then "your
 * progress": today, the study calendar (with the four outside counters) and
 * what to review. The summary is also handed to the page (`summary` event)
 * for its progress rings and the mentor's note.
 *
 * Browser-only data, read after mount; the prerendered page shows nothing of
 * it, so it never disagrees with the hydrated one.
 */
const emit = defineEmits<{ summary: [sum: Summary] }>()
const { lang, pick } = usePageContext()
const S = {
  resume: ['Kaldığın yerden devam et', 'Continue where you left off'],
  exact: ['Aynı sorudan', 'Same question'],
  page: ['Sayfasından', 'From its page'],
  streak: ['gün üst üste', 'days in a row'],
  accuracy: ['Doğruluk', 'Accuracy'],
  accuracyAll: ['doğru oranı', 'accuracy'],
  finished: ['bitirilen test', 'tests finished'],
  learnedAll: ['öğrenilen konu', 'topics learned'],
  go: ['Devam et', 'Continue'],
  weak: ['Tekrar etmen gerekenler', 'Worth reviewing'],
  weakSub: ['En çok yanlış yaptıkların', 'What you miss most'],
  today: ['Bugün', 'Today'],
  progressLead: ['Nasıl gidiyor?', 'How is it going?'],
  progressHead: ['İlerlemen', 'Your progress'],
  points: ['Puan', 'Points'],
  did: ['Neler yaptım', 'What I did'],
  nothing: ['Henüz yok', 'Nothing yet'],
  todayNone: ['Bir test bitir ya da ekstra ekle.', 'Finish a test or add an extra.'],
  tests: ['test', 'tests'],
  runs: ['yarım test', 'unfinished'],
  examSessions: ['sınav çalışması', 'exam sessions'],
  learned: ['bölüm öğrenildi', 'sections learned'],
  minutes: ['dk', 'min'],
  badge: {
    star: ['2 ekstra', '2 extras'],
    shine: ['3 ekstra', 'All 3 extras'],
    crown: ['Kusursuz gün', 'Perfect day'],
  },
} as const
const EXTRA_NAME: Record<Extra, readonly [string, string]> = {
  monoxer: ['Test', 'Test'],
  reading: ['Okuma', 'Reading'],
  listening: ['Dinleme', 'Listening'],
  watching: ['İzleme', 'Watching'],
}
const sum = ref<Summary | null>(null)
const picked = ref('')
function refresh() {
  try {
    sum.value = summarize(localStorage)
  } catch {
    sum.value = summarize(null)
  }
  if (!picked.value) picked.value = sum.value.today.key
  emit('summary', sum.value)
}
// Read again after a cloud sync brought in progress from another device.
onMounted(() => {
  refresh()
  window.addEventListener('nihongo-synced', refresh)
})
onBeforeUnmount(() => window.removeEventListener('nihongo-synced', refresh))
function count(key: string, kind: Extra, n: number) {
  setCount(kind, n, key)
  refresh()
}
const locale = computed(() => (lang.value === 'tr' ? 'tr-TR' : 'en-US'))
const pageTitle = (p: { title: string; en: { title: string } }) => (lang.value === 'en' ? p.en.title : p.title)

/** Today's chips, in the order things are usually done. */
const chips = computed(() => {
  const t = sum.value?.today
  if (!t) return []
  const out: { key: string; text: string; jp?: boolean }[] = []
  if (t.tests) out.push({ key: 'tests', text: `${t.tests} ${pick(S.tests)}` })
  if (t.runs) out.push({ key: 'runs', text: `${t.runs} ${pick(S.runs)}` })
  if (t.examSessions) out.push({ key: 'exams', text: `${t.examSessions} ${pick(S.examSessions)}` })
  for (const e of t.exams) out.push({ key: `exam-${e}`, text: examShort(e), jp: true })
  if (t.learned) out.push({ key: 'learned', text: `${t.learned} ${pick(S.learned)}` })
  for (const x of EXTRAS)
    if (t.extras[x]) out.push({ key: x, text: `${pick(EXTRA_NAME[x])} ×${t.extras[x]}` })
  if (t.minutes) out.push({ key: 'min', text: `${t.minutes} ${pick(S.minutes)}` })
  return out
})
/**
 * Continue and the words to review never drop the reader into a test at
 * once: a tap asks first (StartTestSheet).
 */
/*
 * What to review: closed at first, the items in two columns. Opening, the
 * left column flows down card by card, then the right; closing, the right
 * goes up first (bottom card first), then the left, then the panel folds.
 */
const weakOpen = ref(false)
const STEP = 0.14
const weakCols = computed(() => {
  const w = sum.value?.weak ?? []
  const nl = Math.ceil(w.length / 2)
  const nr = w.length - nl
  const at = (side: 0 | 1, j: number) =>
    side === 0
      ? { '--open': `${j * STEP}s`, '--close': `${(nr + nl - 1 - j) * STEP}s` }
      : { '--open': `${(nl + j) * STEP}s`, '--close': `${(nr - 1 - j) * STEP}s` }
  return {
    fold: `${w.length * STEP + 0.2}s`,
    cols: [w.slice(0, nl), w.slice(nl)].map((list, side) =>
      list.map((x, j) => ({ w: x, style: at(side as 0 | 1, j) })),
    ),
  }
})
const asking = ref<{ to: RouteLocationRaw; title: string; note?: string; badge?: string } | null>(null)
function askResume() {
  const r = sum.value?.resume
  if (!r) return
  asking.value = {
    to: r.place.to,
    title: pageTitle(r.place.page),
    note: pick(r.place.exact ? S.exact : S.page),
    badge: `${r.percent}%`,
  }
}
function askWeak(w: { label: string; n: number; place?: { to: RouteLocationRaw; page: { title: string; en: { title: string } } } | null }) {
  if (!w.place) return
  asking.value = { to: w.place.to, title: notation(w.label), note: pageTitle(w.place.page), badge: `${w.n}×` }
}
/** Today's card deepens with the day's level, in the palette's green; the text stays ink, readable at every level. */
const tint = computed(() => ({ '--lv': sum.value?.today.level ?? 0 }))
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <!-- The blocks on the left; on the right the four headline numbers two by two,
         and under them "continue": a tight grid of small plates. -->
    <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,9.25rem)] gap-3">
      <slot name="tiles" />
      <!-- As tall as the blocks: equal rows (2 · 2 · continue) that together fill the column. -->
      <div class="grid grid-cols-2 gap-2" :style="{ gridTemplateRows: `repeat(${sum?.resume ? 3 : 2}, minmax(0, 1fr))` }">
        <dl class="contents text-center">
          <!-- The streak: flame red, still a soft wash like the others. -->
          <div class="lc-host stat-flame stat-cell rounded-card">
            <LiquidCell :level="Math.max(0.15, Math.min(1, (sum?.streakDays ?? 0) / 7))" :seed="5.0" :drops="1" :energy="0.6" />
            <dd class="stat-num">
              <Flame class="stat-ico size-3.5 shrink-0" aria-hidden="true" /><GlowNumber
                :value="sum?.streakDays ?? 0"
                tone="host"
                :locale="locale"
              />
            </dd>
            <dt class="stat-label lc-soft">{{ pick(S.streak) }}</dt>
          </div>
          <div class="lc-host stat-cell rounded-card">
            <LiquidCell :level="Math.max(0.15, (sum?.accuracy ?? 0) / 100)" :seed="7.3" :drops="1" :energy="0.6" />
            <dd class="stat-num">
              <GlowNumber v-if="sum?.accuracy != null" :value="sum.accuracy" suffix="%" tone="host" :locale="locale" />
              <span v-else class="lc-soft">–</span>
            </dd>
            <dt class="stat-label lc-soft">{{ pick(S.accuracyAll) }}</dt>
          </div>
          <div class="lc-host stat-cell rounded-card">
            <LiquidCell :level="Math.max(0.15, Math.min(1, (sum?.finished ?? 0) / 100))" :seed="9.6" :drops="1" :energy="0.6" />
            <dd class="stat-num">
              <Trophy class="stat-ico size-3.5 shrink-0" aria-hidden="true" /><GlowNumber
                :value="sum?.finished ?? 0"
                tone="host"
                :locale="locale"
              />
            </dd>
            <dt class="stat-label lc-soft">{{ pick(S.finished) }}</dt>
          </div>
          <div class="lc-host stat-cell rounded-card">
            <LiquidCell :level="Math.max(0.15, Math.min(1, (sum?.learnedTotal ?? 0) / 40))" :seed="3.2" :drops="1" :energy="0.6" />
            <dd class="stat-num">
              <GraduationCap class="stat-ico size-3.5 shrink-0" aria-hidden="true" /><GlowNumber
                :value="sum?.learnedTotal ?? 0"
                tone="host"
                :locale="locale"
              />
            </dd>
            <dt class="stat-label lc-soft">{{ pick(S.learnedAll) }}</dt>
          </div>
        </dl>
        <!-- Continue where you stopped: the whole row, its progress ringed round the play sign. -->
        <button
          v-if="sum?.resume"
          type="button"
          class="lc-host resume-tile rounded-card focus-ring press rise-in col-span-2 flex min-w-0 items-center gap-2 p-2 text-start"
          aria-haspopup="dialog"
          :aria-label="`${pick(S.resume)}: ${pageTitle(sum.resume.place.page)}, ${sum.resume.percent}%`"
          @click.prevent="askResume"
        >
          <LiquidCell :level="Math.max(0.2, sum.resume.percent / 100)" :seed="11.4" :drops="1" :energy="0.6" />
          <span class="relative grid size-10 shrink-0 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 36 36" class="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" class="resume-track" stroke-width="3.5" />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="var(--color-primary)"
                stroke-width="3.5"
                stroke-linecap="round"
                :stroke-dasharray="`${(sum.resume.percent / 100) * 94.2} 94.2`"
              />
            </svg>
            <Play class="resume-play text-primary size-4" />
          </span>
          <span class="min-w-0 flex-1 leading-tight" aria-hidden="true">
            <span class="block text-sm font-extrabold">{{ pick(S.go) }}</span>
            <span class="text-ink-soft block truncate text-[11px] font-semibold">{{ pageTitle(sum.resume.place.page) }}</span>
          </span>
        </button>
      </div>
    </div>

    <!-- The second part of the page: how it is going, in the same heading style as "places to study". -->
    <header class="mt-3">
      <p class="text-ink-soft text-xs font-bold tracking-[0.14em] uppercase">{{ pick(S.progressLead) }}</p>
      <h2 class="text-2xl leading-tight font-extrabold">{{ pick(S.progressHead) }}</h2>
    </header>

    <!-- Today at a glance, tinted with today's calendar green. -->
    <section v-if="sum" class="today-card rounded-card grid gap-3 p-4" :style="tint" aria-labelledby="today-title">
      <h2 id="today-title" class="flex items-center gap-2 font-bold">
        <CalendarCheck class="text-ink-positive size-5" aria-hidden="true" />
        <span class="flex-1">{{ pick(S.today) }}</span>
        <span
          v-if="sum.today.badge"
          class="today-chip flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold"
        >
          <DayBadgeIcon :kind="sum.today.badge" :size="16" />
          {{ pick(S.badge[sum.today.badge]) }}
        </span>
      </h2>
      <div class="grid grid-cols-[4.25rem_minmax(0,1fr)_4.25rem] gap-2">
        <div class="text-center">
          <p class="text-ink-soft text-xs font-semibold">
            {{ pick(S.points) }}
          </p>
          <p class="text-3xl leading-tight font-bold">
            <GlowNumber :value="sum.today.points" :decimals="1" tone="warning" :locale="locale" />
          </p>
        </div>
        <div class="min-w-0">
          <p class="text-ink-soft text-xs font-semibold">
            {{ pick(S.did) }}
          </p>
          <ul v-if="chips.length" class="mt-1 flex flex-wrap gap-1 text-xs">
            <li
              v-for="c in chips"
              :key="c.key"
              class="rounded-full px-2 py-0.5 font-semibold"
              :class="['today-chip', { 'font-jp': c.jp }]"
            >
              {{ c.text }}
            </li>
          </ul>
          <p v-else class="text-ink-soft mt-1 text-sm">
            {{ pick(S.nothing) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-ink-soft text-xs font-semibold">
            {{ pick(S.accuracy) }}
          </p>
          <p class="text-2xl leading-tight font-bold">
            <GlowNumber v-if="sum.today.accuracy !== null" :value="sum.today.accuracy" suffix="%" :locale="locale" />
            <span v-else>—</span>
          </p>
        </div>
      </div>
      <p v-if="!sum.today.points" class="text-ink-soft text-sm">{{ pick(S.todayNone) }}</p>
    </section>

    <ActivityStreak
      v-if="sum && picked"
      :days="sum.days"
      :picked="picked"
      :tr="lang === 'tr'"
      @pick="(k: string) => (picked = k)"
      @count="count"
    />

    <!-- Weak items: closed at first; an item leaves once it is solved again. -->
    <section v-if="sum?.weak.length" class="weak rounded-card" :class="{ 'is-open': weakOpen }">
      <button
        type="button"
        class="focus-ring rounded-card flex min-h-12 w-full cursor-pointer items-center gap-3 p-4 text-start font-bold"
        :aria-expanded="weakOpen"
        aria-controls="weak-list"
        @click="weakOpen = !weakOpen"
      >
        <span class="weak-ico rounded-control grid size-9 shrink-0 place-items-center" aria-hidden="true"
          ><RotateCcw class="size-[18px]"
        /></span>
        <span class="min-w-0 flex-1 leading-tight">
          <span class="block">{{ pick(S.weak) }}</span>
          <span class="text-ink-soft block text-xs font-normal">{{ pick(S.weakSub) }}</span>
        </span>
        <span class="weak-count rounded-full px-2.5 py-0.5 text-sm tabular-nums">{{ sum.weak.length }}</span>
        <ChevronDown class="weak-chev text-ink-soft size-5 shrink-0" aria-hidden="true" />
      </button>
      <!-- Two columns: left flows down first, then right; closing, right first, then left. -->
      <div id="weak-list" class="weak-body" :inert="!weakOpen" :style="{ '--fold': weakCols.fold }">
        <div class="weak-list grid min-h-0 grid-cols-2 items-start gap-2 overflow-hidden px-4 pb-4">
          <ul v-for="(col, ci) in weakCols.cols" :key="ci" class="grid min-w-0 gap-2">
            <li v-for="x in col" :key="x.w.label + x.w.n" class="weak-item" :style="x.style">
              <component
                :is="x.w.place ? 'button' : 'div'"
                :type="x.w.place ? 'button' : undefined"
                :aria-haspopup="x.w.place ? 'dialog' : undefined"
                @click.prevent="askWeak(x.w)"
                class="weak-chip focus-ring rounded-control flex min-h-12 w-full items-center gap-2 px-2.5 py-2 text-start"
              >
                <span class="jp min-w-0 flex-1 truncate" v-html="notation(x.w.label)" />
                <span class="weak-n shrink-0 rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums">{{ x.w.n }}×</span>
              </component>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StartTestSheet
      :to="asking?.to ?? null"
      :title="asking?.title ?? ''"
      :note="asking?.note"
      :badge="asking?.badge"
      @close="asking = null"
    />
  </div>
</template>

<style scoped>
/* The three numbers wear colours of their own, outside the page's palette
   (main.css --tone-flame / --tone-violet / --tone-gold), so they never read
   as one of the blocks beside them. The streak: a clear flame red. */
.stat-cell.stat-flame {
  --tone: var(--tone-flame);
}
/* The four numbers: small square plates, the number over a two-line label. */
/* All in the page's colour like the blocks beside them; only the streak keeps its flame. */
.stat-cell,
.resume-tile {
  --tone: var(--color-primary);
}
.stat-cell {
  display: grid;
  min-height: 0;
  align-content: center;
  justify-items: center;
  gap: 0.15rem;
  padding: 0.25rem;
}
.stat-num {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  font-size: 1.25rem;
  line-height: 1;
  font-weight: 800;
}
.stat-label {
  font-size: 10px;
  line-height: 1.15;
  font-weight: 700;
}
.resume-track {
  stroke: color-mix(in oklab, var(--color-primary) 18%, transparent);
}
.resume-play {
  fill: currentColor;
  translate: 1px 0;
  transition: scale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.resume-tile:active .resume-play {
  scale: 1.2;
}
@media (hover: hover) {
  .resume-tile:hover .resume-play {
    scale: 1.2;
  }
}
/* Icons need 3:1: their tone darkened toward ink. */
.stat-ico {
  color: color-mix(in oklab, var(--tone) 70%, var(--color-ink));
}
/* Tinted cards in the palette's own colours instead of flat grey. */
.today-card {
  background: color-mix(in oklab, var(--color-positive) calc(6% + var(--lv) * 3%), var(--color-surface));
  border: 1px solid color-mix(in oklab, var(--color-positive) calc(18% + var(--lv) * 5%), var(--color-hair));
  transition:
    background-color 0.8s var(--ease-out-soft),
    border-color 0.8s var(--ease-out-soft);
}
.today-chip {
  background: color-mix(in oklab, var(--color-positive) 14%, var(--color-surface));
  color: var(--color-ink);
}
.weak {
  background:
    radial-gradient(110% 70% at 0% 0%, color-mix(in oklab, var(--color-negative) 10%, transparent), transparent 65%),
    color-mix(in oklab, var(--color-negative) 4%, var(--color-surface));
  border: 1px solid color-mix(in oklab, var(--color-negative) 20%, var(--color-hair));
}
.weak-ico {
  color: var(--color-negative);
  background: color-mix(in oklab, var(--color-negative) 14%, var(--color-surface));
}
.weak-count {
  background: color-mix(in oklab, var(--color-negative) 16%, transparent);
  color: var(--color-negative);
}
.weak-chip {
  border: 1px solid color-mix(in oklab, var(--color-negative) 16%, var(--color-hair));
  background: var(--color-surface);
  transition:
    translate 0.35s var(--ease-out-soft),
    border-color 0.35s var(--ease-out-soft),
    box-shadow 0.35s var(--ease-out-soft);
}
.weak-n {
  background: color-mix(in oklab, var(--color-negative) 14%, transparent);
  color: var(--color-negative);
}
@media (hover: hover) {
  button.weak-chip:hover {
    translate: 4px 0;
    border-color: var(--color-negative);
    box-shadow: 0 6px 16px -8px color-mix(in oklab, var(--color-negative) 50%, transparent);
  }
}
@media (hover: none) {
  button.weak-chip:active {
    translate: 4px 0;
    border-color: var(--color-negative);
  }
}
/* The panel folds with grid rows (0fr ↔ 1fr): it unfolds at once on opening,
   and folds only after the last card has gone up on closing. The cards move
   slowly, each on its own delay (--open / --close, set in the script). */
.weak-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.7s var(--ease-out-soft) var(--fold);
}
.weak.is-open .weak-body {
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.6s var(--ease-out-soft);
}
.weak-item {
  opacity: 0;
  translate: 0 -18px;
  scale: 0.94;
  transition:
    opacity 0.5s ease,
    translate 0.6s cubic-bezier(0.55, 0, 0.8, 0.4),
    scale 0.6s ease;
  transition-delay: var(--close);
}
.weak.is-open .weak-item {
  opacity: 1;
  translate: 0 0;
  scale: 1;
  transition:
    opacity 0.7s ease,
    translate 1s cubic-bezier(0.34, 1.3, 0.64, 1),
    scale 1s cubic-bezier(0.34, 1.3, 0.64, 1);
  transition-delay: calc(0.15s + var(--open));
}
.weak-chev {
  transition: rotate 0.9s cubic-bezier(0.34, 1.3, 0.64, 1);
}
.weak.is-open .weak-chev {
  rotate: 180deg;
}
@media (prefers-reduced-motion: reduce) {
  .weak-body,
  .weak-item,
  .weak.is-open .weak-item,
  .weak-chev {
    transition-duration: 0.01s;
    transition-delay: 0s;
  }
}
</style>
