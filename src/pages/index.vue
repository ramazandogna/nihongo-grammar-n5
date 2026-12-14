<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseSheet } from 'rei-kit'

import BrandMark from '@/components/BrandMark.vue'
import HomeDashboard from '@/components/HomeDashboard.vue'
import SiteLayout from '@/components/SiteLayout.vue'
import { usePage } from '@/lib/page'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  BookOpen,
  BookOpenText,
  Brush,
  CalendarClock,
  ChevronRight,
  ClipboardCheck,
  MessagesSquare,
} from 'lucide-vue-next'

import { nextExam, trDay, type CalendarDay, type GroupProgress, type Summary } from '@/lib/dashboard'
import { calendar } from '@/pages/chukyu1/data.json'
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

/**
 * The term exams' countdown. Worked out after mount from the visitor's clock,
 * so the prerendered page (built on another day) never disagrees with it.
 */
const TERM = { title: '中級I 期末試験', sub: 'Dönem sonu sınavları', en: 'Term exams' }
const now = ref<Date | null>(null)
onMounted(() => (now.value = new Date()))
const termLine = computed<{ text: string; when: string }>(() => {
  const plain = { text: pick(['Takvim · hazırlık · testler', 'Calendar · prep · tests']), when: '' }
  if (!now.value) return plain
  const x = nextExam(calendar as CalendarDay[], now.value)
  if (x.state === 'done') return { text: pick(['Sınavlar bitti', 'Exams are over']), when: '' }
  if (x.state === 'none') return plain
  const when =
    x.days === 0
      ? pick(['bugün', 'today'])
      : x.days === 1
        ? pick(['yarın', 'tomorrow'])
        : `${x.days} ${pick(['gün', 'days'])}`
  return { text: `${pick(['Sıradaki', 'Next'])}: ${trDay(x.date)} · ${x.names.join(' + ')}`, when }
})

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
 * The group tiles drift on their own clocks (main.css `.tile-float`): a period,
 * a head start and a direction per tile, so no two move in step. The wide
 * term-exam tile above stays still as the anchor.
 */
const FLOAT = [6, 7.3, 8.6, 6.9]
const tileStyle = (gi: number) => ({
  '--stagger': gi,
  '--fd': `${FLOAT[gi % FLOAT.length]}s`,
  '--fdelay': `${(-1.7 * gi).toFixed(1)}s`,
  '--fdir': gi % 2 ? 'reverse' : 'normal',
})

const LEAD = ['Bugün ne çalışalım?', 'What shall we study today?']
const SECTIONS = ['Bölümler', 'Sections']
/** A greeting by the hour, in the menu's language. */
const hello = (() => {
  const h = new Date().getHours()
  return h < 5
    ? ['İyi geceler', 'Good night']
    : h < 12
      ? ['Günaydın', 'Good morning']
      : h < 18
        ? ['İyi günler', 'Good afternoon']
        : ['İyi akşamlar', 'Good evening']
})()
</script>

<template>
  <SiteLayout :furigana-switch="false" :hide-switch="false">
    <!-- Compact welcome: the brand mark and one question, so the first screen is the study itself. -->
    <section class="rise-in mb-5 flex items-center gap-4 pt-1">
      <BrandMark :size="64" />
      <div class="min-w-0">
        <p class="text-ink-soft text-sm" data-allow-mismatch="text">
          {{ pick(hello) }} · <span class="font-jp">こんにちは</span>
        </p>
        <h1 class="text-2xl leading-tight font-bold">{{ pick(LEAD) }}</h1>
      </div>
    </section>

    <HomeDashboard class="mb-4" @summary="(x: Summary) => (progress = x.progress)" />

    <h2 class="text-ink-soft mb-2 px-1 text-xs font-bold tracking-wider uppercase">{{ pick(SECTIONS) }}</h2>
    <!-- The school term exams: the one thing on now, as a wide tile right above the blocks. -->
    <RouterLink
      to="/chukyu1/"
      class="bg-primary text-on-primary rounded-card rise-in focus-ring press lift mb-4 grid gap-3 p-4"
    >
      <span class="flex items-center gap-3">
        <span
          class="font-jp rounded-control grid size-12 shrink-0 place-items-center bg-white/20 text-2xl"
          aria-hidden="true"
          >期</span
        >
        <span class="min-w-0 flex-1">
          <span class="font-jp block text-lg leading-tight font-bold">{{ TERM.title }}</span>
          <span class="block text-sm opacity-90">{{ lang === 'en' ? TERM.en : TERM.sub }}</span>
        </span>
        <ChevronRight class="size-5 shrink-0 opacity-80" aria-hidden="true" />
      </span>
      <span
        class="rounded-control flex items-center gap-2 bg-white/15 px-3 py-2 text-sm leading-snug"
        data-allow-mismatch="text"
      >
        <CalendarClock class="size-4 shrink-0" aria-hidden="true" />
        <span class="min-w-0 flex-1">{{ termLine.text }}</span>
        <span v-if="termLine.when" class="shrink-0 font-bold tabular-nums">{{ termLine.when }}</span>
      </span>
    </RouterLink>

    <RouterLink
      to="/is-sinavi/"
      class="surface rounded-card rise-in focus-ring press lift -mt-2 mb-4 flex items-center gap-3 px-4 py-3"
    >
      <span class="font-jp bg-primary/15 text-primary rounded-control grid size-10 shrink-0 place-items-center text-xl" aria-hidden="true">話</span>
      <span class="min-w-0 flex-1">
        <span class="block font-bold">İş Japoncası · 3 sınav</span>
        <span class="text-ink-soft block text-sm">Rol yapma · Yazılı · Keigo · Kompozisyon · Konuşma</span>
      </span>
      <ChevronRight class="text-ink-soft size-5 shrink-0" aria-hidden="true" />
    </RouterLink>

    <!-- One square tile per block, two per row; each opens its pages in the sheet. -->
    <nav aria-label="reinihongo" class="grid grid-cols-2 gap-3">
      <button
        v-for="(g, gi) in GROUPS"
        :key="g.id"
        type="button"
        class="surface rounded-card rise-in tile-float focus-ring press lift flex min-h-0 flex-col items-start justify-between overflow-hidden p-4 text-start"
        :class="GROUPS.length % 2 && gi === GROUPS.length - 1 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'"
        :style="tileStyle(gi)"
        :aria-haspopup="'dialog'"
        @click="toggle(g.id)"
      >
        <span class="flex w-full items-start justify-between gap-2">
          <span class="bg-primary/10 rounded-control grid size-12 place-items-center" aria-hidden="true"
            ><component :is="groupIcon(g.icon, false)" class="text-primary size-7" aria-hidden="true"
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
            <span class="text-xs font-bold tabular-nums">{{ progress[g.id].percent }}%</span>
          </span>
        </span>
        <span class="w-full">
          <span class="flex items-center gap-1.5 text-lg leading-tight font-bold"
            >{{ text(g).title
            }}<span class="bg-muted text-ink-soft rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums">{{
              inGroup(g.id).length
            }}</span></span
          >
          <span class="text-ink-soft mt-0.5 line-clamp-2 text-xs leading-snug">{{ text(g).description }}</span>
        </span>
      </button>
    </nav>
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
