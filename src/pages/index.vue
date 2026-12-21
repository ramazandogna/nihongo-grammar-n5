<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { BaseSheet } from 'rei-kit'

import HomeDashboard from '@/components/HomeDashboard.vue'
import MentorNote from '@/components/MentorNote.vue'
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
const summary = ref<Summary | null>(null)
const RING = 2 * Math.PI * 15
const ringLabel = (g: Group) => {
  const p = progress.value?.[g]
  return p
    ? pick([`Testlerin %${p.percent}’i bitti (${p.done}/${p.total})`, `${p.percent}% of tests finished (${p.done}/${p.total})`])
    : ''
}
const dropLabel = (g: Group) => {
  const n = inGroup(g).length
  return pick([`${n} bölüm`, `${n} ${n === 1 ? 'section' : 'sections'}`])
}

/**
 * The block tiles are liquid cells (LiquidCell.vue), each in a palette colour,
 * filled to the share of its tests finished. A tap plays the cell first (it
 * turns, splashes and sloshes) and opens the block a moment later, so a phone,
 * which has no hover, still sees it. Less motion: it opens at once.
 */
/** The three block tiles share the theme's own blue; the sheet each opens wears its block's tone. */
const TONE: Record<Group, string> = {
  grammar: 'var(--color-primary)',
  jlpt: 'var(--color-primary)',
  kanji: 'var(--color-primary)',
  phrases: 'var(--color-primary)',
}
const SHEET_TONE: Record<Group, string> = {
  grammar: 'var(--color-primary)',
  jlpt: 'var(--color-warning)',
  kanji: 'var(--tone-kanji)',
  phrases: 'var(--color-positive)',
}
/**
 * Each ring's spark keeps its own time: slow (18 s a turn), a little faster
 * the more of the block is finished (8 s at 100%), and started at its own
 * point of the turn, so the rings never move together.
 */
const tileStyle = (gi: number, g: Group) => ({
  '--stagger': gi,
  '--tone': TONE[g],
  '--orbit': `${18 - (progress.value?.[g].percent ?? 0) / 10}s`,
  '--orbit-at': `${-(gi * 4.3 + 1.1)}s`,
})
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
  }, 520)
}
onBeforeUnmount(() => clearTimeout(openTimer))

/**
 * The sheet takes the block's colour (Kanji a soft pink, Work · Expressions a
 * soft green): BaseSheet teleports into #sheet-root, so the tone is set there
 * while the block is open (main.css `#sheet-root.is-toned`).
 */
watch(open, (g) => {
  const root = typeof document === 'undefined' ? null : document.getElementById('sheet-root')
  if (!root) return
  if (g) {
    root.style.setProperty('--sheet-tone', SHEET_TONE[g])
    root.classList.add('is-toned')
  } else {
    // Keep the tone while the sheet slides away.
    window.setTimeout(() => !open.value && root.classList.remove('is-toned'), 700)
  }
})
onBeforeUnmount(() => document.getElementById('sheet-root')?.classList.remove('is-toned'))

/** A page's tag on its sheet tile: two or three words, the title says the rest. */
const TAG: Record<string, readonly [string, string]> = {
  '/blue-book/': ['Okuldaki kitap', 'The school book'],
  '/n3-final/': ['Son tekrar', 'Final review'],
  '/n3-acil/': ['Sınav öncesi', 'Night before'],
  '/n3-kelime/': ['Kelime kartları', 'Word cards'],
  '/kanji-n3-book/': ['Metin ve ses', 'Texts and audio'],
  '/n4/': ['Ders ders', 'Lesson by lesson'],
  '/n5/': ['Temeller', 'The basics'],
  '/radikaller/': ['Kanjinin parçaları', 'Kanji parts'],
  '/kanji-book-2/': ['Ders kitabı', 'Textbook'],
  '/matsuya/': ['Dükkân dili', 'Shop talk'],
  '/business-nihongo/': ['İş yeri dili', 'Office talk'],
}
const tag = (p: SitePage) => (TAG[p.path] ? pick(TAG[p.path]!) : '')
/** A tile in the sheet: its liquid splashes, then the page opens. */
const router = useRouter()
const going = ref('')
const itemCells: Record<string, InstanceType<typeof LiquidCell> | null> = {}
function go(p: SitePage, e: MouseEvent) {
  if (going.value) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void router.push(p.path)
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  itemCells[p.path]?.splash(e.detail ? { x: e.clientX - r.left, y: e.clientY - r.top } : undefined)
  going.value = p.path
  window.setTimeout(() => router.push(p.path), 520)
}

const LEAD = ['Bugün ne çalışalım?', 'What shall we study today?']
const HEAD = ['Çalışılacak yerler', 'Places to study']
</script>

<template>
  <SiteLayout :furigana-switch="false" :hide-switch="false">
    <MentorNote :sum="summary" :tr="lang !== 'en'" />
    <!-- What the tiles below are: the places to study, like a contents page. -->
    <header class="home-head mb-3 flex items-end justify-between gap-3">
      <div class="min-w-0">
        <p class="text-ink-soft text-xs font-bold tracking-[0.14em] uppercase">{{ pick(LEAD) }}</p>
        <h1 class="text-2xl leading-tight font-extrabold">{{ pick(HEAD) }}</h1>
      </div>
      <span class="home-head-jp text-ink-soft shrink-0 font-bold" lang="ja" aria-hidden="true">勉強</span>
    </header>
    <HomeDashboard class="mb-4" @summary="(x: Summary) => ((progress = x.progress), (summary = x))">
      <template #tiles>
        <!-- One tile per block; the first spans the row. Each opens its pages in the sheet. -->
        <nav aria-label="reinihongo" class="grid grid-cols-2 gap-3">
          <div
            v-for="(g, gi) in GROUPS"
            :key="g.id"
            class="cell-wrap rise-in relative"
            :class="[gi === 0 ? 'col-span-2' : '', { 'is-active': opening === g.id }]"
            :style="tileStyle(gi, g.id)"
          >
          <button
            type="button"
            class="lc-host cell-notched focus-ring rounded-card flex w-full min-h-0 flex-col items-start justify-between p-2.5 text-start"
            :class="[gi === 0 ? 'aspect-[2/1]' : 'aspect-square', { 'is-active': opening === g.id }]"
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
              <span class="cell-icon rounded-control grid size-8 place-items-center" aria-hidden="true"
                ><component :is="groupIcon(g.icon, opening === g.id)" class="size-5" aria-hidden="true"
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
            <span class="block w-full leading-tight font-extrabold" :class="gi === 0 ? 'pe-5 text-lg' : 'pe-3 text-[13px]'">{{
              gi === 0 ? text(g).title.replace(' · ', '\u00a0·\u00a0') : text(g).title
            }}</span>
          </button>
          <!-- How many pages the block holds: a round drop broken off the tile's corner, with a gap between. -->
          <span class="cell-drop" :style="{ '--d': `${0.9 + gi * 0.35}s` }" :aria-label="dropLabel(g.id)" role="img"
            ><span class="cell-drop-num" aria-hidden="true">{{ inGroup(g.id).length }}</span></span
          >
          </div>
        </nav>
      </template>
    </HomeDashboard>

    <BaseSheet
      :model-value="open !== null"
      :title="open ? text(GROUPS.find((x) => x.id === open)!).title : ''"
      :close-label="pick(['Kapat', 'Close'])"
      @update:model-value="(v: boolean) => !v && toggle(open!)"
    >
      <!-- The block's pages: liquid tiles two by two, each rising in after the sheet has arrived. -->
      <ul v-if="open" class="sheet-grid grid grid-cols-2 gap-3 pt-1 pb-2">
        <li v-for="(p, pi) in inGroup(open)" :key="p.path" class="sheet-item" :style="{ '--i': pi }">
          <RouterLink
            :to="p.path"
            class="lc-host sheet-tile focus-ring rounded-card flex h-full min-h-36 flex-col justify-between gap-3 p-3"
            :class="{ 'is-active': going === p.path }"
            :style="{ '--tone': SHEET_TONE[open] }"
            @click.prevent="(e: MouseEvent) => go(p, e)"
          >
            <LiquidCell
              :ref="(c) => (itemCells[p.path] = c as InstanceType<typeof LiquidCell> | null)"
              :level="0.28 + ((pi * 37) % 23) / 100"
              :seed="pi * 2.3 + 1.1"
              :drops="1"
              :energy="0.75"
              :active="going === p.path"
            />
            <span class="flex items-start justify-between gap-2">
              <span class="sheet-kanji font-jp rounded-control grid size-12 place-items-center text-2xl" aria-hidden="true">{{
                p.icon
              }}</span>
              <ChevronRight class="sheet-go size-5 shrink-0" aria-hidden="true" />
            </span>
            <span class="grid gap-0.5">
              <span class="text-[15px] leading-tight font-extrabold">{{ text(p).title }}</span>
              <span class="sheet-tag text-xs font-semibold">{{ tag(p) }}</span>
            </span>
          </RouterLink>
        </li>
      </ul>
    </BaseSheet>
  </SiteLayout>
</template>

<style scoped>
.home-head h1 {
  letter-spacing: -0.01em;
}
.home-head-jp {
  font-size: 1.5rem;
  line-height: 1;
  opacity: 0.35;
  writing-mode: vertical-rl;
}
.sheet-kanji {
  color: color-mix(in oklab, var(--tone) 70%, var(--color-ink));
  background: color-mix(in oklab, var(--tone) 16%, var(--color-surface));
}
.sheet-tag {
  color: var(--lc-soft);
}
.sheet-go {
  color: color-mix(in oklab, var(--tone) 60%, var(--color-ink-soft));
  transition: translate 0.35s var(--ease-out-soft);
}
.sheet-tile:active .sheet-go,
.sheet-tile.is-active .sheet-go {
  translate: 3px 0;
}
@media (hover: hover) {
  .sheet-tile:hover .sheet-go {
    translate: 3px 0;
  }
}
/* After the sheet has risen (main.css: ~0.85 s), the tiles well up one by one
   like drops: small and blurred, then swelling past full size and settling. */
@media (prefers-reduced-motion: no-preference) {
  .sheet-item {
    animation: sheet-item-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
    animation-delay: calc(0.4s + var(--i) * 70ms);
  }
}
@keyframes sheet-item-in {
  from {
    opacity: 0;
    scale: 0.85;
    translate: 0 14px;
    filter: blur(4px);
  }
}
.cell-icon {
  color: color-mix(in oklab, var(--tone) 82%, var(--color-ink));
  background: color-mix(in oklab, var(--tone) 24%, transparent);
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
/* The count drop: a round drop broken off the tile's bottom-right corner.
   The tile keeps the bite it left (a mask), the drop sits in it with a thin
   ring of air between. On arrival it pulls away from the corner; then it only
   breathes, and hops when its tile is pressed. */
.cell-wrap {
  --dr: 0.8rem; /* the drop's radius */
  --gap: 3px; /* air between the drop and the bite */
  --at: 5px; /* the drop's centre, in from the tile's corner */
}
.cell-notched {
  --bite: radial-gradient(
    circle at calc(100% - var(--at)) calc(100% - var(--at)),
    #0000 calc(var(--dr) + var(--gap)),
    #000 calc(var(--dr) + var(--gap) + 0.5px)
  );
  -webkit-mask: var(--bite);
  mask: var(--bite);
}
/* The mask would cut the focus outline away: the ring goes on the wrapper. */
.cell-notched:focus-visible {
  outline: none;
}
.cell-wrap:has(> .cell-notched:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--radius-card);
}
.cell-drop {
  position: absolute;
  inset-inline-end: calc(var(--at) - var(--dr));
  bottom: calc(var(--at) - var(--dr));
  display: grid;
  place-items: center;
  width: calc(var(--dr) * 2);
  height: calc(var(--dr) * 2);
  border-radius: 50%;
  background: radial-gradient(
    circle at 36% 32%,
    color-mix(in oklab, var(--tone) 70%, white) 0%,
    var(--tone) 58%,
    color-mix(in oklab, var(--tone) 80%, black) 100%
  );
  box-shadow:
    0 4px 10px -3px color-mix(in oklab, var(--tone) 65%, transparent),
    inset 0 -2px 3px color-mix(in oklab, black 18%, transparent);
  color: var(--color-on-primary);
  pointer-events: none;
}
.cell-drop::after {
  /* The little highlight that makes it read as water. */
  content: '';
  position: absolute;
  top: 18%;
  inset-inline-start: 22%;
  width: 0.24rem;
  height: 0.38rem;
  border-radius: 50%;
  background: color-mix(in oklab, white 72%, transparent);
  rotate: 35deg;
}
.cell-drop-num {
  font-size: 0.72rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
@media (prefers-reduced-motion: no-preference) {
  .cell-drop {
    animation:
      drop-off 1s cubic-bezier(0.22, 1, 0.36, 1) var(--d) backwards,
      drop-breathe 5s ease-in-out calc(var(--d) + 1s) infinite;
  }
  .cell-wrap.is-active .cell-drop {
    animation: drop-hop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}
/* Still part of the corner, stretched toward it, then free with a wobble. */
@keyframes drop-off {
  0% {
    opacity: 0;
    translate: -7px -7px;
    scale: 0.4;
  }
  40% {
    opacity: 1;
    translate: -3px -3px;
    scale: 1.15 0.85;
  }
  70% {
    translate: 1px 1px;
    scale: 0.92 1.08;
  }
  85% {
    translate: 0 0;
    scale: 1.03 0.97;
  }
}
@keyframes drop-breathe {
  0%,
  100% {
    scale: 1;
  }
  50% {
    scale: 1.06 0.95;
  }
}
@keyframes drop-hop {
  40% {
    translate: 2px 3px;
    scale: 1.12 0.9;
  }
}
@media (forced-colors: active) {
  .cell-drop {
    border: 1px solid CanvasText;
  }
}
.cell-tile-ring {
  width: 2.6rem;
  height: 2.6rem;
}
.cell-ring {
  width: 2.3rem;
  height: 2.3rem;
}
.ring-track {
  stroke: color-mix(in oklab, var(--tone) 22%, transparent);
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
    animation: ring-orbit var(--orbit, 16s) linear var(--orbit-at, 0s) infinite;
  }
  .lc-host.is-active .ring-orbit {
    animation-duration: calc(var(--orbit, 16s) / 3);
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
