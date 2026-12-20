<script setup lang="ts">
/**
 * A day's square as the study calendar draws it, for the key and the Today
 * card: the deepest green, with the day's badges as tiny dots inside its
 * right edge (main.css "Study calendar marks"):
 *
 * - `max`   no dots: the deepest green alone, a full day of points.
 * - `star`  one gold dot: two of the three extras.
 * - `shine` two gold dots: all three.
 * - `crown` three dots, the top one flame red: all three and 15+ points.
 *
 * Decorative: the text beside it says what it means.
 */
const { kind, size = 18 } = defineProps<{ kind: 'max' | 'star' | 'shine' | 'crown'; size?: number }>()
const DOTS = { max: 0, star: 1, shine: 2, crown: 3 } as const
</script>

<template>
  <svg class="day-badge-icon shrink-0" viewBox="0 0 24 24" :width="size" :height="size" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="20" height="20" rx="4.5" class="dbi-cell" />
    <circle
      v-for="d in DOTS[kind]"
      :key="d"
      cx="17.6"
      :cy="18.2 - (d - 1) * 5.4"
      r="2.2"
      :fill="kind === 'crown' && d === 3 ? '#ff6a3d' : '#ffd34d'"
    />
  </svg>
</template>

<style scoped>
.dbi-cell {
  fill: #216e39;
}
:global(.dark) .dbi-cell {
  fill: #26a641;
}
</style>
