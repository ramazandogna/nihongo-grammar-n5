<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { BaseButton, BaseSwitch, PageContainer, useTheme } from 'rei-kit'
import { DatabaseBackup, Languages, Menu, Monitor, Moon, Sun, TriangleAlert, X } from 'lucide-vue-next'

import { LANG_LABEL } from '@/lib/i18n'
import { usePageContext } from '@/lib/page'
import { furigana, hideAnswers, lang } from '@/lib/prefs'
import { daysSinceExport, needsBackup } from '@/lib/backup'
import { storageError } from '@/lib/quiz-store'
import { bootSync, syncCode } from '@/lib/sync'
import { markBack } from '@/lib/nav-direction'
import BackButton, { SECTION_BACK } from './BackButton.vue'
import BackupSheet from './BackupSheet.vue'
import BrandMark from './BrandMark.vue'
import SiteFooter from './SiteFooter.vue'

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
  if (inner.value && back && back.split('?')[0] === route.path) return void router.back()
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
const sectionBacks = ref(0)
provide(SECTION_BACK, sectionBacks)
const showBack = computed(() => page.path !== '/' && !playing.value && sectionBacks.value === 0)

/* ── Settings menu: language, furigana, hidden answers ──
   Behind one button, so a phone keeps its screen for the content. */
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

// The header button is a quick light/dark flip; the menu offers all three.
const isDark = computed(
  () =>
    theme.value === 'dark' ||
    (theme.value === 'system' &&
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-color-scheme: dark)').matches),
)
const themeIcon = computed(() => (isDark.value ? Moon : Sun))
const themeLabel = computed(() => `${t.value.theme}: ${isDark.value ? t.value.dark : t.value.light}`)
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
function cycleTheme() {
  setTheme(isDark.value ? 'light' : 'dark')
}
/* Menu tiles: one tap moves to the next language / theme. */
const THEMES = ['system', 'light', 'dark'] as const
const themeTile = computed(() => {
  const v = (theme.value as (typeof THEMES)[number]) ?? 'system'
  return { value: v, label: t.value[v], icon: v === 'dark' ? Moon : v === 'light' ? Sun : Monitor }
})
function nextTheme() {
  const i = THEMES.indexOf(themeTile.value.value)
  setTheme(THEMES[(i + 1) % THEMES.length]!)
}
function nextLang() {
  const ls = page.langs
  shownLang.value = ls[(ls.indexOf(shownLang.value) + 1) % ls.length]!
}

/* ── Backup ── */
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
        <BackButton v-if="showBack" :label="inner ? t.back : t.home" @click="goUp" />
        <RouterLink
          :to="page.path"
          class="site-title focus-ring rounded-control flex min-w-0 flex-1 items-center gap-2.5"
          @click.prevent="goTop"
        >
          <!-- Home: the wordmark beside the name; elsewhere the page's own kanji on a soft chip. -->
          <template v-if="page.path === '/'">
            <BrandMark :size="22" />
            <!-- Written in capitals in the source: CSS uppercase under lang="tr" would dot the I's (İ). -->
            <span class="brand-word font-bold" lang="en">REINIHONGO</span>
          </template>
          <template v-else>
            <span
              class="bg-primary/10 rounded-control font-jp text-primary grid size-8 shrink-0 place-items-center text-lg leading-none"
              aria-hidden="true"
              >{{ page.icon }}</span
            >
            <span class="truncate text-base font-bold">{{ page.title }}</span>
          </template>
        </RouterLink>
        <button type="button" class="back-btn is-ghost focus-ring press" :aria-label="themeLabel" :title="themeLabel" @click="cycleTheme">
          <component :is="themeIcon" class="size-5" aria-hidden="true" />
        </button>
        <button
          v-if="hasSettings"
          ref="menuButton"
          type="button"
          class="back-btn is-ghost focus-ring press -me-1.5"
          :class="{ 'is-open': menuOpen }"
          :aria-label="t.settings"
          :title="t.settings"
          :aria-expanded="menuOpen"
          aria-controls="site-settings"
          @click="menuOpen = !menuOpen"
        >
          <component :is="menuOpen ? X : Menu" class="size-5" aria-hidden="true" />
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
          class="surface rounded-card absolute end-4 top-[calc(100%+8px)] z-40 grid w-64 gap-3 p-3 shadow-lg"
        >
          <!-- Language and theme: icon tiles, a tap moves to the next choice. -->
          <div class="grid grid-cols-2 gap-2">
            <button
              v-if="page.langs.length > 1"
              type="button"
              class="menu-tile focus-ring rounded-control"
              :aria-label="`${t.language}: ${LANG_LABEL[shownLang]}`"
              @click="nextLang"
            >
              <span class="menu-tile-ico rounded-control" aria-hidden="true"
                ><Languages :key="shownLang" class="menu-tile-spin size-5"
              /></span>
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft text-[11px] font-semibold">{{ t.language }}</span>
                <span class="truncate text-sm font-bold">{{ LANG_LABEL[shownLang] }}</span>
              </span>
            </button>
            <button
              type="button"
              class="menu-tile focus-ring rounded-control"
              :class="{ 'col-span-2': page.langs.length <= 1 }"
              :aria-label="`${t.theme}: ${themeTile.label}`"
              @click="nextTheme"
            >
              <span class="menu-tile-ico rounded-control" aria-hidden="true"
                ><component :is="themeTile.icon" :key="themeTile.value" class="menu-tile-spin size-5"
              /></span>
              <span class="grid min-w-0 text-start leading-tight">
                <span class="text-ink-soft text-[11px] font-semibold">{{ t.theme }}</span>
                <span class="truncate text-sm font-bold">{{ themeTile.label }}</span>
              </span>
            </button>
          </div>
          <BaseSwitch v-if="furiganaSwitch" v-model="furigana" :label="t.furigana" />
          <BaseSwitch v-if="hideSwitch" v-model="hideAnswers" :label="t.hide" />
          <BaseButton variant="ghost" size="sm" class="justify-start" @click="openBackup">
            <DatabaseBackup class="size-4" aria-hidden="true" />{{ t.backup }}
          </BaseButton>
        </div>
      </PageContainer>
    </header>

    <main class="flex-1">
      <PageContainer width="reading" class="py-6">
        <p
          v-if="storageError"
          role="alert"
          class="border-warning bg-muted rounded-control mb-4 flex items-start gap-2 border-s-4 px-3 py-2 text-sm"
        >
          <TriangleAlert class="text-warning mt-0.5 size-4 shrink-0" aria-hidden="true" />{{ t.storageError }}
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
    <SiteFooter v-if="!playing" />
    <BackupSheet v-model="backupOpen" @exported="remindBackup = false" />
  </div>
</template>
