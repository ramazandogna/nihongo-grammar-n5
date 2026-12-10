<script setup lang="ts">
import { computed, ref } from 'vue'
import { ActivityGrid, BaseCard, BaseSwitch, formatDate, fromDateKey, lastNDays, toDateKey } from 'rei-kit'
import { Flame } from 'lucide-vue-next'

import { activityLevel } from '@/lib/dashboard'

/**
 * Study days on a calendar grid, shaded by how many things were studied that
 * day (finished tests, term-exam sessions, Monoxer; half for an unfinished
 * test), with the streak drawn like the quiz's streak chip: hotter the longer
 * it runs. Tapping a day picks it for the Monoxer tick below (today by default).
 */
const { activity, streak, monoxer, tr } = defineProps<{
  activity: Record<string, number>
  streak: number
  monoxer: Record<string, true>
  tr: boolean
}>()
const emit = defineEmits<{ monoxer: [key: string, on: boolean] }>()

const WEEKS = 16
const today = toDateKey(new Date())
const days = computed(() => lastNDays(WEEKS * 7, today))
const n = (k: string) => activity[k] ?? 0
const picked = ref(today)
// `!` beats the grid cell's own scoped background.
/* GitHub's contribution greens, light and dark (main.css .gh-1 … .gh-5). */
const SHADES = ['', 'gh-1', 'gh-2', 'gh-3', 'gh-4', 'gh-5']
function levelFor(k: string) {
  const lv = activityLevel(n(k))
  const sel = k === picked.value ? ' outline-2 outline-offset-1 outline-ink' : ''
  return (lv ? `${SHADES[lv]} act-cell` : '') + sel
}
const count = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', tr ? ',' : '.'))
const dayLabel = (k: string) =>
  `${formatDate(fromDateKey(k), { weekday: 'short', month: 'short', day: 'numeric' })}: ${
    n(k) ? `${count(n(k))} ${tr ? 'çalışma' : 'studied'}` : tr ? 'çalışılmadı' : 'no study'
  }${monoxer[k] ? ' · Monoxer' : ''}`
const active = computed(() => days.value.filter((k) => n(k) > 0).length)
const pickedLabel = computed(() =>
  picked.value === today
    ? tr
      ? 'Bugün'
      : 'Today'
    : formatDate(fromDateKey(picked.value), { weekday: 'short', month: 'short', day: 'numeric' }),
)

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
      :days="days"
      :label="tr ? 'Son 16 haftada çalışılan günler' : 'Study days, last 16 weeks'"
      :level-for="levelFor"
      :day-label="dayLabel"
      :is-selectable="() => true"
      start-at-end
      class="act-grid"
      @select="(k: string) => (picked = k)"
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
    <!-- Monoxer is studied outside the site: one tick per day counts it here. -->
    <div class="bg-muted rounded-control mt-3 flex items-center gap-3 p-3">
      <span class="min-w-0 flex-1">
        <span class="block text-sm font-bold">{{ pickedLabel }} · Monoxer</span>
        <span class="text-ink-soft block text-xs leading-snug">
          <template v-if="picked === today">{{
            tr ? 'Monoxer’da çalıştıysan işaretle; gün çalışılmış sayılır.' : 'Tick it if you studied on Monoxer today.'
          }}</template>
          <template v-else>
            {{ tr ? 'Geçmiş gün seçili.' : 'A past day is picked.' }}
            <button type="button" class="text-primary focus-ring font-semibold underline" @click="picked = today">
              {{ tr ? 'Bugüne dön' : 'Back to today' }}
            </button>
          </template>
        </span>
      </span>
      <BaseSwitch
        :model-value="!!monoxer[picked]"
        :label="`Monoxer · ${pickedLabel}`"
        label-hidden
        @update:model-value="(on: boolean) => emit('monoxer', picked, on)"
      />
    </div>
  </BaseCard>
</template>

<style scoped>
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
