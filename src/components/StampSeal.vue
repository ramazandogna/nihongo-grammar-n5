<script setup lang="ts">
import { ref, watch } from 'vue'

/**
 * The hanko seal itself: a faint dashed ring while off; on, a seal is
 * pressed onto the page (drops in, turns, ink bleeds) and stays as a pale
 * mark. The press plays only on the change, never on mount; reduced motion
 * just swaps the look (main.css `.stamp-*`). Decorative: the control that
 * holds it carries the checkbox role and the name.
 *
 * Used by StampToggle and by every list row that ticks something off, so
 * "done" looks the same everywhere.
 */
const { checked, glyph = '済', size = 'md' } = defineProps<{
  checked: boolean
  glyph?: string
  size?: 'xs' | 'sm' | 'md'
}>()

const pressed = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
watch(
  () => checked,
  (on) => {
    if (!on) return
    pressed.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (pressed.value = false), 600)
  },
)
const SIZE = { xs: 'size-7 text-xs', sm: 'size-8 text-sm', md: 'size-10 text-lg' }
</script>

<template>
  <span class="stamp-seal jp relative grid shrink-0 place-items-center rounded-full" :class="[SIZE[size], { 'is-on': checked }]" aria-hidden="true">
    <span v-if="checked" class="stamp-ink grid size-full place-items-center rounded-full font-bold" :class="pressed ? 'stamp-press' : ''">{{
      glyph
    }}</span>
  </span>
</template>
