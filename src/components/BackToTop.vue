<script setup lang="ts">
import { BackToTop } from 'rei-kit/web'

/**
 * rei-kit's own back-to-top button (rei-kit/web BackToTop): a ring that fills
 * with how far down the page is, the percentage inside, an arrow on hover.
 * Here it only gets its place: the lower corner inside the phone frame, and
 * above the bottom tabs or the Önceki / Sonraki bar (main.css .to-top rules).
 * Focus moves to <main> once at the top.
 */
const { label } = defineProps<{ label: string }>()
</script>

<template>
  <div class="to-top">
    <BackToTop :label="label" for="main" :threshold="320" />
  </div>
</template>

<style scoped>
.to-top {
  position: fixed;
  z-index: 30;
  /* Inside the phone frame (430px wide on a large screen), not at the window's edge. */
  inset-inline-end: max(1rem, env(safe-area-inset-right), calc((100vw - 430px) / 2 + 1rem));
  bottom: max(1rem, env(safe-area-inset-bottom));
}
</style>
