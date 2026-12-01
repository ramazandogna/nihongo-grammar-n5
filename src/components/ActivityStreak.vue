<script setup lang="ts">
import { computed } from 'vue'
import { ActivityGrid, BaseCard, formatDate, fromDateKey, lastNDays } from 'rei-kit'
import { Flame } from 'lucide-vue-next'

/**
 * Study days on a calendar grid (filled from every saved run, history and
 * JLPT sitting, so old progress shows too) with the streak drawn like the
 * quiz's streak chip: hotter the longer it runs.
 */
const { activity, streak, tr } = defineProps<{ activity: Record<string, number>; streak: number; tr: boolean }>()

const WEEKS = 16
const days = computed(() => lastNDays(WEEKS * 7))
const n = (k: string) => activity[k] ?? 0
// `!` beats the grid cell's own scoped background.
function levelFor(k: string) {
  const v = n(k)
  if (!v) return ''
  return v < 5 ? 'bg-primary/35! act-cell' : v < 20 ? 'bg-primary/65! act-cell' : 'bg-primary! act-cell'
}
const dayLabel = (k: string) =>
  `${formatDate(fromDateKey(k), { weekday: 'short', month: 'short', day: 'numeric' })}: ${n(k) || (tr ? 'çalışılmadı' : 'no study')}`
const active = computed(() => days.value.filter((k) => n(k) > 0).length)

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
      class="act-grid"
    />
    <p class="text-ink-soft mt-2 text-xs tabular-nums">
      {{ tr ? `Son ${WEEKS} haftada ${active} gün çalıştın` : `${active} study days in the last ${WEEKS} weeks` }}
    </p>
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
