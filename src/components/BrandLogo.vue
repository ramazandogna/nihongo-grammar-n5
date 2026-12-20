<script setup lang="ts">
import { TextShimmer } from 'rei-kit/motion'

import BrandMark from './BrandMark.vue'

/**
 * The full logo: the mark (レイ over 日本語, the two lines the same width) on
 * the left, REINIHONGO on the right with its capitals exactly as tall as the
 * two lines together. REI and NIHONGO are each set tight, with a gap between
 * them: one name, read as two words.
 *
 * `--logo-h` is the height of the mark (default a phone-friendly clamp); the
 * word's font size follows from it (Plus Jakarta Sans caps ≈ 0.77em of ink).
 * `shimmer` runs a slow band of the palette over the word.
 */
const { shimmer = false } = defineProps<{ shimmer?: boolean }>()
</script>

<template>
  <span class="brand-logo">
    <BrandMark class="brand-logo-mark" />
    <!-- Written in capitals in the source: CSS uppercase under lang="tr" would dot the I's (İ). -->
    <span class="brand-logo-word" lang="en" aria-label="REINIHONGO">
      <TextShimmer v-if="shimmer" :duration="18" aria-hidden="true"
        ><span class="brand-rei">REI</span><span class="brand-nihongo">NIHONGO</span></TextShimmer
      >
      <span v-else aria-hidden="true"><span class="brand-rei">REI</span><span class="brand-nihongo">NIHONGO</span></span>
    </span>
  </span>
</template>

<style scoped>
.brand-logo {
  --logo-h: clamp(24px, 7.6vw, 30px);
  display: inline-flex;
  align-items: center;
  gap: calc(var(--logo-h) * 0.3);
  min-width: 0;
}
.brand-logo-mark {
  width: auto;
  height: var(--logo-h);
}
.brand-logo-word {
  display: block;
  font-family: var(--font-sans);
  font-weight: 800;
  /* Cap ink = 0.77em: the capitals are as tall as the mark. */
  font-size: calc(var(--logo-h) / 0.77);
  line-height: var(--logo-h);
  white-space: nowrap;
  /* Optical: caps sit on the baseline, nudge them onto the mark's middle. */
  transform: translateY(calc(var(--logo-h) * -0.04));
}
.brand-rei,
.brand-nihongo {
  letter-spacing: -0.045em;
}
.brand-rei {
  margin-inline-end: 0.2em;
}
</style>
