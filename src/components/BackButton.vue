<script lang="ts">
import { inject, onBeforeUnmount, onMounted, type InjectionKey, type Ref } from 'vue'

/**
 * One back button on screen, always in the sticky site header, so it is
 * never scrolled away. A section with its own level in local state
 * (StudyHeader) registers how to step up while mounted; the header's back
 * then closes that section first, and goes up a page only when none is open.
 */
export const SECTION_BACK: InjectionKey<Ref<(() => void)[]>> = Symbol('section-back')
export function registerSectionBack(back: () => void) {
  const stack = inject(SECTION_BACK, null)
  if (!stack) return
  onMounted(() => stack.value.push(back))
  onBeforeUnmount(() => {
    const i = stack.value.lastIndexOf(back)
    if (i >= 0) stack.value.splice(i, 1)
  })
}
</script>

<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

/**
 * The one back control on the site — in the site header and in a study
 * section's header it looks the same: a 44px hit area holding a quiet 36px
 * pill, the chevron nudging back on hover. The look lives in main.css
 * (`.back-btn`, shared with the header's other icon buttons).
 */
const { label, variant = 'header' } = defineProps<{ label: string; variant?: 'header' | 'inline' }>()
const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <button
    type="button"
    class="back-btn focus-ring press"
    :class="variant === 'header' ? '-ms-1.5' : ''"
    :aria-label="label"
    :title="label"
    @click="emit('click')"
  >
    <AppIcon name="chevron-left" :stroke-width="2.25" class="back-chev size-5 rtl:-scale-x-100" aria-hidden="true" />
  </button>
</template>
