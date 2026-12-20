<script setup lang="ts">
import { CountUp, TextShimmer } from 'rei-kit/motion'

/**
 * A headline number: counts up into place (rei-kit CountUp), a band of the
 * palette sweeps across it (TextShimmer) and it glows in its own colour.
 * The glow is a drop-shadow filter, not text-shadow: the shimmer fills the
 * letters with a clipped background, and a text-shadow would paint over it.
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
  /** A palette colour: the letters' base and the glow. */
  tone?: 'primary' | 'accent' | 'positive' | 'warning' | 'negative'
  decimals?: number
  locale?: string
}>()
</script>

<template>
  <span class="glow-num" :style="{ '--tone': `var(--color-${tone})` }">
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
  display: inline-block;
  font-variant-numeric: tabular-nums;
  filter: drop-shadow(0 0 9px color-mix(in oklab, var(--tone) 55%, transparent))
    drop-shadow(0 2px 1px color-mix(in oklab, var(--tone) 30%, transparent));
}
.glow-num :deep(.rk-shimmer) {
  --color-ink: var(--tone);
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
