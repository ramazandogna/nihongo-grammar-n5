<script setup lang="ts" generic="V extends string">
import FloatingTabs from './FloatingTabs.vue'

/**
 * The stages of one topic — Reading, Grammar, Words, Practice, Test … Kept as
 * the name pages import; the bar itself is the floating pill (FloatingTabs).
 */
const props = defineProps<{ tabs: readonly { value: V; label: string }[]; label?: string; panel?: string }>()
const model = defineModel<V>({ required: true })
</script>

<template>
  <FloatingTabs v-bind="props" v-model="model" />
</template>
