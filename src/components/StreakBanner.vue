<script setup lang="ts">
import { computed } from 'vue'
import { Flame } from 'lucide-vue-next'

/**
 * The thin strip at the very top of the home page: only the streak. A good
 * run gets praise and the flame grows (same tiers as the quiz chip: 3, 7,
 * 14, 30 days); no run, or one not yet kept today, gets a nudge to start.
 * The bar fills toward the next milestone.
 *
 * `streak` is null before the browser has read storage: the strip keeps its
 * height so nothing below jumps when it fills in.
 */
const { streak, studiedToday, tr } = defineProps<{
  streak: number | null
  studiedToday: boolean
  tr: boolean
}>()

const MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365]
const goal = computed(() => {
  const s = streak ?? 0
  return MILESTONES.find((m) => m > s) ?? Math.ceil((s + 1) / 100) * 100
})
const fill = computed(() => Math.min(100, ((streak ?? 0) / goal.value) * 100))

const message = computed(() => {
  const s = streak ?? 0
  if (streak === null) return { title: '', sub: '' }
  if (s === 0)
    return tr
      ? { title: 'Bugün başla', sub: 'Tek bir test, yeni serinin ilk günü.' }
      : { title: 'Start today', sub: 'One test is day one of a new streak.' }
  if (!studiedToday)
    return tr
      ? { title: `${s} günlük serin bekliyor`, sub: 'Bugün bir test çöz, seriyi koru.' }
      : { title: `Your ${s}-day streak is waiting`, sub: 'Solve one test today to keep it.' }
  const title = tr ? `${s} gün üst üste` : `${s} days in a row`
  const sub =
    s >= 30
      ? tr ? 'Efsane bir seri. Böyle devam!' : 'A legendary run. Keep going!'
      : s >= 14
        ? tr ? 'Durdurulamıyorsun!' : 'Unstoppable!'
        : s >= 7
          ? tr ? 'Koca bir hafta, harikasın!' : 'A whole week, amazing!'
          : s >= 3
            ? tr ? 'Harika gidiyorsun!' : 'You are on a roll!'
            : tr ? 'Güzel başlangıç!' : 'Nice start!'
  return { title, sub }
})

const tier = computed(() => {
  const s = streak ?? 0
  if (!studiedToday || s === 0) return { chip: 'bg-muted text-ink-soft', icon: 'size-5' }
  if (s >= 30) return { chip: 'quiz-fire quiz-blaze text-white quiz-ring', icon: 'size-5 quiz-flicker-fast' }
  if (s >= 14) return { chip: 'quiz-fire text-white quiz-glow-soft', icon: 'size-5 quiz-flicker-fast' }
  if (s >= 3) return { chip: 'bg-warning/25 text-warning', icon: 'size-5 quiz-flicker' }
  return { chip: 'bg-warning/15 text-warning', icon: 'size-5' }
})
</script>

<template>
  <section class="surface rounded-card streak-strip flex items-center gap-3 px-3 py-2" aria-live="polite">
    <span class="grid size-9 shrink-0 place-items-center rounded-full" :class="tier.chip" aria-hidden="true">
      <Flame :class="tier.icon" />
    </span>
    <span class="min-w-0 flex-1" data-allow-mismatch="text">
      <span class="block truncate text-sm leading-tight font-bold">{{ message.title }}</span>
      <span class="text-ink-soft block truncate text-xs leading-tight">{{ message.sub }}</span>
    </span>
    <span v-if="streak !== null" class="grid w-16 shrink-0 gap-1 text-end">
      <span class="text-ink-soft text-[11px] leading-none font-semibold tabular-nums">{{ streak }}/{{ goal }}</span>
      <span
        class="bg-muted h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        :aria-valuenow="streak"
        :aria-valuemax="goal"
        :aria-label="tr ? `Sonraki hedef: ${goal} gün` : `Next goal: ${goal} days`"
      >
        <span class="streak-fill block h-full rounded-full" :style="{ width: `${fill}%` }" />
      </span>
    </span>
  </section>
</template>

<style scoped>
.streak-strip {
  min-height: 3.25rem;
}
.streak-fill {
  background: linear-gradient(90deg, var(--color-warning), var(--color-negative));
  transition: width 0.6s ease-out;
}
@media (prefers-reduced-motion: reduce) {
  .streak-fill {
    transition: none;
  }
}
</style>
