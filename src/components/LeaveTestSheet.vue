<script setup lang="ts">
import { computed } from 'vue'
import { BaseButton, BaseSheet } from 'rei-kit'

import { usePageContext } from '@/lib/page'
import AppIcon from '@/components/AppIcon.vue'

/**
 * “Leave the test?” — asked by the quiz engine and by pages with their own
 * test route. A short sheet, as tall as its content: what happens (the run
 * is saved), then stay (the main action) and leave.
 */
const { open } = defineProps<{ open: boolean }>()
const emit = defineEmits<{ leave: []; stay: [] }>()
const { t } = usePageContext()

const model = computed({
  get: () => open,
  set: (v: boolean) => {
    if (!v) emit('stay')
  },
})
</script>

<template>
  <BaseSheet v-model="model" :title="t.leaveTitle" :close-label="t.close">
    <div class="ask-sheet short-sheet grid gap-4 pb-2">
      <div class="ask-card is-leave rounded-card flex items-center gap-3 p-3">
        <span class="ask-ico rounded-control grid size-12 shrink-0 place-items-center" aria-hidden="true"
          ><AppIcon name="log-out" class="size-5"
        /></span>
        <span class="min-w-0 flex-1 text-[15px] leading-snug">{{ t.leaveText }}</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <BaseButton variant="secondary" @click="emit('leave')"
          ><AppIcon name="log-out" class="size-4" aria-hidden="true" />{{ t.leave }}</BaseButton
        >
        <BaseButton @click="emit('stay')">{{ t.stay }}</BaseButton>
      </div>
    </div>
  </BaseSheet>
</template>
