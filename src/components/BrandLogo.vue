<script setup lang="ts">
import BrandMark from './BrandMark.vue'

/**
 * The full logo: the mark (レイ over 日本語, the two lines the same width) on
 * the left, REINIHONGO on the right with its capitals as tall as the two
 * lines together.
 *
 * The word is one word: its letters are set so tight that each one steps
 * onto the one before, with a short extruded edge behind each (a stacked,
 * 3D look); the step from REI to NIHONGO is only a hair wider, so the two
 * parts read, but never as two separate words.
 *
 * `--logo-h` is the mark's height (header default 20px); the word's size
 * follows from it (Plus Jakarta Sans caps ≈ 0.77em of ink). `wave` lifts the
 * letters one after another now and then (the footer).
 */
const { wave = false } = defineProps<{ wave?: boolean }>()
const REI = ['R', 'E', 'I']
const NIHONGO = ['N', 'I', 'H', 'O', 'N', 'G', 'O']
</script>

<template>
  <span class="brand-logo" :class="{ 'is-wave': wave }">
    <BrandMark class="brand-logo-mark" />
    <!-- Written in capitals in the source: CSS uppercase under lang="tr" would dot the I's (İ). -->
    <span class="brand-logo-word" lang="en" role="img" aria-label="REINIHONGO">
      <span class="brand-part" aria-hidden="true"
        ><span v-for="(c, i) in REI" :key="`r${i}`" class="brand-ch" :style="{ '--i': i }">{{ c }}</span></span
      ><span class="brand-part brand-nihongo" aria-hidden="true"
        ><span v-for="(c, i) in NIHONGO" :key="`n${i}`" class="brand-ch" :style="{ '--i': i + 3 }">{{ c }}</span></span
      >
    </span>
  </span>
</template>

<style scoped>
.brand-logo {
  --logo-h: 20px;
  display: inline-flex;
  align-items: center;
  gap: calc(var(--logo-h) * 0.32);
  min-width: 0;
}
.brand-logo-mark {
  width: auto;
  height: var(--logo-h);
}
.brand-logo-word {
  --edge: color-mix(in oklab, var(--color-primary) 75%, var(--color-surface));
  display: inline-flex;
  font-family: var(--font-sans);
  font-weight: 750;
  /* Cap ink = 0.77em: the capitals are as tall as the mark. */
  font-size: calc(var(--logo-h) / 0.77);
  line-height: var(--logo-h);
  white-space: nowrap;
  color: var(--color-ink);
}
.brand-part {
  display: inline-flex;
}
/* A hair more room between the two parts than between letters. */
.brand-nihongo {
  margin-inline-start: 0.06em;
}
.brand-ch {
  position: relative;
  display: inline-block;
  /* Each letter steps onto the one before it. */
  margin-inline-start: -0.035em;
  /* A short extruded edge behind each letter: the stacked 3D look. */
  text-shadow:
    0.02em 0.025em 0 var(--edge),
    0.04em 0.05em 0.01em color-mix(in oklab, var(--edge) 45%, transparent);
}
.brand-part:first-child .brand-ch:first-child {
  margin-inline-start: 0;
}
:global(.dark) .brand-logo-word {
  --edge: color-mix(in oklab, var(--color-primary) 70%, var(--color-canvas));
}
@media (prefers-reduced-motion: no-preference) {
  .brand-logo.is-wave .brand-ch {
    animation: brand-wave 7s ease-in-out infinite;
    animation-delay: calc(var(--i) * 0.12s);
  }
}
@keyframes brand-wave {
  0%,
  70%,
  100% {
    translate: 0 0;
  }
  76% {
    translate: 0 -0.12em;
  }
  82% {
    translate: 0 0;
  }
}
</style>
