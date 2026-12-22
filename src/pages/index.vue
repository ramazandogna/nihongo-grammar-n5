<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { BaseSheet } from 'rei-kit'

import HomeDashboard from '@/components/HomeDashboard.vue'
import HomeHeading from '@/components/HomeHeading.vue'
import MentorNote from '@/components/MentorNote.vue'
import DotField from '@/components/DotField.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import { usePage } from '@/lib/page'
import { navDir } from '@/lib/nav-direction'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { type GroupProgress, type Summary } from '@/lib/dashboard'
import { GROUPS, PAGES, type Group, type MenuGroup, type SitePage } from '@/site'
import AppIcon from '@/components/AppIcon.vue'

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
  ({ grammar: isOpen ? 'book-open-text' : 'book', jlpt: 'clipboard-check', kanji: 'brush', phrases: 'dialogue' })[name]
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

/*
 * Gramer is sorted by level: N3 first (a step further in: its pages open in
 * the sheet itself), then N4 and N5, each a page of its own. `level` is the
 * step the sheet stands on; it goes back to the top whenever the sheet opens
 * or closes.
 */
/** The tiles in reading order: the smaller blocks first, Gramer (GROUPS[0], the wide one) under them. */
const tileOrder = [...GROUPS.slice(1), GROUPS[0]!].map((g) => [g, GROUPS.indexOf(g)] as const)
const BASE_LEVEL = ['/n4/', '/n5/']
const level = ref<'n3' | null>(null)
watch(open, () => (level.value = null))

/*
 * Coming back from a page opened in a sheet (back button, swipe, the
 * browser's back) reopens the same sheet on the same step, so the reader is
 * where they left. A fresh visit, or the sheet closed by hand, starts clean.
 */
const SHEET_KEY = 'nihongo-home:sheet'
function rememberSheet() {
  try {
    sessionStorage.setItem(SHEET_KEY, JSON.stringify({ open: open.value, level: level.value }))
  } catch {}
}
onMounted(() => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SHEET_KEY) ?? 'null') as { open: Group; level: 'n3' | null } | null
    sessionStorage.removeItem(SHEET_KEY)
    if (!saved || navDir.value !== 'back' || !GROUPS.some((g) => g.id === saved.open)) return
    open.value = saved.open
    // After the watch above has reset the step for the newly opened sheet.
    nextTick(() => (level.value = saved.level))
  } catch {}
})
const n3Pages = computed(() => inGroup('grammar').filter((p) => !BASE_LEVEL.includes(p.path)))
const sheetPages = computed(() => {
  if (!open.value) return []
  if (open.value !== 'grammar') return inGroup(open.value)
  if (level.value === 'n3') return n3Pages.value
  return inGroup('grammar').filter((p) => BASE_LEVEL.includes(p.path))
})
/** The N3 step: shown first in Gramer while the sheet is at its top. */
const showN3 = computed(() => open.value === 'grammar' && level.value === null)
const N3_TEXT = {
  title: ['N3 Çalışma Notları', 'N3 Study Notes'],
  tag: ['bölüm · kitap, son tekrar, kelime, okuma', 'sections · book, review, words, reading'],
} as const
/** Gramer's two base levels read as study notes on their tiles, like N3. */
const SHEET_TITLE: Record<string, readonly [string, string]> = {
  '/n5/': ['N5 Çalışma Notları', 'N5 Study Notes'],
  '/n4/': ['N4 Çalışma Notları', 'N4 Study Notes'],
}
const sheetName = (p: SitePage) => (SHEET_TITLE[p.path] ? pick(SHEET_TITLE[p.path]!) : text(p).title)
const sheetTitle = computed(() => {
  if (!open.value) return ''
  const t = text(GROUPS.find((x) => x.id === open.value)!).title
  return level.value === 'n3' ? `${t} · N3` : t
})

/** Each block's tests finished at least once (dashboard.ts groupProgress), once the dashboard has read storage. */
const progress = ref<Record<Group, GroupProgress> | null>(null)
const summary = ref<Summary | null>(null)
const dropLabel = (g: Group) => {
  const n = inGroup(g).length
  return pick([`${n} bölüm`, `${n} ${n === 1 ? 'section' : 'sections'}`])
}

/**
 * The block tiles are dot fields (DotField.vue), each in a palette colour,
 * inked to the share of its tests finished. A tap plays the tile first (a
 * shock wave runs through its dots) and opens the block a moment later, so a phone,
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
/** Each tile's colour. */
const tileStyle = (gi: number, g: Group) => ({
  '--stagger': gi,
  '--tone': TONE[g],
})
const cells = ref<(InstanceType<typeof DotField> | null)[]>([])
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
/** A tile in the sheet: a wave runs through its dots, then the page opens. */
const router = useRouter()
const going = ref('')
const itemCells: Record<string, InstanceType<typeof DotField> | null> = {}
function go(p: SitePage, e: MouseEvent) {
  if (going.value) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rememberSheet()
    return void router.push(p.path)
  }
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  itemCells[p.path]?.splash(e.detail ? { x: e.clientX - r.left, y: e.clientY - r.top } : undefined)
  going.value = p.path
  rememberSheet()
  window.setTimeout(() => router.push(p.path), 520)
}

const LEAD = ['Bugün ne çalışalım?', 'What shall we study today?']
const HEAD = ['Çalışılacak yerler', 'Places to study']
</script>

<template>
  <SiteLayout :furigana-switch="false" :hide-switch="false">
    <MentorNote :sum="summary" :tr="lang !== 'en'" />
    <!-- What the tiles below are: the places to study, like a contents page. -->
    <HomeHeading :lead="pick(LEAD)" :title="pick(HEAD)" kanji="勉強" />
    <HomeDashboard class="mb-4" @summary="(x: Summary) => ((progress = x.progress), (summary = x))">
      <template #tiles>
        <!-- One tile per block: the smaller ones side by side on top, the first (Gramer) under them across the row. Each opens its pages in the sheet. -->
        <nav data-drop data-tour="today" aria-label="reinihongo" class="grid grid-cols-2 gap-3">
          <div
            v-for="[g, gi] in tileOrder"
            :key="g.id"
            class="cell-wrap relative"
            :class="[gi === 0 ? 'col-span-2' : '', { 'is-active': opening === g.id }]"
            :style="tileStyle(gi, g.id)"
          >
          <button
            type="button"
            class="df-host tap cell-bitten rounded-card flex w-full min-h-0 flex-col items-start justify-start gap-2.5 p-3 text-start"
            :class="[gi === 0 ? 'aspect-[5/2]' : 'aspect-[5/4]', { 'is-active': opening === g.id }]"
            :aria-haspopup="'dialog'"
            @click="(e: MouseEvent) => tap(g.id, gi, e)"
          >
            <DotField
              :ref="(c) => (cells[gi] = c as InstanceType<typeof DotField> | null)"
              :level="Math.max(0.16 + gi * 0.07, (progress?.[g.id].percent ?? 0) / 100)"
              :seed="gi * 1.7 + 0.4"
              :active="opening === g.id"
            />
            <span class="icon-plate tap-ico ico-float size-10" :style="{ '--float-at': `${-gi * 1.7}s` }" aria-hidden="true"
              ><AppIcon :name="groupIcon(g.icon, opening === g.id)" class="size-6" aria-hidden="true"
            /></span>
            <!-- The title right under the icon, on the dry part of the tile; the ink and the count square keep the bottom. -->
            <span class="df-chip block w-fit max-w-full leading-tight font-extrabold" :class="gi === 0 ? 'text-xl' : 'text-lg'">{{
              gi === 0 ? text(g).title.replace(' · ', '\u00a0·\u00a0') : text(g).title
            }}</span>
          </button>
          <!-- How many pages the block holds: a little square of the tile's tone, broken off the
               tile's corner, a ring of the page's ground between them. -->
          <span
            class="cell-drop df-host"
            :class="{ 'is-active': opening === g.id }"
            :style="{ '--d': `${0.9 + gi * 0.35}s` }"
            :aria-label="dropLabel(g.id)"
            role="img"
          >
            <span class="cell-drop-num" aria-hidden="true">{{ inGroup(g.id).length }}</span>
          </span>
          </div>
        </nav>
      </template>
    </HomeDashboard>

    <BaseSheet
      :model-value="open !== null"
      :title="sheetTitle"
      :close-label="pick(['Kapat', 'Close'])"
      @update:model-value="(v: boolean) => !v && toggle(open!)"
    >
      <!-- The block's pages: dot tiles two by two, each rising in after the sheet has arrived. -->
      <!-- One step in (N3): the way back to the top of the block. -->
      <button
        v-if="open && level"
        type="button"
        class="sheet-back focus-ring rounded-control mb-2 inline-flex min-h-11 items-center gap-1 px-2 text-sm font-bold"
        @click="level = null"
      >
        <AppIcon name="chevron-left" class="size-5" aria-hidden="true" />{{ text(GROUPS.find((x) => x.id === open)!).title }}
      </button>
      <ul v-if="open" :key="level ?? 'top'" class="sheet-grid grid grid-cols-2 gap-3 pt-1 pb-2">
        <!-- N3: a step further in, not a page. -->
        <!-- Like a home tile: the title alone, the sections it holds in a square bitten off its corner. -->
        <li v-if="showN3" class="sheet-item col-span-2" style="--i: 0">
          <div class="cell-wrap relative" :style="{ '--tone': SHEET_TONE[open] }">
            <button
              type="button"
              class="df-host sheet-tile cell-bitten focus-ring rounded-card flex w-full min-h-32 items-center gap-4 p-4 text-start"
              @click="level = 'n3'"
            >
              <DotField :level="0.45" :seed="0.7" />
              <span class="sheet-kanji font-jp rounded-control grid size-14 shrink-0 place-items-center text-3xl" aria-hidden="true">三</span>
              <span class="grid min-w-0 gap-1">
                <span class="df-chip w-fit text-xl leading-tight font-extrabold">{{ pick(N3_TEXT.title) }}</span>
                <span class="sheet-more"
                  ><span><span class="df-chip sheet-tag inline-block text-xs font-semibold">{{ n3Pages.length }} {{ pick(N3_TEXT.tag) }}</span></span></span
                >
              </span>
              <AppIcon name="chevron-right" class="df-chip sheet-go ms-auto box-content size-6 shrink-0" aria-hidden="true" />
            </button>
            <span class="cell-drop df-host" style="--d: 0.9s" role="img" :aria-label="pick([`${n3Pages.length} bölüm`, `${n3Pages.length} sections`])">
              <span class="cell-drop-num" aria-hidden="true">{{ n3Pages.length }}</span>
            </span>
          </div>
        </li>
        <li
          v-for="(p, pi) in sheetPages"
          :key="p.path"
          class="sheet-item"
          :class="{ 'col-span-2': pi === sheetPages.length - 1 && sheetPages.length % 2 === 1 }"
          :style="{ '--i': pi + (showN3 ? 1 : 0) }"
        >
          <RouterLink
            :to="p.path"
            class="df-host sheet-tile focus-ring rounded-card flex h-full min-h-36 flex-col justify-between gap-3 p-3"
            :class="{ 'is-active': going === p.path }"
            :style="{ '--tone': SHEET_TONE[open] }"
            @click.prevent="(e: MouseEvent) => go(p, e)"
          >
            <DotField
              :ref="(c) => (itemCells[p.path] = c as InstanceType<typeof DotField> | null)"
              :level="0.28 + ((pi * 37) % 23) / 100"
              :seed="pi * 2.3 + 1.1"
              :active="going === p.path"
            />
            <span class="flex items-start justify-between gap-2">
              <span class="sheet-kanji font-jp rounded-control grid size-12 place-items-center text-2xl" aria-hidden="true">{{
                p.icon
              }}</span>
              <AppIcon name="chevron-right" class="df-chip sheet-go box-content size-5 shrink-0" aria-hidden="true" />
            </span>
            <!-- The title alone; its short tag opens under it, on its own patch, while pointed at or pressed. -->
            <span class="grid gap-1 self-start">
              <span class="df-chip w-fit text-[15px] leading-tight font-extrabold">{{ sheetName(p) }}</span>
              <span v-if="tag(p)" class="sheet-more"
                ><span><span class="df-chip sheet-tag inline-block text-xs font-semibold">{{ tag(p) }}</span></span></span
              >
            </span>
          </RouterLink>
        </li>
      </ul>
    </BaseSheet>
  </SiteLayout>
</template>

<style scoped>
.sheet-kanji {
  color: color-mix(in oklab, var(--tone) 70%, var(--color-ink));
  background: color-mix(in oklab, var(--tone) 16%, transparent);
}
/* A tile's tag: folded away until the tile is pointed at or pressed, then it
   opens under the title (the title rises with it). A screen reader reads it
   all along. Not on focus: the sheet focuses its first tile when it opens. */
.sheet-more {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.4s var(--ease-out-soft, ease),
    opacity 0.3s ease;
}
.sheet-more > span {
  min-height: 0;
  overflow: hidden;
  padding: 0.2rem 0.45rem;
  margin: -0.2rem -0.45rem;
}
.df-host:is(.is-pressed, .is-active) .sheet-more {
  grid-template-rows: 1fr;
  opacity: 1;
}
@media (hover: hover) {
  .df-host:hover .sheet-more {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}
.sheet-back {
  color: var(--color-primary);
}
.sheet-tag {
  color: var(--df-soft);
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
   like drops: small, then swelling past full size and settling. */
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
  }
}
/* The count drop: a small square of the tile's tone, broken off its
   bottom-right corner. The tile keeps the bite it left (a rounded-square
   hole in its mask) and the drop sits in that hole with a thin gap all round.
   It bobs gently; when the tile is pointed at or pressed it deepens to a
   firmer step of the same tone. */
.cell-bitten {
  --bite: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='46'%3E%3Crect width='46' height='46' rx='15'/%3E%3C/svg%3E");
  -webkit-mask:
    linear-gradient(#000 0 0),
    var(--bite) no-repeat right -9px bottom -9px / 46px 46px;
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#000 0 0),
    var(--bite) no-repeat right -9px bottom -9px / 46px 46px;
  mask-composite: exclude;
}
/* The mask would cut the focus outline away: the ring goes on the wrapper. */
.cell-bitten:focus-visible {
  outline: none;
}
.cell-wrap:has(> .cell-bitten:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--radius-card);
}
.cell-drop {
  position: absolute;
  inset-inline-end: -3px;
  bottom: -3px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  overflow: hidden;
  pointer-events: none;
  background: color-mix(in oklab, var(--tone) 24%, var(--color-surface));
  transition:
    background-color 0.6s var(--ease-out-soft, ease),
    scale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cell-wrap.is-active .cell-drop,
.cell-wrap:has(> .cell-bitten:active) .cell-drop {
  background-color: color-mix(in oklab, var(--tone) 46%, var(--color-surface));
  scale: 1.08;
}
@media (hover: hover) {
  .cell-wrap:hover .cell-drop {
    background-color: color-mix(in oklab, var(--tone) 46%, var(--color-surface));
    scale: 1.08;
  }
}
.cell-drop-num {
  position: relative;
  z-index: 1;
  font-size: 0.85rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
@media (prefers-reduced-motion: no-preference) {
  .cell-drop {
    animation:
      drop-off 1s cubic-bezier(0.22, 1, 0.36, 1) var(--d) backwards,
      drop-bob 4.5s ease-in-out calc(var(--d) + 1s) infinite;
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
@keyframes drop-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -2px;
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
</style>
