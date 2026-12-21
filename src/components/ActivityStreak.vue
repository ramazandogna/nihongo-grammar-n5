<script setup lang="ts">
import { computed } from 'vue'
import { ActivityGrid, BaseCard, formatDate, fromDateKey, lastNDays, toDateKey } from 'rei-kit'
import { BookOpen, Headphones, Layers, Minus, Plus, Tv } from 'lucide-vue-next'

import { PERFECT_POINTS, type DayStat } from '@/lib/dashboard'
import DayBadgeIcon from './DayBadgeIcon.vue'
import { EXTRA_MAX, EXTRAS, type Extra, type Extras } from '@/lib/study-log'

/**
 * Study days on a calendar grid, shaded by the day's points (dashboard.ts
 * POINTS), with a badge sitting on top of a square when the outside work
 * (Monoxer, reading, listening, watching) was done. Tapping a day picks it for
 * the four counters below, two by two (today by default).
 */
const { days, tr, picked } = defineProps<{
  days: Record<string, DayStat>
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
  monoxer: ['Test', 'Test'],
  reading: ['Okuma', 'Reading'],
  listening: ['Dinleme', 'Listening'],
  watching: ['İzleme', 'Watching'],
}
const HINTS: Record<Extra, [string, string]> = {
  monoxer: ['Monoxer', 'Monoxer'],
  reading: ['ünite', 'units'],
  listening: ['ünite', 'units'],
  watching: ['Netflix, YouTube…', 'Netflix, YouTube…'],
}
const pick2 = (x: [string, string]) => (tr ? x[0] : x[1])
const BADGE_TEXT = {
  star: ['2 ekstra', '2 extras'],
  shine: ['3+ ekstra', '3+ extras'],
  crown: [`3+ ekstra + ${PERFECT_POINTS} puan`, `3+ extras + ${PERFECT_POINTS} pts`],
} as const
/** The four special looks a day's square can take, mildest first. */
const MARKS = [
  { kind: 'max', text: ['15+ puan', '15+ points'] },
  { kind: 'star', text: BADGE_TEXT.star },
  { kind: 'shine', text: BADGE_TEXT.shine },
  { kind: 'crown', text: BADGE_TEXT.crown },
] as const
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
  }${extras ? ` · ${extras}` : ''}${d?.badge ? ` · ${pick2([...BADGE_TEXT[d.badge]])}` : ''}`
}
const active = computed(() => list.value.filter((k) => pts(k) > 0).length)
const pickedLabel = computed(() =>
  picked === today
    ? tr
      ? 'Bugün'
      : 'Today'
    : formatDate(fromDateKey(picked), { weekday: 'short', month: 'short', day: 'numeric' }),
)
const ZERO: Extras = { monoxer: 0, reading: 0, listening: 0, watching: 0 }
const ICON = { monoxer: Layers, reading: BookOpen, listening: Headphones, watching: Tv }
function bump(x: Extra, by: number) {
  const n = Math.max(0, Math.min(EXTRA_MAX, pickedExtras.value[x] + by))
  if (n !== pickedExtras.value[x]) emit('count', picked, x, n)
}
const pickedExtras = computed(() => days[picked]?.extras ?? ZERO)

</script>

<template>
  <BaseCard as="section" class="act-card rise-in" aria-labelledby="act-title">
    <div class="mb-2 flex items-baseline justify-between gap-3">
      <h2 id="act-title" class="font-bold">{{ tr ? 'Çalışma takvimi' : 'Activity' }}</h2>
      <span class="act-sum text-xs font-semibold tabular-nums">
        {{ tr ? `${active} gün · ${WEEKS} hafta` : `${active} days · ${WEEKS} weeks` }}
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
    <!-- The key: the five greens, then the four special squares (folded open on a tap). -->
    <details class="act-key mt-2 text-xs">
      <summary class="focus-ring rounded-control flex min-h-9 cursor-pointer items-center gap-2 font-semibold">
        <span class="flex items-center gap-[3px]" aria-hidden="true">
          <span v-for="c in SHADES.slice(1)" :key="c" class="bg-muted size-2.5 rounded-[3px]" :class="c" />
        </span>
        <span class="flex-1">{{ tr ? 'Puanlar ve rozetler' : 'Points and badges' }}</span>
        <span class="flex items-center gap-1" aria-hidden="true">
          <DayBadgeIcon v-for="m in MARKS" :key="m.kind" :kind="m.kind" :size="16" />
        </span>
      </summary>
      <ul class="mt-2 grid grid-cols-2 gap-2">
        <li v-for="m in MARKS" :key="m.kind" class="act-mark rounded-control flex items-center gap-2 px-2 py-1.5">
          <DayBadgeIcon :kind="m.kind" :size="20" />
          <span class="font-semibold">{{ pick2([...m.text]) }}</span>
        </li>
      </ul>
      <p class="act-rule mt-2 leading-relaxed">
        {{
          tr
            ? 'Test 1 · yarım test 0,5 · öğrenilen bölüm 1 · her ekstra 3 puan'
            : 'Test 1 · unfinished 0.5 · learned section 1 · each extra 3 points'
        }}
      </p>
    </details>

    <!-- Outside-the-site study for the picked day: part of the calendar, on its edges. -->
    <div class="act-extras mt-3 grid gap-1 pt-3">
      <p class="flex items-center justify-between gap-2 text-sm font-bold">
        <span>{{ pickedLabel }} · {{ tr ? 'Ekstralar' : 'Extras' }}</span>
        <button
          v-if="picked !== today"
          type="button"
          class="text-primary focus-ring rounded-control px-1 text-xs font-semibold underline"
          @click="emit('pick', today)"
        >
          {{ tr ? 'Bugüne dön' : 'Back to today' }}
        </button>
      </p>
      <!-- Two by two: each a small plate, name on top, its counter below. -->
      <div class="grid grid-cols-2 gap-2">
        <div v-for="x in EXTRAS" :key="x" class="extra-tile rounded-control grid gap-2 p-2.5" :class="{ 'is-on': pickedExtras[x] > 0 }">
          <span class="flex min-w-0 items-center gap-2">
            <span class="extra-ico rounded-control grid size-8 shrink-0 place-items-center" aria-hidden="true"
              ><component :is="ICON[x]" class="size-4"
            /></span>
            <span class="min-w-0 leading-tight">
              <span class="block truncate text-sm font-bold">{{ pick2(NAMES[x]) }}</span>
              <span class="extra-hint block truncate text-[11px] font-medium">{{ pick2(HINTS[x]) }}</span>
            </span>
          </span>
          <span class="flex items-center justify-between gap-1" role="group" :aria-label="`${pick2(NAMES[x])} · ${pickedLabel}`">
            <button
              type="button"
              class="step-btn focus-ring rounded-control"
              :disabled="pickedExtras[x] <= 0"
              :aria-label="tr ? 'Bir azalt' : 'One less'"
              @click="bump(x, -1)"
            >
              <Minus class="size-4" aria-hidden="true" />
            </button>
            <output :key="pickedExtras[x]" class="step-val tabular-nums" aria-live="polite">{{ pickedExtras[x] }}</output>
            <button
              type="button"
              class="step-btn is-plus focus-ring rounded-control"
              :disabled="pickedExtras[x] >= EXTRA_MAX"
              :aria-label="tr ? 'Bir artır' : 'One more'"
              @click="bump(x, 1)"
            >
              <Plus class="size-4" aria-hidden="true" />
            </button>
          </span>
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<style scoped>
/* In the page's own palette, like the home cells: a faint wash of the
   primary colour, the extras panel a touch deeper. */
.act-card {
  background:
    radial-gradient(120% 80% at 100% 0%, color-mix(in oklab, var(--color-accent) 9%, transparent), transparent 60%),
    color-mix(in oklab, var(--color-primary) 5%, var(--color-surface));
  border-color: color-mix(in oklab, var(--color-primary) 18%, var(--color-hair));
}
.act-sum,
.act-rule,
.extra-hint {
  color: var(--color-ink-soft);
}
.act-key summary {
  list-style: none;
}
.act-key summary::-webkit-details-marker {
  display: none;
}
.act-mark {
  background: color-mix(in oklab, var(--color-primary) 6%, var(--color-surface));
  border: 1px solid color-mix(in oklab, var(--color-primary) 14%, var(--color-hair));
}
/* The extras sit in the calendar card, under a hairline, on the card's own edges. */
.act-extras {
  border-top: 1px solid color-mix(in oklab, var(--color-primary) 16%, var(--color-hair));
}
.extra-tile {
  background: var(--color-surface);
  border: 1px solid color-mix(in oklab, var(--color-primary) 14%, var(--color-hair));
  transition:
    background-color 0.5s var(--ease-out-soft),
    border-color 0.5s var(--ease-out-soft);
}
/* Done at least once that day: the plate takes the calendar's green. */
.extra-tile.is-on {
  background: color-mix(in oklab, var(--color-positive) 9%, var(--color-surface));
  border-color: color-mix(in oklab, var(--color-positive) 34%, var(--color-hair));
}
.extra-ico {
  color: var(--color-primary);
  background: color-mix(in oklab, var(--color-primary) 14%, var(--color-surface));
}
/* The steppers: rounded plates like every other control. */
.step-btn {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border: 1px solid color-mix(in oklab, var(--color-primary) 22%, var(--color-hair));
  background: var(--color-surface);
  color: var(--color-ink-soft);
  transition:
    background-color 0.35s var(--ease-out-soft),
    color 0.35s var(--ease-out-soft),
    border-color 0.35s var(--ease-out-soft),
    scale 0.15s var(--ease-out-soft);
}
.step-btn.is-plus {
  background: color-mix(in oklab, var(--color-primary) 16%, var(--color-surface));
  color: var(--color-primary);
}
.step-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.step-btn:active:not(:disabled) {
  scale: 0.88;
}
.step-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.step-val {
  min-width: 1.75rem;
  text-align: center;
  font-size: 1.125rem;
  font-weight: 800;
}
@media (prefers-reduced-motion: no-preference) {
  .step-val {
    animation: step-pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}
@keyframes step-pop {
  from {
    scale: 1.45;
    color: var(--color-primary);
  }
}
.act-grid :deep(.rk-activity-table) {
  border-spacing: 3px;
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
</style>
