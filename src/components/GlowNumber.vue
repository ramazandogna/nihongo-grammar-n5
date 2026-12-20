<script setup lang="ts">
import { CountUp, TextShimmer } from 'rei-kit/motion'

/**
 * A headline number: counts up into place (rei-kit CountUp) and a slow band
 * sweeps across it (TextShimmer).
 *
 * Readable first: the digits are ink with a touch of their tone (35% in light,
 * 20% in dark), the band sweeps toward full ink — darker in light, lighter in
 * dark, so it only ever adds contrast — and a tight halo in the surface colour
 * lifts them off the liquid behind. A coloured glow or a stroke was tried and
 * dropped: the letters were the water's own colour, 1.3–2:1 on it; this keeps
 * them at 4.5:1 or better on the cells and the cards.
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
    <TextShimmer :duration="12"
      ><CountUp :value="value" :duration="2800" :format="{ maximumFractionDigits: decimals }" :locale="locale" /><span
        v-if="suffix"
        class="glow-suffix"
        >{{ suffix }}</span
      ></TextShimmer
    >
  </span>
</template>

<style scoped>
.glow-num {
  --real-ink: var(--color-ink);
  --num-base: color-mix(in oklab, var(--tone) 35%, var(--real-ink));
  display: inline-block;
  font-variant-numeric: tabular-nums;
  filter: drop-shadow(0 0 2px var(--color-surface)) drop-shadow(0 0 1px var(--color-surface));
}
:global(.dark) .glow-num {
  --num-base: color-mix(in oklab, var(--tone) 20%, var(--real-ink));
}
.glow-num :deep(.rk-shimmer) {
  --color-ink: var(--num-base);
  --shimmer-base: var(--num-base);
  --shimmer-band: var(--real-ink);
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
