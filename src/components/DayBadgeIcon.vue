<script setup lang="ts">
import { useId } from 'vue'

/**
 * A day's mark, the same four looks the calendar squares take (main.css
 * "Study calendar marks"), drawn as icons for the legend and the Today card:
 *
 * - `max`   the deepest green square, glowing: a full day of points.
 * - `star`  a gold star: two of the three extras.
 * - `shine` a gold diamond (the square turned on its corner): all three.
 * - `crown` a flame-red diamond with a flame on top: all three and 15+ points.
 *
 * Decorative: the text beside it says what it means.
 */
const { kind, size = 18 } = defineProps<{ kind: 'max' | 'star' | 'shine' | 'crown'; size?: number }>()
const id = useId()
</script>

<template>
  <svg
    class="day-badge-icon shrink-0"
    :class="`is-${kind}`"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="`${id}-gold`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe27a" />
        <stop offset="1" stop-color="#e09a12" />
      </linearGradient>
      <linearGradient :id="`${id}-fire`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffb347" />
        <stop offset="1" stop-color="#e2452b" />
      </linearGradient>
    </defs>
    <rect v-if="kind === 'max'" x="4" y="4" width="16" height="16" rx="3.5" class="dbi-max" />
    <path
      v-else-if="kind === 'star'"
      d="M12 2.6l2.75 5.75 6.3.8-4.62 4.37 1.17 6.25L12 16.7l-5.6 3.07 1.17-6.25L2.95 9.15l6.3-.8z"
      :fill="`url(#${id}-gold)`"
      stroke="#b97b06"
      stroke-width="0.8"
      stroke-linejoin="round"
    />
    <template v-else>
      <rect
        x="6.2"
        :y="kind === 'crown' ? 9.2 : 6.2"
        width="11.6"
        height="11.6"
        rx="2.4"
        :transform="`rotate(45 12 ${kind === 'crown' ? 15 : 12})`"
        :fill="`url(#${id}-${kind === 'crown' ? 'fire' : 'gold'})`"
        :stroke="kind === 'crown' ? '#b8321c' : '#b97b06'"
        stroke-width="0.8"
      />
      <path
        v-if="kind === 'crown'"
        class="dbi-flame"
        d="M12 1.2c.4 1.9 2.3 2.7 2.3 4.6A2.3 2.3 0 0 1 12 8.1a2.3 2.3 0 0 1-2.3-2.3c0-.9.5-1.5 1-2 .2.7.6 1 1 1 .2-1.1-.2-2.3.3-3.6z"
        :fill="`url(#${id}-fire)`"
      />
    </template>
  </svg>
</template>

<style scoped>
.dbi-max {
  fill: #216e39;
}
:global(.dark) .dbi-max {
  fill: #39d353;
}
.day-badge-icon.is-max {
  filter: drop-shadow(0 0 3px rgb(57 211 83 / 0.6));
}
.day-badge-icon.is-star,
.day-badge-icon.is-shine {
  filter: drop-shadow(0 0 3px rgb(250 204 21 / 0.55));
}
.day-badge-icon.is-crown {
  overflow: visible;
  filter: drop-shadow(0 0 3px rgb(226 69 43 / 0.55));
}
@media (prefers-reduced-motion: no-preference) {
  .dbi-flame {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: dbi-flicker 1.6s ease-in-out infinite;
  }
}
@keyframes dbi-flicker {
  50% {
    scale: 0.88 1.12;
  }
}
</style>
