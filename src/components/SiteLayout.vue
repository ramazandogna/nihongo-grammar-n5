<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { BaseButton, PageContainer, useTheme } from 'rei-kit'

import { LANG_LABEL } from '@/lib/i18n'
import { usePageContext } from '@/lib/page'
import { furigana, hideAnswers, lang } from '@/lib/prefs'
import { daysSinceExport, needsBackup } from '@/lib/backup'
import { storageError } from '@/lib/quiz-store'
import { bootSync, syncCode } from '@/lib/sync'
import { markBack } from '@/lib/nav-direction'
import { useDropIn } from '@/lib/drop-in'
import BackButton, { SECTION_BACK } from './BackButton.vue'
import BackToTop from './BackToTop.vue'
import BackupSheet from './BackupSheet.vue'
import BrandLogo from './BrandLogo.vue'
import SiteFooter from './SiteFooter.vue'
import ThemePicker from './ThemePicker.vue'
import AppIcon from '@/components/AppIcon.vue'
import AppTour from './AppTour.vue'

/**
 * The frame every page shares: one column width, one header, one set of
 * switches, one footer. A page only brings its content.
 *
 * `furiganaSwitch` / `hideSwitch` are off for pages with nothing to govern —
 * a switch that does nothing reads as broken.
 */
const { furiganaSwitch = true, hideSwitch = true } = defineProps<{
  furiganaSwitch?: boolean
  hideSwitch?: boolean
}>()

const { page, t } = usePageContext()
const route = useRoute()
const router = useRouter()
/**
 * Inside a page (a level kept in the URL query: a paper, an exam, a lesson…)
 * the header's back arrow steps up one level, like the phone's back button;
 * on a page's top level it goes home. The title takes you to the page's top.
 */
const inner = computed(() => Object.keys(route.query).length > 0)
function goUp() {
  const back = typeof window !== 'undefined' ? (window.history.state?.back as string | null) : null
  const up = inner.value ? route.path : '/'
  // The step up is where we came from: go back in history, so the browser
  // brings back the scroll position (and home its open sheet).
  if (back && back.split('?')[0] === up && (inner.value || back === '/')) return void router.back()
  // An up-step made with push: tell the route transition it goes back.
  markBack()
  router.push(inner.value ? route.path : '/')
}
function goTop() {
  if (inner.value) router.push(route.path)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}
/** A test is open (`?test=`): the page becomes a game screen — no home link. */
const playing = computed(() => typeof route.query.test === 'string')

/** One back button on screen: a section header with its own back (StudyHeader) hides this one. */
const sectionBacks = ref<(() => void)[]>([])
provide(SECTION_BACK, sectionBacks)
const showBack = computed(() => page.path !== '/' && (!playing.value || sectionBacks.value.length > 0))
function back() {
  const section = sectionBacks.value.at(-1)
  if (section) return section()
  goUp()
}

/* ── Settings menu: language, furigana, hidden answers ──
   Behind one button, so a phone keeps its screen for the content. */
/* Sections fall in, top to bottom, the content and then the footer (lib/drop-in.ts). */
const content = ref<InstanceType<typeof PageContainer> | null>(null)
const footer = ref<InstanceType<typeof SiteFooter> | null>(null)
useDropIn(content)
useDropIn(footer)

const hasSettings = true
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuPanel = ref<HTMLElement | null>(null)
function closeMenu(refocus = false) {
  menuOpen.value = false
  if (refocus) menuButton.value?.focus()
}
function onDocPointer(e: PointerEvent) {
  const target = e.target as Node
  if (menuPanel.value?.contains(target) || menuButton.value?.contains(target)) return
  // The tour opens and closes the menu itself; its card and frost are not "outside".
  if ((target as Element).closest?.('[data-tour-ui]')) return
  closeMenu()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) closeMenu(true)
}
onMounted(() => {
  void bootSync()
  document.addEventListener('pointerdown', onDocPointer)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocPointer)
  document.removeEventListener('keydown', onKey)
})
watch(
  () => route.fullPath,
  () => closeMenu(),
)
const theme = useTheme()

const shownLang = computed({
  get: () => (page.langs.includes(lang.value) ? lang.value : page.langs[0]!),
  set: (v) => (lang.value = v),
})

/**
 * Changes the theme through a view transition, so the whole page crossfades
 * slowly instead of snapping. Without the API, or with less motion, it
 * changes at once.
 */
function setTheme(v: typeof theme.value) {
  const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown }
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return void (theme.value = v)
  doc.startViewTransition(async () => {
    theme.value = v
    await nextTick()
  })
}
/*
 * Menu tiles: one tap moves to the next language / theme. The theme starts
 * as the visitor's system theme, shown as light or dark (never "System");
 * a tap flips it to the other one.
 */
const sysDark = ref(false)
onMounted(() => {
  const mq = matchMedia('(prefers-color-scheme: dark)')
  sysDark.value = mq.matches
  mq.addEventListener('change', (e) => (sysDark.value = e.matches))
})
const themeTile = computed(() => {
  const v: 'light' | 'dark' =
    theme.value === 'dark' || theme.value === 'light' ? theme.value : sysDark.value ? 'dark' : 'light'
  return { value: v, label: t.value[v], icon: v === 'dark' ? 'night' : 'sun' }
})
function nextTheme() {
  setTheme(themeTile.value.value === 'dark' ? 'light' : 'dark')
}
function nextLang() {
  const ls = page.langs
  shownLang.value = ls[(ls.indexOf(shownLang.value) + 1) % ls.length]!
}

/** A toggle tile's state, in the menu's language. */
const ON_OFF = computed(() => (shownLang.value === 'en' ? ['On', 'Off'] : ['Açık', 'Kapalı']))
const ANSWERS = computed(() => (shownLang.value === 'en' ? ['Answers', 'Shown', 'Hidden'] : ['Cevaplar', 'Görünür', 'Gizli']))
/* ── Backup ── */
const BACKUP_SUB = [
  ['Dışa aktar · yükle · eşitle', 'Export · import · sync'],
  ['Bulut eşitleme açık', 'Cloud sync on'],
] as const
const backupOpen = ref(false)
function openBackup() {
  closeMenu()
  backupOpen.value = true
}
/** Remind on the home page only, once there is progress and no recent export. */
const remindBackup = ref(false)
const backupDays = ref<number | null>(null)
onMounted(() => {
  if (page.path !== '/') return
  try {
    if (sessionStorage.getItem('nihongo-left:backup-reminder') === '1') return
  } catch {
    // no session storage: remind anyway
  }
  remindBackup.value = needsBackup()
  backupDays.value = daysSinceExport()
})
/** Home page tip for devices without sync; hidden on this device once dismissed. */
const syncTip = ref(false)
onMounted(() => {
  if (page.path !== '/' || syncCode.value) return
  try {
    if (localStorage.getItem('nihongo-backup-sync-tip') === '1') return
  } catch {
    // show it
  }
  syncTip.value = true
})
function dismissSyncTip() {
  syncTip.value = false
  try {
    localStorage.setItem('nihongo-backup-sync-tip', '1')
  } catch {
    // nothing to remember it in
  }
}
/**
 * The first visit to the home page plays a short tour (AppTour.vue) once the
 * sections have fallen in; finishing or skipping it is remembered on this
 * device. The menu can play it again.
 */
const TOUR_KEY = 'nihongo-tour:seen'
const tourOn = ref(false)
let tourTimer = 0
onMounted(() => {
  if (page.path !== '/' || playing.value) return
  try {
    if (localStorage.getItem(TOUR_KEY)) return
  } catch {
    return
  }
  tourTimer = window.setTimeout(() => (tourOn.value = true), 1600)
})
onBeforeUnmount(() => clearTimeout(tourTimer))
function endTour() {
  tourOn.value = false
  try {
    localStorage.setItem(TOUR_KEY, 'true')
  } catch {
    // nothing to remember it in: it plays again next time
  }
}
function replayTour() {
  closeMenu()
  window.scrollTo({ top: 0 })
  tourOn.value = true
}
function dismissReminder() {
  remindBackup.value = false
  try {
    sessionStorage.setItem('nihongo-left:backup-reminder', '1')
  } catch {
    // nothing to remember it in
  }
}
</script>

<template>
  <!-- Always an app: on a wide screen the page sits in a phone-width frame. -->
  <div class="app-frame flex min-h-dvh flex-col" :data-playing="playing || undefined">
    <header class="border-hair bg-surface/80 sticky top-0 z-20 border-b backdrop-blur">
      <PageContainer width="reading" class="relative flex h-14 items-center gap-1.5">
        <BackButton v-if="showBack" :label="inner || sectionBacks.length ? t.back : t.home" @click="back" />
        <RouterLink
          :to="page.path"
          class="site-title focus-ring rounded-control flex min-w-0 flex-1 items-center gap-2.5"
          @click.prevent="goTop"
        >
          <!-- Home: the wordmark beside the name; elsewhere the page's own kanji on a soft chip. -->
          <template v-if="page.path === '/'">
            <BrandLogo />
          </template>
          <template v-else>
            <span
              class="icon-plate font-jp size-8 text-lg leading-none"
              aria-hidden="true"
              >{{ page.icon }}</span
            >
            <span class="truncate text-base font-bold">{{ shownLang === 'tr' ? page.title : page.en.title }}</span>
          </template>
        </RouterLink>
        <button
          v-if="hasSettings"
          ref="menuButton"
          data-tour="menu"
          type="button"
          class="back-btn is-ghost focus-ring press -me-1.5"
          :class="{ 'is-open': menuOpen }"
          :aria-label="t.settings"
          :title="t.settings"
          :aria-expanded="menuOpen"
          aria-controls="site-settings"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'x' : 'menu'" class="size-5" aria-hidden="true" />
          <!-- A dot while answers are hidden, so the state is visible without opening the menu. -->
          <span
            v-if="hideAnswers && hideSwitch && !menuOpen"
            class="bg-primary ring-surface absolute end-2 top-2 size-2 rounded-full ring-2"
            aria-hidden="true"
          />
        </button>

        <div
          v-if="menuOpen"
          id="site-settings"
          ref="menuPanel"
          class="surface rounded-card absolute end-4 top-[calc(100%+8px)] z-40 grid max-h-[calc(100dvh-5rem)] w-[19rem] max-w-[calc(100vw-2rem)] gap-2 overflow-y-auto overscroll-contain p-3 shadow-lg"
        >
          <!-- Language and theme: icon tiles, a tap moves to the next choice. -->
          <div data-tour="look" class="grid grid-cols-2 gap-2">
            <button
              v-if="page.langs.length > 1"
              type="button"
              class="menu-tile tap tap-tint focus-ring rounded-control"
              :aria-label="`${t.language}: ${LANG_LABEL[shownLang]}`"
              @click="nextLang"
            >
              <span class="icon-plate tap-ico size-9" aria-hidden="true"
                ><AppIcon name="language" :key="shownLang" class="menu-tile-spin size-5"
              /></span>
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft text-[11px] font-semibold">{{ t.language }}</span>
                <span class="truncate text-sm font-bold">{{ LANG_LABEL[shownLang] }}</span>
              </span>
            </button>
            <button
              type="button"
              class="menu-tile tap tap-tint focus-ring rounded-control"
              :class="{ 'col-span-2': page.langs.length <= 1 }"
              :aria-label="`${t.theme}: ${themeTile.label}`"
              @click="nextTheme"
            >
              <span class="icon-plate tap-ico size-9" aria-hidden="true"
                ><AppIcon :name="themeTile.icon" :key="themeTile.value" class="menu-tile-spin size-5"
              /></span>
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft text-[11px] font-semibold">{{ t.theme }}</span>
                <span class="truncate text-sm font-bold">{{ themeTile.label }}</span>
              </span>
            </button>
          </div>
          <!-- Furigana and hidden answers: tiles like the others, a tap flips them; the plate lights up when on. -->
          <div v-if="furiganaSwitch || hideSwitch" class="grid grid-cols-2 gap-2">
            <button
              v-if="furiganaSwitch"
              type="button"
              role="switch"
              :aria-checked="furigana"
              class="menu-tile tap tap-tint focus-ring rounded-control"
              :class="{ 'is-on': furigana, 'col-span-2': !hideSwitch }"
              @click="furigana = !furigana"
            >
              <span class="icon-plate tap-ico font-jp size-9 text-[15px] font-bold" aria-hidden="true"
                ><span :key="String(furigana)" class="menu-tile-spin">{{ furigana ? 'あ' : '亜' }}</span></span
              >
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft truncate text-[11px] font-semibold">{{ t.furigana }}</span>
                <span class="truncate text-sm font-bold">{{ furigana ? ON_OFF[0] : ON_OFF[1] }}</span>
              </span>
            </button>
            <button
              v-if="hideSwitch"
              type="button"
              role="switch"
              :aria-checked="hideAnswers"
              :aria-label="t.hide"
              class="menu-tile tap tap-tint focus-ring rounded-control"
              :class="{ 'is-on': hideAnswers, 'col-span-2': !furiganaSwitch }"
              @click="hideAnswers = !hideAnswers"
            >
              <span class="icon-plate tap-ico size-9" aria-hidden="true"
                ><AppIcon :name="hideAnswers ? 'eye-off' : 'eye'" :key="String(hideAnswers)" class="menu-tile-spin size-5"
              /></span>
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft truncate text-[11px] font-semibold">{{ ANSWERS[0] }}</span>
                <span class="truncate text-sm font-bold">{{ hideAnswers ? ANSWERS[2] : ANSWERS[1] }}</span>
              </span>
            </button>
          </div>
          <button type="button" data-tour="sync" class="menu-tile is-wide tap tap-tint focus-ring rounded-control" @click="openBackup">
            <span class="icon-plate tap-ico size-9" aria-hidden="true"><AppIcon name="database-backup" class="size-5" /></span>
            <span class="grid min-w-0 flex-1 text-start leading-tight">
              <span class="truncate text-sm font-bold">{{ t.backup }}</span>
              <span class="text-ink-soft truncate text-[11px] font-semibold">{{ BACKUP_SUB[syncCode ? 1 : 0][shownLang === 'en' ? 1 : 0] }}</span>
            </span>
            <AppIcon name="chevron-right" class="menu-tile-go size-4 shrink-0" aria-hidden="true" />
          </button>
          <!-- The look of the whole app: rei-kit material and palette, remembered. -->
          <ThemePicker class="border-hair mt-1 border-t pt-3" :lang="shownLang" />
          <!-- Home only: the first-visit tour, again. -->
          <button
            v-if="page.path === '/' && !tourOn"
            type="button"
            class="menu-tile is-wide tap tap-tint focus-ring rounded-control"
            @click="replayTour"
          >
            <span class="icon-plate tap-ico size-9" aria-hidden="true"><AppIcon name="sparkle" class="size-5" /></span>
            <span class="min-w-0 flex-1 truncate text-start text-sm font-bold">{{
              shownLang === 'en' ? 'Take the short tour' : 'Kısa tanıtımı izle'
            }}</span>
            <AppIcon name="chevron-right" class="menu-tile-go size-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </PageContainer>
    </header>

    <main id="main" class="flex-1 outline-none" tabindex="-1">
      <PageContainer ref="content" width="reading" class="py-6" :class="{ 'study-type': page.path !== '/' }">
        <p
          v-if="storageError"
          role="alert"
          class="border-warning bg-muted rounded-control mb-4 flex items-start gap-2 border-s-4 px-3 py-2 text-sm"
        >
          <AppIcon name="triangle-alert" class="text-ink-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />{{ t.storageError }}
        </p>
        <div
          v-if="syncTip && !syncCode && !playing"
          role="status"
          class="border-primary bg-muted rounded-control mb-4 flex flex-wrap items-center gap-2 border-s-4 px-3 py-2 text-sm"
        >
          <span class="min-w-0 basis-full">{{ t.sync.tip }}</span>
          <BaseButton size="sm" @click="openBackup">{{ t.sync.tipCta }}</BaseButton>
          <BaseButton size="sm" variant="ghost" @click="dismissSyncTip">{{ t.dismiss }}</BaseButton>
        </div>
        <div
          v-else-if="remindBackup && !playing"
          role="status"
          class="border-primary bg-muted rounded-control mb-4 flex flex-wrap items-center gap-2 border-s-4 px-3 py-2 text-sm"
        >
          <span class="min-w-0 flex-1">{{ t.backupReminder(backupDays) }}</span>
          <BaseButton size="sm" @click="openBackup">{{ t.backupNow }}</BaseButton>
          <BaseButton size="sm" variant="ghost" @click="dismissReminder">{{ t.dismiss }}</BaseButton>
        </div>
        <slot />
      </PageContainer>
    </main>

    <!-- In the flow, not fixed: a credit line should not cover a quiz on a phone. -->
    <SiteFooter v-if="!playing" ref="footer" />
    <BackToTop v-if="!playing" :label="t.toTop" />
    <BackupSheet v-model="backupOpen" @exported="remindBackup = false" />
    <AppTour v-if="tourOn" @menu="(open: boolean) => (menuOpen = open)" @done="endTour" />
  </div>
</template>
