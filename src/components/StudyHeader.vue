<script setup lang="ts" generic="V extends string">
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { usePageContext } from '@/lib/page'
import { notation } from '@/lib/ruby'
import { askBeforeLeaving } from '@/lib/test-route'
import { registerSectionBack } from './BackButton.vue'
import FloatingTabs from './FloatingTabs.vue'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The bar above one section of a study page, in one compact row: back, the
 * section's name and, when there is more to say, an info button whose bubble
 * holds it — so a phone keeps its screen for the content. Tabs, if any,
 * float over the bottom of the screen (FloatingTabs); whatever the page puts
 * given in the default slot is their panel (`#study-panel`). While mounted, the site
 * header hides its own back arrow: one back button on screen.
 */
const { sub } = defineProps<{ title: string; sub?: string; tabs?: readonly { value: V; label: string }[] }>()
const view = defineModel<V>()
const emit = defineEmits<{ back: [] }>()
const { t } = usePageContext()
// The site header's back steps out of this section (asking first inside a running test).
registerSectionBack(() => askBeforeLeaving(() => emit('back')))

/* Tap to open (hover does not exist on a phone); outside tap or Esc closes. */
const infoOpen = ref(false)
const infoRoot = ref<HTMLElement | null>(null)
function onDocPointer(e: PointerEvent) {
  if (!infoRoot.value?.contains(e.target as Node)) infoOpen.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') infoOpen.value = false
}
onMounted(() => {
  document.addEventListener('pointerdown', onDocPointer)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocPointer)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <!-- `contents`: the header row sits straight in the page's flow. -->
  <div class="contents">
    <div class="flex min-h-11 items-center gap-1" :class="tabs ? 'mb-1' : 'mb-4'">
      <h1 class="jp min-w-0 truncate text-xl font-bold" v-html="notation(title)" />
      <div v-if="sub" ref="infoRoot" class="relative shrink-0">
        <button
          type="button"
          class="focus-ring text-ink-soft hover:text-primary rounded-control grid size-11 place-items-center"
          :aria-label="t.info"
          :aria-expanded="infoOpen"
          aria-controls="study-info"
          @click="infoOpen = !infoOpen"
        >
          <AppIcon name="info" class="size-4" aria-hidden="true" />
        </button>
        <p
          v-if="infoOpen"
          id="study-info"
          role="status"
          class="bg-ink text-canvas absolute start-0 top-full z-30 mt-1 w-56 rounded-[10px] px-3 py-2 text-[13px] leading-snug shadow-lg"
        >
          {{ sub }}
        </p>
      </div>
      <div class="ms-auto flex shrink-0 items-center"><slot name="end" /></div>
    </div>
    <template v-if="tabs && view !== undefined">
      <FloatingTabs v-model="view" :tabs="tabs" :panel="$slots.default ? 'study-panel' : undefined" />
      <div class="mb-3" aria-hidden="true" />
    </template>
    <!-- A page may hand its stage content in here, so the tabs can point at it. -->
    <div v-if="$slots.default" id="study-panel" :role="tabs ? 'tabpanel' : undefined"><slot /></div>
  </div>
</template>
