<script setup lang="ts">
import { computed } from 'vue'
import { ActivityGrid, BaseCard, NumberInput, formatDate, fromDateKey, lastNDays, toDateKey } from 'rei-kit'
import { Flame } from 'lucide-vue-next'

import { BADGE_ICON, PERFECT_POINTS, type DayStat } from '@/lib/dashboard'
import { EXTRA_MAX, EXTRAS, type Extra, type Extras } from '@/lib/study-log'

/**
 * Study days on a calendar grid, shaded by the day's points (dashboard.ts
 * POINTS), with a badge sitting on top of a square when the outside work
 * (Monoxer, reading, listening) was done, and the streak drawn like the
 * quiz's streak chip: hotter the longer it runs. Tapping a day picks it for
 * the three counters below (today by default).
 */
const { days, streak, tr, picked } = defineProps<{
  days: Record<string, DayStat>
  streak: number
  tr: boolean
  /** The day the counters edit (a date key). */
  picked: string
}>()
const emit = defineEmits<{ count: [key: string, kind: Extra, n: number]; pick: [key: string] }>()

const WEEKS = 16
const today = toDateKey(new Date())
const list = computed(() => lastNDays(WEEKS * 7, today))
const pts = (k: string) => days[k]?.points ?? 0
/* GitHub's contribution greens, light and dark (main.css .gh-1 … .gh-5). */
const SHADES = ['', 'gh-1', 'gh-2', 'gh-3', 'gh-4', 'gh-5']
function levelFor(k: string) {
  const d = days[k]
  const lv = d?.level ?? 0
  const sel = k === picked ? ' outline-2 outline-offset-1 outline-ink' : ''
  const badge = d?.badge ? ` day-badge day-badge-${d.badge}` : ''
  return (lv ? `${SHADES[lv]} act-cell` : '') + badge + sel
}
const num = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', tr ? ',' : '.'))
const NAMES: Record<Extra, [string, string]> = {
  monoxer: ['Monoxer', 'Monoxer'],
  reading: ['Okuma', 'Reading'],
  listening: ['Dinleme', 'Listening'],
}
const HINTS: Record<Extra, [string, string]> = {
  monoxer: ['test', 'tests'],
  reading: ['ünite', 'units'],
  listening: ['ünite', 'units'],
}
const pick2 = (x: [string, string]) => (tr ? x[0] : x[1])
const BADGE_TEXT = {
  star: ['3 ekstradan 2’si', '2 of the 3 extras'],
  shine: ['3 ekstranın hepsi', 'All 3 extras'],
  crown: [`Kusursuz gün: hepsi + ${PERFECT_POINTS}+ puan`, `Perfect day: all 3 + ${PERFECT_POINTS}+ points`],
} as const
const dayLabel = (k: string) => {
  const d = days[k]
  const e = d?.extras
  const extras = e
    ? EXTRAS.filter((x) => e[x] > 0)
        .map((x) => `${pick2(NAMES[x])} ×${e[x]}`)
        .join(', ')
    : ''
  return `${formatDate(fromDateKey(k), { weekday: 'short', month: 'short', day: 'numeric' })}: ${
    pts(k) ? `${num(pts(k))} ${tr ? 'puan' : 'points'}` : tr ? 'çalışılmadı' : 'no study'
  }${extras ? ` · ${extras}` : ''}${d?.badge ? ` · ${BADGE_ICON[d.badge]} ${pick2([...BADGE_TEXT[d.badge]])}` : ''}`
}
const active = computed(() => list.value.filter((k) => pts(k) > 0).length)
const pickedLabel = computed(() =>
  picked === today
    ? tr
      ? 'Bugün'
      : 'Today'
    : formatDate(fromDateKey(picked), { weekday: 'short', month: 'short', day: 'numeric' }),
)
const ZERO: Extras = { monoxer: 0, reading: 0, listening: 0 }
const pickedExtras = computed(() => days[picked]?.extras ?? ZERO)

/** Same tiers as the quiz chip, scaled to days: 3+, 7+, 14+, 30+. */
const tier = computed(() => {
  const s = streak
  if (s >= 30)
    return { chip: 'quiz-fire quiz-blaze text-white quiz-ring', icon: 'size-7 quiz-flicker-fast', text: 'text-xl' }
  if (s >= 14) return { chip: 'quiz-fire text-white quiz-glow-soft', icon: 'size-6 quiz-flicker-fast', text: 'text-lg' }
  if (s >= 7) return { chip: 'bg-warning/25 text-warning', icon: 'size-5 quiz-flicker', text: 'text-base' }
  if (s >= 3) return { chip: 'bg-warning/20 text-warning', icon: 'size-5 quiz-flicker', text: 'text-base' }
  return { chip: 'bg-warning/15 text-warning', icon: 'size-4', text: 'text-sm' }
})
</script>

<template>
  <BaseCard as="section" class="rise-in" aria-labelledby="act-title">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 id="act-title" class="font-semibold">{{ tr ? 'Çalışma takvimi' : 'Activity' }}</h2>
      <span
        :key="streak"
        class="quiz-pop flex items-center gap-1 rounded-full px-3 py-1 font-bold"
        :class="tier.chip"
        :aria-label="tr ? `${streak} gün üst üste` : `${streak} day streak`"
      >
        <Flame :class="tier.icon" aria-hidden="true" />
        <span :class="tier.text" class="tabular-nums">{{ streak }}</span>
        <span class="text-xs font-semibold">{{ tr ? 'gün' : 'days' }}</span>
      </span>
    </div>
    <ActivityGrid
      :days="list"
      :label="tr ? 'Son 16 haftada çalışılan günler' : 'Study days, last 16 weeks'"
      :level-for="levelFor"
      :day-label="dayLabel"
      :is-selectable="() => true"
      start-at-end
      class="act-grid"
      @select="(k: string) => emit('pick', k)"
    />
    <div class="text-ink-soft mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
      <span class="tabular-nums">
        {{ tr ? `Son ${WEEKS} haftada ${active} gün çalıştın` : `${active} study days in the last ${WEEKS} weeks` }}
      </span>
      <span class="flex items-center gap-1" aria-hidden="true">
        {{ tr ? 'Az' : 'Less' }}
        <span v-for="c in SHADES.slice(1)" :key="c" class="bg-muted size-3 rounded-sm" :class="c" />
        {{ tr ? 'Çok' : 'More' }}
      </span>
    </div>
    <!-- How points and badges work, folded so the calendar stays the first thing. -->
    <details class="day-legend text-ink-soft mt-2 text-xs">
      <summary class="focus-ring rounded-cell w-fit cursor-pointer font-semibold">
        {{ tr ? 'Puanlar ve rozetler' : 'Points and badges' }}
        <span aria-hidden="true">⭐ 🌟 👑</span>
      </summary>
      <ul class="mt-2 grid gap-1 leading-snug">
        <li>
          {{
            tr
              ? 'Biten test 1 · yarım kalan 0,5 · sınav çalışması 1 · öğrenilen bölüm 1 · her Monoxer testi, okuma ve dinleme ünitesi 3 puan.'
              : 'Finished test 1 · unfinished 0.5 · exam session 1 · learned section 1 · each Monoxer test, reading and listening unit 3 points.'
          }}
        </li>
        <li>
          {{ tr ? 'Renk: 0’dan fazla, 3, 6, 10, 15+ puan.' : 'Shade: more than 0, 3, 6, 10, 15+ points.' }}
        </li>
        <li v-for="b in ['star', 'shine', 'crown'] as const" :key="b" class="flex items-center gap-1.5">
          <span class="badge-chip" :class="`badge-glow-${b}`" aria-hidden="true">{{ BADGE_ICON[b] }}</span>
          {{ pick2([...BADGE_TEXT[b]]) }}
        </li>
      </ul>
    </details>
    <!-- Outside-the-site study, counted per day: each one is worth 3 points. -->
    <div class="bg-muted rounded-control mt-3 grid gap-2 p-3">
      <p class="flex flex-wrap items-baseline justify-between gap-x-2 text-sm font-bold">
        <span>{{ pickedLabel }} · {{ tr ? 'Ekstralar' : 'Extras' }}</span>
        <button
          v-if="picked !== today"
          type="button"
          class="text-primary focus-ring text-xs font-semibold underline"
          @click="emit('pick', today)"
        >
          {{ tr ? 'Bugüne dön' : 'Back to today' }}
        </button>
      </p>
      <div v-for="x in EXTRAS" :key="x" class="flex items-center justify-between gap-2">
        <span class="min-w-0 flex-1 text-sm">
          <span class="font-semibold">{{ pick2(NAMES[x]) }}</span>
          <span class="text-ink-soft text-xs"> · {{ pick2(HINTS[x]) }}</span>
        </span>
        <NumberInput
          class="extra-step shrink-0"
          size="sm"
          :model-value="pickedExtras[x]"
          :min="0"
          :max="EXTRA_MAX"
          :step="1"
          :label="`${pick2(NAMES[x])} · ${pickedLabel}`"
          label-hidden
          :decrement-label="tr ? 'Bir azalt' : 'One less'"
          :increment-label="tr ? 'Bir artır' : 'One more'"
          @update:model-value="(n?: number) => emit('count', picked, x, n ?? 0)"
        />
      </div>
    </div>
  </BaseCard>
</template>

<style scoped>
.extra-step {
  width: 8.5rem;
}
/* Room above each row for a day's badge to sit on its square like a hat. */
.act-grid :deep(.rk-activity-table) {
  border-spacing: 3px 9px;
}
.act-grid :deep(.rk-activity-cell) {
  width: 0.75rem;
  height: 0.75rem;
}
@media (prefers-reduced-motion: no-preference) {
  .act-grid :deep(.act-cell) {
    animation: act-in 0.5s ease-out both;
  }
  .act-grid :deep(.act-cell:nth-child(7n + 1)) {
    animation-delay: 0.05s;
  }
  .act-grid :deep(.act-cell:nth-child(7n + 3)) {
    animation-delay: 0.12s;
  }
  .act-grid :deep(.act-cell:nth-child(7n + 5)) {
    animation-delay: 0.2s;
  }
}
@keyframes act-in {
  from {
    transform: scale(0.3);
    opacity: 0;
  }
}
.day-legend summary::-webkit-details-marker {
  display: none;
}
</style>
