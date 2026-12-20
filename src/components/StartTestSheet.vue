<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, type RouteLocationRaw } from 'vue-router'
import { BaseButton, BaseSheet } from 'rei-kit'
import { Play } from 'lucide-vue-next'

import { usePageContext } from '@/lib/page'

/**
 * “Go into the test?” — asked before the home page drops the reader straight
 * into a test (continue, a word to review). It rises like every sheet: the
 * page darkens, then the panel comes up, its rows following one by one.
 */
const props = defineProps<{
  /** Where to go; null keeps the sheet shut. */
  to: RouteLocationRaw | null
  /** The test or page it opens. */
  title: string
  /** One short line: what happens there. */
  note?: string
  /** Shown big, e.g. `42%` done. */
  badge?: string
}>()
const emit = defineEmits<{ close: [] }>()
const { pick } = usePageContext()
const router = useRouter()

const open = computed({
  get: () => props.to !== null,
  set: (v: boolean) => !v && emit('close'),
})
function go() {
  const to = props.to
  emit('close')
  if (to) void router.push(to)
}
</script>

<template>
  <BaseSheet v-model="open" :title="pick(['Teste geçilsin mi?', 'Go into the test?'])" :close-label="pick(['Kapat', 'Close'])">
    <div class="start-sheet short-sheet grid gap-4 pb-2">
      <div class="start-card rounded-card flex items-center gap-3 p-3">
        <span class="start-ico rounded-control grid size-12 shrink-0 place-items-center" aria-hidden="true">
          <span v-if="badge" class="text-sm font-extrabold tabular-nums">{{ badge }}</span>
          <Play v-else class="size-5" />
        </span>
        <span class="min-w-0 flex-1">
          <span class="jp block truncate font-bold" v-html="title" />
          <span v-if="note" class="text-ink-soft block text-sm">{{ note }}</span>
        </span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <BaseButton variant="secondary" @click="emit('close')">{{ pick(['Vazgeç', 'Not now']) }}</BaseButton>
        <BaseButton @click="go"><Play class="size-4" aria-hidden="true" />{{ pick(['Başla', 'Start']) }}</BaseButton>
      </div>
    </div>
  </BaseSheet>
</template>

<style scoped>
.start-card {
  border: 1px solid color-mix(in oklab, var(--color-primary) 22%, var(--color-hair));
  background: color-mix(in oklab, var(--color-primary) 7%, var(--color-surface));
}
.start-ico {
  color: color-mix(in oklab, var(--color-primary) 75%, var(--color-ink));
  background: color-mix(in oklab, var(--color-primary) 16%, var(--color-surface));
}
/* After the panel has risen, its two rows arrive one after the other. */
@media (prefers-reduced-motion: no-preference) {
  .start-sheet > * {
    animation: start-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }
  .start-sheet > :nth-child(1) {
    animation-delay: 0.6s;
  }
  .start-sheet > :nth-child(2) {
    animation-delay: 0.72s;
  }
}
@keyframes start-in {
  from {
    opacity: 0;
    translate: 0 14px;
  }
}
</style>
