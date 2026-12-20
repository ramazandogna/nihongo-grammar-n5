<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseSheet } from 'rei-kit'

import HomeDashboard from '@/components/HomeDashboard.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import { usePage } from '@/lib/page'
import { onBeforeUnmount, ref, watch } from 'vue'
import {
  BookOpen,
  BookOpenText,
  Brush,
  ChevronRight,
  ClipboardCheck,
  MessagesSquare,
} from 'lucide-vue-next'

import { type GroupProgress, type Summary } from '@/lib/dashboard'
import { GROUPS, PAGES, type Group, type MenuGroup, type SitePage } from '@/site'

const { pick, lang } = usePage('/')

/** Title and description in the menu's language. */
const text = (x: { title: string; description: string; en: { title: string; description: string } }) =>
  lang.value === 'en' ? x.en : x

/** Open block, remembered so coming back to the menu lands in the same place. */
const open = ref<Group | null>(null)
function toggle(g: Group) {
  open.value = open.value === g ? null : g
}
/* While the sheet is open the page behind it stays put; only the sheet scrolls. */
watch(open, (g) => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = g ? 'hidden' : ''
  document.body.style.overflow = g ? 'hidden' : ''
})
onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
})
/** Each block's icon; the grammar book opens when expanded. */
const groupIcon = (name: MenuGroup['icon'], isOpen: boolean) =>
  ({ grammar: isOpen ? BookOpenText : BookOpen, jlpt: ClipboardCheck, kanji: Brush, phrases: MessagesSquare })[name]
/**
 * A block's pages, in this order; hidden ones are reached from inside another page.
 * JLPT: grammar review → vocabulary → past papers → reading/listening. Grammar:
 * higher level first (N3 → N4 → N5), so the current level sits on top.
 */
const ORDER = [
  '/blue-book/',
  '/n3-final/',
  '/n3-acil/',
  '/n3-kelime/',
  '/past-n3/',
  '/kanji-n3-book/',
  '/n4/',
  '/n5/',
  '/radikaller/',
  '/kanji-book-2/',
  '/matsuya/',
  '/business-nihongo/',
]
const rank = (p: SitePage) => ORDER.indexOf(p.path) + 1 || 99
const inGroup = (g: Group) =>
  PAGES.filter((p) => !p.hidden && (p.group ?? 'grammar') === g).sort((a, b) => rank(a) - rank(b))

/** Each block's tests finished at least once (dashboard.ts groupProgress), once the dashboard has read storage. */
const progress = ref<Record<Group, GroupProgress> | null>(null)
const RING = 2 * Math.PI * 15
const ringLabel = (g: Group) => {
  const p = progress.value?.[g]
  return p
    ? pick([`Testlerin %${p.percent}’i bitti (${p.done}/${p.total})`, `${p.percent}% of tests finished (${p.done}/${p.total})`])
    : ''
}

/**
 * The block tiles are soft cells (`.cell-tile` below): the skin wobbles on its
 * own clock, a drop leaves from one corner and flows back. A period, a head
 * start and a corner per tile, so no two move in step; a palette colour each.
 */
const MORPH = [7, 8.3, 9.1]
const DROP = [9, 11.5, 13]
const CORNER = [
  ['1', '1'],
  ['-1', '1'],
  ['1', '-1'],
]
const TONE: Record<Group, string> = {
  grammar: 'var(--color-primary)',
  jlpt: 'var(--color-warning)',
  kanji: 'var(--color-accent)',
  phrases: 'var(--color-positive)',
}
const tileStyle = (gi: number, g: Group) => ({
  '--stagger': gi,
  '--tone': TONE[g] ?? 'var(--color-primary)',
  '--md': `${MORPH[gi % MORPH.length]}s`,
  '--dd': `${DROP[gi % DROP.length]}s`,
  '--delay': `${(-2.3 * gi).toFixed(1)}s`,
  '--sx': CORNER[gi % CORNER.length]![0],
  '--sy': CORNER[gi % CORNER.length]![1],
})

const LEAD = ['Bugün ne çalışalım?', 'What shall we study today?']
</script>

<template>
  <SiteLayout :furigana-switch="false" :hide-switch="false">
    <h1 class="sr-only">{{ pick(LEAD) }}</h1>
    <!-- Goo: blurs a tile's skin and its droplet together, then cuts the blur
         back to a hard edge, so a drop pulls away like liquid and merges back. -->
    <svg class="absolute size-0" aria-hidden="true" focusable="false">
      <filter id="tile-goo" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
      </filter>
    </svg>

    <HomeDashboard class="mb-4" @summary="(x: Summary) => (progress = x.progress)">
      <template #tiles>
        <!-- One tile per block; the first spans the row. Each opens its pages in the sheet. -->
        <nav aria-label="reinihongo" class="grid grid-cols-2 gap-3">
          <button
            v-for="(g, gi) in GROUPS"
            :key="g.id"
            type="button"
            class="cell-tile rise-in focus-ring press flex min-h-0 flex-col items-start justify-between p-3 text-start"
            :class="gi === 0 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'"
            :style="tileStyle(gi, g.id)"
            :aria-haspopup="'dialog'"
            @click="toggle(g.id)"
          >
            <span class="cell-skin" aria-hidden="true"><span class="cell-body" /><span class="cell-drop" /></span>
            <span class="flex w-full items-start justify-between gap-1">
              <span class="cell-icon rounded-control grid size-10 place-items-center" aria-hidden="true"
                ><component :is="groupIcon(g.icon, false)" class="size-6" aria-hidden="true"
              /></span>
              <!-- Share of the block's tests finished at least once. -->
              <span
                v-if="progress"
                class="group-ring relative -me-1 -mt-1 grid shrink-0 place-items-center"
                role="img"
                :aria-label="ringLabel(g.id)"
              >
                <svg viewBox="0 0 36 36" class="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle class="group-ring-track" cx="18" cy="18" r="15" fill="none" stroke-width="4" />
                  <circle
                    class="group-ring-bar"
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke-width="4"
                    stroke-linecap="round"
                    :stroke-dasharray="`${(progress[g.id].percent / 100) * RING} ${RING}`"
                  />
                </svg>
                <span class="text-[11px] font-bold tabular-nums">{{ progress[g.id].percent }}%</span>
              </span>
            </span>
            <span class="w-full">
              <span
                class="flex flex-wrap items-center gap-x-1.5 leading-tight font-bold"
                :class="gi === 0 ? 'text-lg' : 'text-base'"
                >{{ text(g).title }}<span class="cell-count rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums">{{
                  inGroup(g.id).length
                }}</span></span
              >
              <span class="cell-soft mt-0.5 line-clamp-2 text-xs leading-snug">{{ text(g).description }}</span>
            </span>
          </button>
        </nav>
      </template>
    </HomeDashboard>

    <BaseSheet
      :model-value="open !== null"
      :title="open ? text(GROUPS.find((x) => x.id === open)!).title : ''"
      :close-label="pick(['Kapat', 'Close'])"
      @update:model-value="(v: boolean) => !v && toggle(open!)"
    >
      <ul v-if="open" class="grid max-h-[65vh] gap-2 overflow-y-auto overscroll-contain pb-2">
        <li v-for="p in inGroup(open)" :key="p.path">
          <RouterLink
            :to="p.path"
            class="bg-muted focus-ring rounded-control press lift group flex items-center gap-3 p-3"
          >
            <span
              :data-palette="p.palette"
              class="bg-surface text-primary font-jp rounded-control grid size-12 shrink-0 place-items-center text-2xl"
              aria-hidden="true"
              >{{ p.icon }}</span
            >
            <span class="min-w-0 flex-1">
              <span class="block font-bold">{{ text(p).title }}</span>
              <span class="text-ink-soft line-clamp-2 block text-sm">{{ text(p).description }}</span>
            </span>
            <ChevronRight class="text-ink-soft group-hover:text-primary size-5 shrink-0" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>
    </BaseSheet>
  </SiteLayout>
</template>

<style scoped>
/* A soft cell: the skin (filtered by #tile-goo) sits behind the content. */
.cell-tile {
  position: relative;
  isolation: isolate;
  color: var(--color-ink);
  border-radius: 28px;
  transition: color var(--motion-fast, 0.15s) ease;
}
.cell-skin {
  position: absolute;
  inset: 0;
  z-index: -1;
  filter: url(#tile-goo);
}
.cell-body,
.cell-drop {
  position: absolute;
  background:
    radial-gradient(120% 90% at 25% 15%, color-mix(in oklab, var(--tone) 30%, var(--color-surface)), transparent 70%),
    color-mix(in oklab, var(--tone) 15%, var(--color-surface));
  background-size: 180% 180%;
  transition: background-color var(--motion-fast, 0.15s) ease;
}
.cell-body {
  inset: 0;
  border-radius: 26px 30px 28px 24px / 24px 28px 30px 26px;
}
/* The drop waits just inside its corner; it is part of the skin until it leaves. */
.cell-drop {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  left: calc(50% + var(--sx) * (50% - 22px) - 9px);
  top: calc(50% + var(--sy) * (50% - 22px) - 9px);
  scale: 0.5;
}
.cell-icon {
  color: var(--tone);
  background: color-mix(in oklab, var(--tone) 18%, transparent);
}
.cell-count {
  background: color-mix(in oklab, var(--color-ink) 8%, transparent);
  color: var(--color-ink-soft);
}
.cell-soft {
  color: var(--color-ink-soft);
}
.cell-tile .group-ring {
  width: 2.6rem;
  height: 2.6rem;
}

/* Pointed at: the cell turns to the ink colour, dark on a light theme and
   light on a dark one, so it stands out against the page. */
.cell-tile:is(:hover, :focus-visible) {
  color: var(--color-surface);
}
.cell-tile:is(:hover, :focus-visible) :is(.cell-body, .cell-drop) {
  background: var(--color-ink);
}
.cell-tile:is(:hover, :focus-visible) :is(.cell-soft, .cell-count) {
  color: color-mix(in oklab, var(--color-surface) 80%, transparent);
}
.cell-tile:is(:hover, :focus-visible) .cell-count {
  background: color-mix(in oklab, var(--color-surface) 15%, transparent);
}
.cell-tile:is(:hover, :focus-visible) .cell-icon {
  background: color-mix(in oklab, var(--tone) 35%, transparent);
}
.cell-tile:is(:hover, :focus-visible) .group-ring-track {
  stroke: color-mix(in oklab, var(--color-surface) 25%, transparent);
}

@media (prefers-reduced-motion: no-preference) {
  .cell-body {
    animation:
      cell-morph var(--md) ease-in-out var(--delay) infinite,
      cell-flow calc(var(--md) * 2) ease-in-out var(--delay) infinite alternate;
  }
  .cell-drop {
    animation:
      cell-drop var(--dd) ease-in-out var(--delay) infinite,
      cell-flow calc(var(--md) * 2) ease-in-out var(--delay) infinite alternate;
  }
  /* Held still while pointed at or pressed, so a tap lands cleanly. */
  .cell-tile:is(:hover, :active) :is(.cell-body, .cell-drop) {
    animation-play-state: paused;
  }
}

/* Trying to stay square: the corners and sides give a little and spring back. */
@keyframes cell-morph {
  0%,
  100% {
    border-radius: 26px 30px 28px 24px / 24px 28px 30px 26px;
    scale: 1 1;
  }
  25% {
    border-radius: 34px 22px 30px 28px / 30px 26px 22px 34px;
    scale: 1.018 0.988;
  }
  50% {
    border-radius: 22px 34px 24px 32px / 28px 34px 26px 22px;
    scale: 0.99 1.016;
  }
  75% {
    border-radius: 30px 26px 34px 22px / 24px 22px 34px 30px;
    scale: 1.01 1.006;
  }
}
/* The dense liquid inside: its light drifts slowly. */
@keyframes cell-flow {
  from {
    background-position: 0% 0%;
  }
  to {
    background-position: 100% 100%;
  }
}
/* Swells at the corner, stretches out, breaks off, then flows back and merges. */
@keyframes cell-drop {
  0%,
  50% {
    translate: 0 0;
    scale: 0.5;
  }
  62% {
    translate: calc(var(--sx) * 12px) calc(var(--sy) * 12px);
    scale: 0.95;
  }
  74% {
    translate: calc(var(--sx) * 26px) calc(var(--sy) * 24px);
    scale: 0.8;
  }
  84% {
    translate: calc(var(--sx) * 22px) calc(var(--sy) * 20px);
    scale: 0.75;
  }
  94% {
    translate: calc(var(--sx) * 4px) calc(var(--sy) * 4px);
    scale: 0.7;
  }
  100% {
    translate: 0 0;
    scale: 0.5;
  }
}
@media (forced-colors: active) {
  .cell-tile {
    border: 1px solid CanvasText;
  }
  .cell-skin {
    display: none;
  }
}
</style>
