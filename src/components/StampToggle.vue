<script setup lang="ts">
import StampSeal from './StampSeal.vue'

/**
 * A hanko-style checkbox: StampSeal with a label beside or under it.
 */
const { checked, disabled = false, glyph = '済', size = 'md', layout = 'row' } = defineProps<{
  checked: boolean
  label: string
  /** A short line under/next to the label, e.g. "3/11 kanji" while locked. */
  hint?: string
  disabled?: boolean
  glyph?: string
  size?: 'sm' | 'md'
  layout?: 'row' | 'stack'
}>()
const emit = defineEmits<{ toggle: [] }>()

function toggle() {
  if (!disabled) emit('toggle')
}
</script>

<template>
  <button
    type="button"
    role="checkbox"
    :aria-checked="checked"
    :aria-disabled="disabled || undefined"
    :aria-label="hint ? `${label} · ${hint}` : label"
    class="stamp focus-ring rounded-control inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 text-sm font-semibold"
    :class="[
      layout === 'stack' ? 'flex-col gap-0.5 px-1 py-1.5 text-[11px] leading-tight' : 'px-1.5',
      disabled ? 'stamp-disabled cursor-not-allowed' : 'cursor-pointer',
      checked ? 'stamp-on' : '',
    ]"
    @click="toggle"
  >
    <StampSeal :checked="checked" :glyph="glyph" :size="size" />
    <span class="text-center">
      <span class="block">{{ label }}</span>
      <span v-if="hint" class="text-ink-soft block text-[11px] font-normal tabular-nums">{{ hint }}</span>
    </span>
  </button>
</template>
