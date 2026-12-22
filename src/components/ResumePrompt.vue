<script setup lang="ts">
import { BaseButton } from 'rei-kit'

import { usePageContext } from '@/lib/page'

/** "Pick up where you left off?" — offered on entering a page, never forced. */
defineProps<{ label: string }>()
const emit = defineEmits<{ go: []; dismiss: [] }>()
const { pick } = usePageContext()
</script>

<template>
  <div
    role="status"
    class="border-primary bg-muted rounded-control mb-4 flex flex-wrap items-center gap-2 border-s-4 px-3 py-2 text-sm"
  >
    <span class="min-w-0 flex-1"
      >{{ pick(['Kaldığın yerden devam etmek ister misin?', 'Pick up where you left off?']) }} <b class="jp">{{ label }}</b></span
    >
    <BaseButton size="sm" @click="emit('go')">{{ pick(['Devam et', 'Continue']) }}</BaseButton>
    <BaseButton size="sm" variant="ghost" @click="emit('dismiss')">{{ pick(['Hayır', 'No']) }}</BaseButton>
  </div>
</template>
