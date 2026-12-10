<script lang="ts">
import { inject, onBeforeUnmount, onMounted, type InjectionKey, type Ref } from 'vue'

/**
 * Only one back button on screen. SiteLayout provides a counter; a section
 * header with its own back (StudyHeader — some pages keep their level in
 * local state, so only it knows how to step up) registers while mounted, and
 * the site header hides its back arrow meanwhile.
 */
export const SECTION_BACK: InjectionKey<Ref<number>> = Symbol('section-back')
export function registerSectionBack() {
  const count = inject(SECTION_BACK, null)
  if (!count) return
  onMounted(() => count.value++)
  onBeforeUnmount(() => count.value--)
}
</script>

<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'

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
    <ChevronLeft :stroke-width="2.25" class="back-chev size-5 rtl:-scale-x-100" aria-hidden="true" />
  </button>
</template>
