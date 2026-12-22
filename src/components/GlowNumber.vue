<script setup lang="ts">
import { CountUp } from 'rei-kit/motion'

/**
 * A headline number: it counts up into place like a counter (rei-kit CountUp),
 * in one colour, nothing sweeping across it.
 *
 * Readable first: ink with a touch of its tone (35% in light, 20% in dark) and
 * a tight halo in the surface colour that lifts it off the liquid behind, so
 * it stays at 4.5:1 or better on the cells and the cards.
 * Plain, still text for a reader who asked for less motion (the kit's rule).
 */
const {
  value,
  suffix = '',
  tone = 'primary',
  decimals = 0,
  locale,
} = defineProps<{
  value: number
  /** Written right after the number, e.g. `%`. */
  suffix?: string
  /** A palette colour mixed into the ink; `host` takes the surrounding `--tone`. */
  tone?: 'primary' | 'accent' | 'positive' | 'warning' | 'negative' | 'host'
  decimals?: number
  locale?: string
}>()
</script>

<template>
  <span class="glow-num" :style="tone === 'host' ? undefined : { '--tone': `var(--color-${tone})` }">
    <CountUp :value="value" :duration="1600" :format="{ maximumFractionDigits: decimals }" :locale="locale" /><span
      v-if="suffix"
      class="glow-suffix"
      >{{ suffix }}</span
    >
  </span>
</template>

<style scoped>
.glow-num {
  --real-ink: var(--color-ink);
  --num-base: color-mix(in oklab, var(--tone) 35%, var(--real-ink));
  display: inline-block;
  color: var(--num-base);
  font-variant-numeric: tabular-nums;
  filter: drop-shadow(0 0 2px var(--color-surface)) drop-shadow(0 0 1px var(--color-surface));
}
:global(.dark) .glow-num {
  --num-base: color-mix(in oklab, var(--tone) 20%, var(--real-ink));
}
@media (prefers-contrast: more) {
  .glow-num {
    --num-base: var(--real-ink);
  }
}
.glow-suffix {
  font-size: 0.6em;
  margin-inline-start: 0.05em;
}
@media (forced-colors: active) {
  .glow-num {
    filter: none;
  }
}
</style>
