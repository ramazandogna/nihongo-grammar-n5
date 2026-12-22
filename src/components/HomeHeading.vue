<script setup lang="ts">
/**
 * A home-page section heading: a small spaced lead over a large title, and on
 * the right two kanji set vertically, exactly as tall as the two lines
 * together. Every section of the home page opens with one, with the same
 * room above and below.
 */
const { lead, title, kanji, level = 1 } = defineProps<{
  lead: string
  title: string
  /** Two kanji for the right side, e.g. 勉強. */
  kanji: string
  /** 1 for the page's own heading, 2 for its sections. */
  level?: 1 | 2
}>()
</script>

<template>
  <header class="home-head flex items-stretch justify-between gap-3">
    <div class="min-w-0 self-end">
      <p class="text-ink-soft text-xs font-bold tracking-[0.14em] uppercase">{{ lead }}</p>
      <component :is="level === 1 ? 'h1' : 'h2'" class="home-head-title text-2xl leading-tight font-extrabold">{{
        title
      }}</component>
    </div>
    <span class="home-head-jp font-jp text-ink-soft shrink-0 font-bold" lang="ja" aria-hidden="true">{{ kanji }}</span>
  </header>
</template>

<style scoped>
.home-head {
  margin-block: 1.75rem 1rem;
}
.home-head-title {
  letter-spacing: -0.01em;
}
/* Two characters stacked, as tall as the lead and the title together (≈3.5rem). */
.home-head-jp {
  writing-mode: vertical-rl;
  font-size: 1.6rem;
  line-height: 1.1;
  opacity: 0.35;
}
</style>
