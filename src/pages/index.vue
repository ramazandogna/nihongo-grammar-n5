<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseSheet } from 'rei-kit'

import HomeDashboard from '@/components/HomeDashboard.vue'
import LiquidCell from '@/components/LiquidCell.vue'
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
 * The block tiles are liquid cells (LiquidCell.vue), each in a palette colour,
 * filled to the share of its tests finished. A tap plays the cell first (it
 * turns, splashes and sloshes) and opens the block a moment later, so a phone,
 * which has no hover, still sees it. Less motion: it opens at once.
 */
const TONE: Record<Group, string> = {
  grammar: 'var(--color-primary)',
  jlpt: 'var(--color-warning)',
  kanji: 'var(--color-accent)',
  phrases: 'var(--color-positive)',
}
const tileStyle = (gi: number, g: Group) => ({ '--stagger': gi, '--tone': TONE[g] })
const cells = ref<(InstanceType<typeof LiquidCell> | null)[]>([])
const opening = ref<Group | null>(null)
let openTimer = 0
function tap(g: Group, gi: number, e: MouseEvent) {
  if (opening.value) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return toggle(g)
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  // A keyboard click has no position: splash from the middle.
  cells.value[gi]?.splash(e.detail ? { x: e.clientX - r.left, y: e.clientY - r.top } : undefined)
  opening.value = g
  openTimer = window.setTimeout(() => {
    opening.value = null
    toggle(g)
  }, 1600)
}
onBeforeUnmount(() => clearTimeout(openTimer))

const LEAD = ['Bugün ne çalışalım?', 'What shall we study today?']
</script>

<template>
  <SiteLayout :furigana-switch="false" :hide-switch="false">
    <h1 class="sr-only">{{ pick(LEAD) }}</h1>
    <HomeDashboard class="mb-4" @summary="(x: Summary) => (progress = x.progress)">
      <template #tiles>
        <!-- One tile per block; the first spans the row. Each opens its pages in the sheet. -->
        <nav aria-label="reinihongo" class="grid grid-cols-2 gap-3">
          <button
            v-for="(g, gi) in GROUPS"
            :key="g.id"
            type="button"
            class="lc-host rise-in focus-ring rounded-card flex min-h-0 flex-col items-start justify-between p-3 text-start"
            :class="[gi === 0 ? 'col-span-2 aspect-[2/1]' : 'aspect-square', { 'is-active': opening === g.id }]"
            :style="tileStyle(gi, g.id)"
            :aria-haspopup="'dialog'"
            @click="(e: MouseEvent) => tap(g.id, gi, e)"
          >
            <LiquidCell
              :ref="(c) => (cells[gi] = c as InstanceType<typeof LiquidCell> | null)"
              :level="Math.max(0.16 + gi * 0.07, (progress?.[g.id].percent ?? 0) / 100)"
              :seed="gi * 1.7 + 0.4"
              :drops="gi === 0 ? 3 : 2"
              :energy="gi === 0 ? 1.15 : 0.9"
              :active="opening === g.id"
            />
            <span class="flex w-full items-start justify-between gap-1">
              <span class="cell-icon rounded-control grid size-10 place-items-center" aria-hidden="true"
                ><component :is="groupIcon(g.icon, opening === g.id)" class="size-6" aria-hidden="true"
              /></span>
              <!-- Share of the block's tests finished at least once. -->
              <span
                v-if="progress"
                class="group-ring cell-ring relative -me-1 -mt-1 grid shrink-0 place-items-center"
                role="img"
                :aria-label="ringLabel(g.id)"
              >
                <svg viewBox="0 0 36 36" class="absolute inset-0 -rotate-90 overflow-visible" aria-hidden="true">
                  <circle class="ring-track" cx="18" cy="18" r="15" fill="none" stroke-width="3.5" />
                  <circle
                    class="ring-bar"
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    :style="{ '--dash': `${(progress[g.id].percent / 100) * RING}px` }"
                    :stroke-dasharray="`${(progress[g.id].percent / 100) * RING} ${RING}`"
                  />
                  <g class="ring-orbit"><circle class="ring-spark" cx="33" cy="18" r="2.2" /></g>
                </svg>
                <span class="text-[11px] font-bold tabular-nums">{{ progress[g.id].percent }}%</span>
              </span>
            </span>
            <span class="w-full">
              <span
                class="flex flex-wrap items-center gap-x-1.5 leading-tight font-bold"
                :class="gi === 0 ? 'text-lg' : 'text-base'"
                >{{ text(g).title }}<span class="cell-count rounded-control px-1.5 py-0.5 text-xs font-bold tabular-nums">{{
                  inGroup(g.id).length
                }}</span></span
              >
              <span class="lc-soft mt-0.5 line-clamp-2 text-xs leading-snug">{{ text(g).description }}</span>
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
.cell-icon {
  color: var(--tone);
  background: color-mix(in oklab, var(--tone) 20%, transparent);
  transition:
    color 0.7s var(--ease-out-soft),
    background-color 0.7s var(--ease-out-soft),
    rotate 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.lc-host.is-active .cell-icon {
  rotate: -8deg;
  background: color-mix(in oklab, var(--tone) 40%, transparent);
}
@media (hover: hover) {
  .lc-host:hover .cell-icon {
    rotate: -8deg;
    background: color-mix(in oklab, var(--tone) 40%, transparent);
  }
}
.cell-count {
  background: color-mix(in oklab, var(--lc-text) 10%, transparent);
  color: var(--lc-soft);
}
.cell-tile-ring,
.cell-ring {
  width: 2.6rem;
  height: 2.6rem;
}
.ring-track {
  stroke: color-mix(in oklab, var(--lc-text) 14%, transparent);
}
.ring-bar {
  stroke: var(--tone);
  filter: drop-shadow(0 0 3px var(--tone));
}
.ring-spark {
  fill: var(--tone);
  filter: drop-shadow(0 0 3px var(--tone));
}
.ring-orbit {
  transform-origin: 18px 18px;
}
@media (prefers-reduced-motion: no-preference) {
  /* The ring draws itself in, and a spark runs round the track. */
  .ring-bar {
    animation: ring-draw 2.8s var(--ease-out-soft) both;
  }
  .ring-orbit {
    animation: ring-orbit 11s linear infinite;
  }
  .lc-host.is-active .ring-orbit {
    animation-duration: 4s;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ring-orbit {
    display: none;
  }
}
@keyframes ring-draw {
  from {
    stroke-dasharray: 0 95;
  }
}
@keyframes ring-orbit {
  to {
    rotate: 360deg;
  }
}
</style>
