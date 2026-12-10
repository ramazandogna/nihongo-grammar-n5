<script setup lang="ts" generic="V extends string">
import { computed, nextTick, onMounted, ref, watch, type Component } from 'vue'
import {
  BookOpen,
  BookText,
  ClipboardCheck,
  GraduationCap,
  Headphones,
  Languages,
  PencilLine,
  Puzzle,
  Target,
} from 'lucide-vue-next'

import { usePageContext } from '@/lib/page'

/**
 * The stages of one topic as a pill floating over the bottom of the screen,
 * in thumb reach and visible at any scroll depth — switching stage (read →
 * practice → test) is the main loop, so it stays one tap away.
 *
 * Every tab is an icon over a short label in equal columns; the selected one
 * sits on a sliding pill. Arrow / Home / End move between tabs (WAI-ARIA tabs
 * pattern). Fixed, not teleported (SSR); `left: 50%` keeps it centred in the
 * 430px app frame on a wide window. On a full-screen test (`data-playing` on
 * the frame) it slides away; a quiz inside a tab keeps it, and the bottom
 * room reserved below keeps the answers and the Next button clear of it.
 */
const { tabs, label, panel } = defineProps<{
  tabs: readonly { value: V; label: string }[]
  /** The tablist's name; the page title when not given. */
  label?: string
  /** The id of the element the tabs control, when there is one. */
  panel?: string
}>()
const model = defineModel<V>({ required: true })
const { page } = usePageContext()

/** An icon per known stage; anything else gets a neutral one. */
const ICONS: Record<string, Component> = {
  read: BookOpen,
  reading: BookOpen,
  grammar: Languages,
  words: BookText,
  learn: GraduationCap,
  practice: PencilLine,
  test: Target,
  exam: ClipboardCheck,
  listen: Headphones,
  game: Puzzle,
}
const icon = (v: string) => ICONS[v] ?? BookText

const index = computed(() =>
  Math.max(
    0,
    tabs.findIndex((t) => t.value === model.value),
  ),
)
const buttons = ref<HTMLButtonElement[]>([])
function toTop() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
function select(i: number, focus = false) {
  const n = (i + tabs.length) % tabs.length
  const t = tabs[n]
  if (!t) return
  if (t.value !== model.value) {
    model.value = t.value
    toTop()
  }
  if (focus) nextTick(() => buttons.value[n]?.focus())
}
function onKey(e: KeyboardEvent) {
  const rtl = (e.currentTarget as HTMLElement).matches(':dir(rtl)')
  if (e.key === 'ArrowRight') select(index.value + (rtl ? -1 : 1), true)
  else if (e.key === 'ArrowLeft') select(index.value + (rtl ? 1 : -1), true)
  else if (e.key === 'Home') select(0, true)
  else if (e.key === 'End') select(tabs.length - 1, true)
  else return
  e.preventDefault()
}

/* The pill slides; without a measured position (SSR, first paint) it is simply placed. */
const ready = ref(false)
onMounted(() => requestAnimationFrame(() => (ready.value = true)))
/* Each move ends with a small settle (1.04 → 1); two names so the animation restarts. */
const settle = ref(0)
watch(index, () => settle.value++)
</script>

<template>
  <div class="ftabs" :class="{ 'is-ready': ready }" :style="{ '--n': tabs.length, '--i': index }">
    <div
      role="tablist"
      class="ftabs-list"
      :aria-label="label ?? page.title"
      aria-orientation="horizontal"
      @keydown="onKey"
    >
      <span
        class="ftabs-pill"
        :class="settle ? (settle % 2 ? 'settle-a' : 'settle-b') : ''"
        aria-hidden="true"
      />
      <button
        v-for="(t, i) in tabs"
        :key="t.value"
        ref="buttons"
        type="button"
        role="tab"
        :aria-selected="i === index"
        :tabindex="i === index ? 0 : -1"
        :aria-controls="panel"
        class="ftabs-tab focus-ring press"
        :class="i === index ? 'text-on-primary' : 'text-ink-soft hover:text-ink'"
        @click="select(i)"
      >
        <component :is="icon(t.value)" class="size-5 shrink-0" aria-hidden="true" />
        <span class="max-w-full truncate text-[11px] leading-tight font-semibold">{{ t.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.ftabs {
  position: fixed;
  bottom: calc(12px + env(safe-area-inset-bottom));
  left: 50%;
  translate: -50% 0;
  width: min(calc(100vw - 24px), calc(430px - 24px));
  z-index: 30;
  padding: 0.25rem;
  border: 1px solid var(--color-hair);
  border-radius: 9999px;
  background: color-mix(in oklab, var(--color-surface) 72%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
  box-shadow: 0 12px 32px -12px rgb(0 0 0 / 0.35);
}
.ftabs-list {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--n), minmax(0, 1fr));
}
.ftabs-tab {
  position: relative;
  z-index: 1;
  display: flex;
  min-width: 0;
  min-height: 3rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.125rem;
  padding: 0.375rem 0.25rem;
  border-radius: 9999px;
  transition: color 200ms;
}
.ftabs-pill {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: calc(100% / var(--n));
  border-radius: 9999px;
  background: var(--color-primary);
  box-shadow: 0 4px 12px -4px color-mix(in oklab, var(--color-primary) 60%, transparent);
  translate: calc(var(--i) * 100%) 0;
}
:dir(rtl) .ftabs-pill {
  translate: calc(var(--i) * -100%) 0;
}
@media (prefers-reduced-motion: no-preference) {
  .ftabs {
    animation: ftabs-in 320ms var(--ease-out-soft) 160ms backwards;
    transition:
      translate 380ms var(--ease-out-soft),
      opacity 380ms var(--ease-out-soft);
  }
  .is-ready .ftabs-pill {
    transition: translate var(--motion-medium) var(--ease-spring);
  }
  .ftabs-pill.settle-a {
    animation: ftabs-settle-a var(--motion-medium) var(--ease-out-soft);
  }
  .ftabs-pill.settle-b {
    animation: ftabs-settle-b var(--motion-medium) var(--ease-out-soft);
  }
}
@keyframes ftabs-in {
  from {
    opacity: 0;
    translate: -50% 16px;
  }
}
@keyframes ftabs-settle-a {
  0%,
  60% {
    scale: 1.04;
  }
}
@keyframes ftabs-settle-b {
  0%,
  60% {
    scale: 1.04;
  }
}
</style>

<!-- Not scoped: these read the page around the bar. -->
<style>
/* A full-screen test is open (`?test=`): the bar slides down out of the way.
   A quiz inside a tab keeps it; the reserved bottom room keeps its buttons clear. */
.app-frame[data-playing] .ftabs {
  translate: -50% calc(100% + 24px);
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
}
@media (prefers-reduced-motion: no-preference) {
  .app-frame[data-playing] .ftabs {
    transition:
      translate 220ms var(--ease-in-quick, cubic-bezier(0.4, 0, 1, 1)),
      opacity 220ms var(--ease-in-quick, cubic-bezier(0.4, 0, 1, 1)),
      visibility 0s 220ms;
  }
}
/* Room at the bottom of the frame, so the last line and the footer scroll clear of the bar. */
.app-frame:has(.ftabs):not([data-playing]) {
  padding-bottom: calc(84px + env(safe-area-inset-bottom));
}
/* The pager (the only sticky nav) rides just above the bar instead of under it. */
.app-frame:has(.ftabs):not([data-playing]) main nav.sticky {
  bottom: calc(76px + env(safe-area-inset-bottom));
}
</style>
