<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { CalendarCheck, ChevronDown, Flame, Play, RotateCcw, Trophy } from 'lucide-vue-next'

import ActivityStreak from '@/components/ActivityStreak.vue'
import GlowNumber from '@/components/GlowNumber.vue'
import LiquidCell from '@/components/LiquidCell.vue'
import { examShort, summarize, type Summary } from '@/lib/dashboard'
import DayBadgeIcon from '@/components/DayBadgeIcon.vue'
import StartTestSheet from '@/components/StartTestSheet.vue'
import { setCount, type Extra } from '@/lib/study-log'
import { usePageContext } from '@/lib/page'
import { notation } from '@/lib/ruby'

/**
 * The home page, top to bottom: the streak strip, the block tiles (the page's
 * `tiles` slot) with the three headline numbers beside them, continue where
 * you stopped, the study calendar (with the Monoxer, reading and listening
 * counters), what was done today and what to review. The summary is also
 * handed to the page (`summary` event) so its tiles can show progress rings.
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
  weak: ['Tekrar etmen gerekenler', 'Worth reviewing'],
  weakSub: ['En çok yanlış yaptıkların', 'What you miss most'],
  today: ['Bugün', 'Today'],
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
  monoxer: ['Monoxer', 'Monoxer'],
  reading: ['Okuma', 'Reading'],
  listening: ['Dinleme', 'Listening'],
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
  for (const x of ['monoxer', 'reading', 'listening'] as const)
    if (t.extras[x]) out.push({ key: x, text: `${pick(EXTRA_NAME[x])} ×${t.extras[x]}` })
  if (t.minutes) out.push({ key: 'min', text: `${t.minutes} ${pick(S.minutes)}` })
  return out
})
/**
 * Continue and the words to review never drop the reader into a test at
 * once: a tap asks first (StartTestSheet).
 */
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
    <!-- The blocks, with the headline numbers in a narrow column on their right. -->
    <div class="grid grid-cols-[minmax(0,1fr)_5.25rem] gap-3">
      <slot name="tiles" />
      <dl class="grid grid-rows-3 gap-2 text-center">
        <!-- The streak: flame red, still a soft wash like the others. -->
        <div class="lc-host stat-flame rounded-card grid content-center gap-0.5 px-1 py-2">
          <LiquidCell :level="Math.max(0.15, Math.min(1, (sum?.streakDays ?? 0) / 7))" :seed="5.0" :drops="1" :energy="0.6" />
          <dd class="flex items-center justify-center gap-0.5 text-2xl font-bold">
            <Flame class="stat-ico size-4 shrink-0" aria-hidden="true" /><GlowNumber
              :value="sum?.streakDays ?? 0"
              tone="host"
              :locale="locale"
            />
          </dd>
          <dt class="lc-soft text-xs leading-tight font-semibold">{{ pick(S.streak) }}</dt>
        </div>
        <div class="lc-host rounded-card grid content-center gap-0.5 px-1 py-2" style="--tone: var(--tone-violet)">
          <LiquidCell :level="Math.max(0.15, (sum?.accuracy ?? 0) / 100)" :seed="7.3" :drops="1" :energy="0.6" />
          <dd class="text-2xl font-bold">
            <GlowNumber v-if="sum?.accuracy != null" :value="sum.accuracy" suffix="%" tone="host" :locale="locale" />
            <span v-else class="lc-soft">–</span>
          </dd>
          <dt class="lc-soft text-xs leading-tight font-semibold">{{ pick(S.accuracyAll) }}</dt>
        </div>
        <div class="lc-host rounded-card grid content-center gap-0.5 px-1 py-2" style="--tone: var(--tone-gold)">
          <LiquidCell :level="Math.max(0.15, Math.min(1, (sum?.finished ?? 0) / 100))" :seed="9.6" :drops="1" :energy="0.6" />
          <dd class="flex items-center justify-center gap-0.5 text-2xl font-bold">
            <Trophy class="stat-ico size-4 shrink-0" aria-hidden="true" /><GlowNumber
              :value="sum?.finished ?? 0"
              tone="host"
              :locale="locale"
            />
          </dd>
          <dt class="lc-soft text-xs leading-tight font-semibold">{{ pick(S.finished) }}</dt>
        </div>
      </dl>
    </div>

    <!-- Continue -->
    <button
      v-if="sum?.resume"
      type="button"
      class="surface rounded-card focus-ring press lift resume-card w-full text-start border-primary rise-in flex items-center gap-4 border-s-4 p-4"
      aria-haspopup="dialog"
      @click.prevent="askResume"
    >
      <span class="relative grid size-14 shrink-0 place-items-center">
        <svg viewBox="0 0 36 36" class="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-hair)" stroke-width="4" />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--color-primary)"
            stroke-width="4"
            stroke-linecap="round"
            :stroke-dasharray="`${(sum.resume.percent / 100) * 94.2} 94.2`"
          />
        </svg>
        <span class="text-sm font-bold">{{ sum.resume.percent }}%</span>
      </span>
      <span class="min-w-0 flex-1">
        <span class="text-ink-soft block text-xs font-semibold">{{ pick(S.resume) }}</span>
        <span class="block truncate font-bold">{{ pageTitle(sum.resume.place.page) }}</span>
        <span class="text-ink-soft block text-xs">{{ pick(sum.resume.place.exact ? S.exact : S.page) }}</span>
      </span>
      <Play class="text-primary size-6 shrink-0" aria-hidden="true" />
    </button>

    <ActivityStreak
      v-if="sum && picked"
      :days="sum.days"
      :picked="picked"
      :tr="lang === 'tr'"
      @pick="(k: string) => (picked = k)"
      @count="count"
    />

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

    <!-- Weak items: open, each a card that rises in; an item leaves once it is solved again. -->
    <details v-if="sum?.weak.length" class="weak rounded-card group" open>
      <summary class="focus-ring rounded-card flex min-h-12 cursor-pointer items-center gap-3 p-4 font-bold">
        <span class="weak-ico rounded-control grid size-9 shrink-0 place-items-center" aria-hidden="true"
          ><RotateCcw class="size-[18px]"
        /></span>
        <span class="min-w-0 flex-1 leading-tight">
          <span class="block">{{ pick(S.weak) }}</span>
          <span class="text-ink-soft block text-xs font-normal">{{ pick(S.weakSub) }}</span>
        </span>
        <span class="weak-count rounded-full px-2.5 py-0.5 text-sm tabular-nums">{{ sum.weak.length }}</span>
        <ChevronDown class="weak-chev text-ink-soft size-5 shrink-0" aria-hidden="true" />
      </summary>
      <div class="grid gap-3 px-4 pb-4">
        <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
          <li v-for="(w, i) in sum.weak" :key="w.label + w.n" class="weak-item" :style="{ '--i': i }">
            <component
              :is="w.place ? 'button' : 'div'"
              :type="w.place ? 'button' : undefined"
              :aria-haspopup="w.place ? 'dialog' : undefined"
              @click.prevent="askWeak(w)"
              class="weak-chip focus-ring rounded-control flex min-h-12 w-full text-start items-center gap-3 px-3 py-2"
            >
              <span class="jp min-w-0 flex-1 truncate" v-html="notation(w.label)" />
              <span class="weak-dots flex shrink-0 gap-0.5" aria-hidden="true">
                <span v-for="d in Math.min(w.n, 5)" :key="d" class="size-1.5 rounded-full" />
              </span>
              <span class="weak-n rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">{{ w.n }}×</span>
              <Play v-if="w.place" class="weak-go size-4 shrink-0" aria-hidden="true" />
            </component>
          </li>
        </ul>
      </div>
    </details>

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
.stat-flame {
  --tone: var(--tone-flame);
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
.weak-dots span {
  background: color-mix(in oklab, var(--color-negative) 70%, transparent);
}
.weak-n {
  background: color-mix(in oklab, var(--color-negative) 14%, transparent);
  color: var(--color-negative);
}
.weak-go {
  color: var(--color-ink-soft);
}
@media (hover: hover) {
  button.weak-chip:hover {
    translate: 4px 0;
    border-color: var(--color-negative);
    box-shadow: 0 6px 16px -8px color-mix(in oklab, var(--color-negative) 50%, transparent);
  }
  button.weak-chip:hover .weak-go {
    color: var(--color-negative);
  }
}
@media (hover: none) {
  button.weak-chip:active {
    translate: 4px 0;
    border-color: var(--color-negative);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .weak[open] .weak-item {
    animation: weak-in 0.6s var(--ease-out-soft) backwards;
    animation-delay: calc(var(--i) * 70ms);
  }
}
@keyframes weak-in {
  from {
    opacity: 0;
    translate: -10px 6px;
  }
}
.weak summary {
  list-style: none;
}
.weak summary::-webkit-details-marker {
  display: none;
}
.weak[open] .weak-chev {
  rotate: 180deg;
}
@media (prefers-reduced-motion: no-preference) {
  .weak-chev {
    transition: rotate 0.2s ease;
  }
}
</style>
