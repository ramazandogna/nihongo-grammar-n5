<script setup lang="ts">
import BrandMark from './BrandMark.vue'

/**
 * The full logo on one line: レイ, then 日本語 turned 90° to the same height,
 * then REINIHONGO with its capitals as tall as the mark.
 *
 * The word is one word, set like a stack of cut-out letters: each letter
 * sits a little over the one before (R at the back, E on it, I on E…), so
 * close that they overlap. A thin sliver of the ground colour on each
 * letter's left (`--logo-cut`) carves it off the letter beneath, and a short
 * edge falls back-right behind it: the layered, 3D look. Between REI and
 * NIHONGO the stack breaks for only the tiniest gap.
 *
 * `--logo-h` is the mark's height (header default 20px); the word's size
 * follows from it (Plus Jakarta Sans caps ≈ 0.77em of ink).
 */
const REI = ['R', 'E', 'I']
const NIHONGO = ['N', 'I', 'H', 'O', 'N', 'G', 'O']
/** The narrow I (and the letter after it) slide in further, so every letter still sits on the one before. */
const fit = (part: string[], i: number) => ({ 'is-i': part[i] === 'I', 'after-i': i > 0 && part[i - 1] === 'I' })
</script>

<template>
  <span class="brand-logo">
    <BrandMark class="brand-logo-mark" />
    <!-- Written in capitals in the source: CSS uppercase under lang="tr" would dot the I's (İ). -->
    <span class="brand-logo-word" lang="en" role="img" aria-label="REINIHONGO">
      <span class="brand-part" aria-hidden="true"
        ><span v-for="(c, i) in REI" :key="`r${i}`" class="brand-ch" :class="fit(REI, i)" :style="{ '--i': i }">{{
          c
        }}</span></span
      ><span class="brand-part brand-nihongo" aria-hidden="true"
        ><span v-for="(c, i) in NIHONGO" :key="`n${i}`" class="brand-ch" :class="fit(NIHONGO, i)" :style="{ '--i': i + 3 }">{{
          c
        }}</span></span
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
  margin-inline-start: 0.12em;
}
.brand-ch {
  position: relative;
  display: inline-block;
  /* Each letter laid over the one before (later letters paint on top). */
  margin-inline-start: -0.12em;
  text-shadow:
    /* the cut: the ground colour just left of the letter, carving it off the one beneath */
    -0.04em 0 0 var(--cut),
    -0.03em 0.02em 0 var(--cut),
    /* the extruded edge falling back-right, and its soft shade */
    0.025em 0.03em 0 var(--edge),
    0.05em 0.06em 0.015em color-mix(in oklab, var(--edge) 40%, transparent);
}
.brand-ch.is-i {
  margin-inline-start: -0.2em;
}
.brand-ch.after-i {
  margin-inline-start: -0.14em;
}
.brand-part:first-child .brand-ch:first-child {
  margin-inline-start: 0;
}
:global(.dark) .brand-logo-word {
  --edge: color-mix(in oklab, var(--color-primary) 66%, var(--color-canvas));
}
</style>
