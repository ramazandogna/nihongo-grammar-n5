<script setup lang="ts">
import type { StyleValue } from 'vue'

/** "Test %90": the last score, coloured by band; hidden when there is none. */
defineProps<{
  test: number | null
  badge: (p: number) => StyleValue
  testLabel: string
  /** Appended to a failing score (e.g. "kaldı"). */
  failed?: string
  /** Side by side (list rows) instead of stacked. */
  row?: boolean
}>()
</script>

<template>
  <span v-if="test !== null" :class="row ? 'flex flex-wrap items-center gap-1' : 'flex shrink-0 flex-col items-end gap-1'">
    <span
      v-if="test !== null"
      class="rounded-full px-2 py-0.5 text-xs font-bold whitespace-nowrap tabular-nums"
      :style="badge(test)"
      >{{ testLabel }} %{{ test }}<template v-if="failed && test < 75"> · {{ failed }}</template></span
    >
  </span>
</template>
