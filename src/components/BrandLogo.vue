<script setup lang="ts">
import BrandMark from './BrandMark.vue'

/**
 * The full logo: the mark (レイ over 日本語, the two lines the same width) on
 * the left, REINIHONGO on the right with its capitals as tall as the two
 * lines together.
 *
 * The word is one word, set like a stack of cut-out letters: each letter
 * sits a little over the one before (R at the back, E on it, I on E…), so
 * close that they overlap. A thin sliver of the ground colour on each
 * letter's left (`--logo-cut`) carves it off the letter beneath, and a short
 * edge falls back-right behind it: the layered, 3D look. Between REI and
 * NIHONGO the stack breaks for only the tiniest gap.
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
  --edge: color-mix(in oklab, var(--color-primary) 72%, var(--color-surface));
  --cut: var(--logo-cut, var(--color-surface));
  display: inline-flex;
  font-family: var(--font-sans);
  font-weight: 760;
  /* Cap ink = 0.77em: the capitals are as tall as the mark. */
  font-size: calc(var(--logo-h) / 0.77);
  line-height: var(--logo-h);
  white-space: nowrap;
  color: var(--color-ink);
}
.brand-part {
  display: inline-flex;
}
/* The stack breaks once: the letters stop overlapping and a hair of air shows. */
.brand-nihongo {
  margin-inline-start: 0.1em;
}
.brand-ch {
  position: relative;
  display: inline-block;
  /* Each letter laid over the one before (later letters paint on top). */
  margin-inline-start: -0.085em;
  text-shadow:
    /* the cut: the ground colour just left of the letter, carving it off the one beneath */
    -0.045em 0 0 var(--cut),
    -0.03em 0.02em 0 var(--cut),
    /* the extruded edge falling back-right, and its soft shade */
    0.025em 0.03em 0 var(--edge),
    0.05em 0.06em 0.015em color-mix(in oklab, var(--edge) 40%, transparent);
}
.brand-part:first-child .brand-ch:first-child {
  margin-inline-start: 0;
}
:global(.dark) .brand-logo-word {
  --edge: color-mix(in oklab, var(--color-primary) 66%, var(--color-canvas));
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
