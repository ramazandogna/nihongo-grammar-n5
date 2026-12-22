<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { ArrowUp } from 'lucide-vue-next'

/**
 * "Back to the top": rei-kit's icon button, floating in the lower corner once
 * the reader has scrolled a little way down (above the bottom tabs on the
 * pages that have them). It rises in, and takes the page
 * up smoothly (at once with less motion).
 */
const { label } = defineProps<{ label: string }>()
const shown = ref(false)
let frame = 0
function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    shown.value = window.scrollY > Math.min(480, window.innerHeight * 0.6)
  })
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
function up() {
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="to-top">
    <div v-if="shown" class="to-top">
      <BaseButton icon variant="secondary" :aria-label="label" :title="label" @click="up">
        <ArrowUp class="size-5" aria-hidden="true" />
      </BaseButton>
    </div>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  z-index: 30;
  /* Inside the phone frame (430px wide on a large screen), not at the window's edge. */
  inset-inline-end: max(1rem, env(safe-area-inset-right), calc((100vw - 430px) / 2 + 1rem));
  bottom: max(1rem, env(safe-area-inset-bottom));
  border-radius: var(--radius-control, 0.75rem);
  box-shadow: 0 10px 24px -10px color-mix(in oklab, var(--color-ink) 45%, transparent);
}
.to-top :deep(button) {
  backdrop-filter: blur(8px);
  background: color-mix(in oklab, var(--color-surface) 88%, transparent);
}
.to-top-enter-active,
.to-top-leave-active {
  transition:
    opacity 0.35s var(--ease-out-soft, ease),
    translate 0.45s cubic-bezier(0.34, 1.56, 0.64, 1),
    scale 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.to-top-enter-from,
.to-top-leave-to {
  opacity: 0;
  translate: 0 12px;
  scale: 0.8;
}
@media (prefers-reduced-motion: reduce) {
  .to-top-enter-active,
  .to-top-leave-active {
    transition: opacity 0.2s;
  }
  .to-top-enter-from,
  .to-top-leave-to {
    translate: none;
    scale: none;
  }
}
</style>
