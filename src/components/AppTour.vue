<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { BaseButton } from 'rei-kit'

import AppIcon, { type IconName } from '@/components/AppIcon.vue'
import { lang } from '@/lib/prefs'

/**
 * The first-visit tour of the home page: nine short steps, under a minute.
 *
 * Each step lights one real part of the page (an element carrying
 * `data-tour="<target>"`) and frosts the rest: the page behind turns to a
 * blurred mosaic of the palette's dots, the same frosted look the tiles give
 * their words on hover. The lit part stays live, so the reader can try the
 * language and theme tiles while the tour points at them.
 *
 * Steps marked `menu` ask SiteLayout to open its settings menu (`menu`
 * event); the others close it and scroll their part into view. Next, back,
 * skip; the arrow keys and Escape do the same. SiteLayout decides when to show
 * it and stores that it was seen.
 */
const emit = defineEmits<{ menu: [open: boolean]; done: [] }>()

interface Step {
  target?: string
  menu?: boolean
  icon: IconName
  title: readonly [string, string]
  body: readonly [string, string]
}
const STEPS: readonly Step[] = [
  {
    icon: 'sparkle',
    title: ['reinihongo’ya hoş geldin', 'Welcome to reinihongo'],
    body: [
      'Yaklaşık 45 saniyede uygulamayı tanıtalım. Önce dilini seç; istediğin an Geç diyebilirsin.',
      'A quick tour of about 45 seconds. Pick your language first; you can skip at any time.',
    ],
  },
  {
    target: 'menu',
    icon: 'menu',
    title: ['Ayarlar tek yerde', 'Settings in one place'],
    body: [
      'Sağ üstteki menüde dil, tema, okunuşlar, yedek ve görünüm var. Şimdi içine bakalım.',
      'The menu at the top right holds language, theme, readings, backup and the look. Let’s open it.',
    ],
  },
  {
    target: 'look',
    menu: true,
    icon: 'sun',
    title: ['Dil ve tema', 'Language and theme'],
    body: [
      'Bir dokunuşla Türkçe ile İngilizce, açık tema ile karanlık tema arasında geçersin. Şimdi dene.',
      'One tap switches between Turkish and English, or light and dark. Try it now.',
    ],
  },
  {
    target: 'sync',
    menu: true,
    icon: 'database-backup',
    title: ['Yedek ve eşitleme', 'Backup and sync'],
    body: [
      'İlerlemen bu cihazda saklanır. Eşitlemeyi açınca bir kod alırsın; diğer cihaza aynı kodu girince iki cihazdaki ilerleme birleşir, hiçbir şey silinmez. İstersen dosya olarak da indirebilirsin.',
      'Your progress lives on this device. Turn on sync to get a code; enter the same code on another device and both join, nothing is lost. You can also download it as a file.',
    ],
  },
  {
    target: 'surface',
    menu: true,
    icon: 'layers',
    title: ['Yüzey', 'Surface'],
    body: [
      'Sade, Yumuşak ya da Cam: kartların dokusu ve köşeleri değişir, her sayfa aynı görünür.',
      'Quiet, Soft or Glass: the cards’ texture and corners change, the same on every page.',
    ],
  },
  {
    target: 'colors',
    menu: true,
    icon: 'art',
    title: ['Renkler', 'Colours'],
    body: [
      'On palet var. Seçtiğin renk bütün uygulamaya geçer ve bu cihazda hatırlanır.',
      'Ten palettes. The one you pick colours the whole app and is remembered on this device.',
    ],
  },
  {
    target: 'today',
    icon: 'book',
    title: ['Bugün ne çalışalım?', 'What to study today?'],
    body: [
      'Kanji, Gramer, İş · İfadeler. Bir karta dokun, içindeki bölümlerden birini seç. Kartın koyu noktaları ne kadar ilerlediğini gösterir.',
      'Kanji, Grammar, Work · Expressions. Tap a card, then pick one of its sections. The dark dots show how far you have come.',
    ],
  },
  {
    target: 'progress',
    icon: 'up',
    title: ['İlerlemen', 'Your progress'],
    body: [
      'Seri, doğruluk, bitirilen testler, öğrenilen konular. Yarım kalan bir test olursa Devam et seni oraya götürür.',
      'Streak, accuracy, tests finished, topics learned. A test left half-way waits under Continue.',
    ],
  },
  {
    target: 'contact',
    icon: 'mail',
    title: ['İstek ve öneriler', 'Ideas and requests'],
    body: [
      'Eksik bir konu, bir hata ya da bir fikir mi var? Sayfanın en altındaki adrese yaz, her mesaj okunur.',
      'A missing topic, a bug or an idea? Write to the address at the bottom of the page; every message is read.',
    ],
  },
]

const en = computed(() => lang.value === 'en')
const pick = (p: readonly [string, string]) => (en.value ? p[1] : p[0])
const i = ref(0)
const step = computed(() => STEPS[i.value]!)
const last = computed(() => i.value === STEPS.length - 1)

/* ── The lit part: followed every frame, eased toward its place ── */
interface Box {
  x: number
  y: number
  w: number
  h: number
}
const PAD = 8
const vw = ref(0)
const vh = ref(0)
const shown = ref<Box | null>(null)
let goal: Box | null = null
let raf = 0
let still = false
function track() {
  vw.value = window.innerWidth
  vh.value = window.innerHeight
  const el = step.value.target ? document.querySelector(`[data-tour="${step.value.target}"]`) : null
  const r = el?.getBoundingClientRect()
  goal = r && r.width ? { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2 } : null
  const from = shown.value
  if (!goal) shown.value = null
  else if (!from || still) shown.value = goal
  else {
    const k = 0.22
    const next = {
      x: from.x + (goal.x - from.x) * k,
      y: from.y + (goal.y - from.y) * k,
      w: from.w + (goal.w - from.w) * k,
      h: from.h + (goal.h - from.h) * k,
    }
    const near = Math.abs(next.x - goal.x) + Math.abs(next.y - goal.y) + Math.abs(next.w - goal.w) + Math.abs(next.h - goal.h) < 1
    shown.value = near ? goal : next
  }
  raf = requestAnimationFrame(track)
}

/** The frost covers the screen with one rounded hole cut out (even-odd path). */
const frostClip = computed(() => {
  const W = vw.value
  const H = vh.value
  const b = shown.value ?? { x: W / 2, y: H / 2, w: 0, h: 0 }
  const r = Math.min(18, b.w / 2, b.h / 2)
  const { x, y, w, h } = b
  const f = (n: number) => n.toFixed(1)
  return (
    `path(evenodd, 'M0 0 H${f(W)} V${f(H)} H0 Z ` +
    `M${f(x + r)} ${f(y)} H${f(x + w - r)} A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)} ` +
    `V${f(y + h - r)} A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)} ` +
    `H${f(x + r)} A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)} V${f(y + r)} A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)} Z')`
  )
})
const ringStyle = computed(() => {
  const b = shown.value
  return b ? { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` } : { opacity: 0 }
})

/* ── The card: under the lit part when it fits, else above, else at the bottom ── */
const card = ref<HTMLElement | null>(null)
const cardTop = computed(() => {
  const b = shown.value
  const ch = card.value?.offsetHeight ?? 220
  if (!b) return Math.max(16, (vh.value - ch) / 2)
  if (vh.value - (b.y + b.h) >= ch + 28) return b.y + b.h + 14
  if (b.y >= ch + 28) return b.y - 14 - ch
  return vh.value - ch - 16
})

/* ── Moving through the steps ── */
async function go(n: number) {
  i.value = Math.max(0, Math.min(STEPS.length - 1, n))
  emit('menu', !!step.value.menu)
  await nextTick()
  if (step.value.target && !step.value.menu) {
    document
      .querySelector(`[data-tour="${step.value.target}"]`)
      ?.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })
  }
  card.value?.focus({ preventScroll: true })
}
const next = () => (last.value ? finish() : go(i.value + 1))
const prev = () => go(i.value - 1)
function finish() {
  emit('menu', false)
  emit('done')
}
function write() {
  const a = document.querySelector<HTMLAnchorElement>('[data-tour="contact"] a[href^="mailto:"]')
  if (a) window.location.href = a.href
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') finish()
  else if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
}

onMounted(() => {
  still = matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('keydown', onKey)
  raf = requestAnimationFrame(track)
  void go(0)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('keydown', onKey)
})
// A language picked mid-tour can resize the lit part: the frame follows on its own.
watch(lang, () => card.value?.focus({ preventScroll: true }))
</script>

<template>
  <div class="tour" data-tour-ui>
    <div class="tour-frost" :style="{ clipPath: frostClip }" aria-hidden="true" />
    <div class="tour-ring" :style="ringStyle" aria-hidden="true" />
    <section
      ref="card"
      class="tour-card surface rounded-card"
      :style="{ top: `${cardTop}px` }"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-title"
      aria-describedby="tour-body"
      tabindex="-1"
    >
      <div class="flex items-center gap-3">
        <span class="icon-plate size-10 shrink-0" aria-hidden="true"><AppIcon :name="step.icon" class="size-5" /></span>
        <h2 id="tour-title" class="min-w-0 flex-1 text-lg leading-tight font-extrabold">{{ pick(step.title) }}</h2>
        <span class="text-ink-soft shrink-0 text-xs font-bold tabular-nums">{{ i + 1 }} / {{ STEPS.length }}</span>
      </div>
      <p id="tour-body" class="tour-body" aria-live="polite">{{ pick(step.body) }}</p>
      <!-- The first step: the language, right here. -->
      <div v-if="i === 0" class="grid grid-cols-2 gap-2" role="group" :aria-label="en ? 'Language' : 'Dil'">
        <button
          v-for="l in (['tr', 'en'] as const)"
          :key="l"
          type="button"
          class="tour-lang tap tap-tint focus-ring rounded-control"
          :class="{ 'is-active': lang === l }"
          :aria-pressed="lang === l"
          @click="lang = l"
        >
          {{ l === 'tr' ? 'Türkçe' : 'English' }}
        </button>
      </div>
      <!-- The last step: write straight away. -->
      <BaseButton v-if="last" variant="secondary" class="w-full" @click="write">
        <AppIcon name="mail" class="size-4" aria-hidden="true" />{{ en ? 'Send an idea' : 'Öneri gönder' }}
      </BaseButton>
      <div class="flex items-center gap-2">
        <!-- Progress: one dot per step, the ones done inked. -->
        <span class="flex min-w-0 flex-1 items-center gap-1" aria-hidden="true">
          <span v-for="(_, n) in STEPS" :key="n" class="tour-dot" :class="{ 'is-on': n <= i }" />
        </span>
        <BaseButton v-if="!last" size="sm" variant="ghost" @click="finish">{{ en ? 'Skip' : 'Geç' }}</BaseButton>
        <BaseButton v-if="i > 0" size="sm" variant="ghost" :aria-label="en ? 'Back' : 'Geri'" @click="prev">
          <AppIcon name="chevron-left" class="size-4" aria-hidden="true" />
        </BaseButton>
        <BaseButton size="sm" @click="next">
          {{ last ? (en ? 'Finish' : 'Bitir') : en ? 'Next' : 'İleri' }}
          <AppIcon v-if="!last" name="chevron-right" class="size-4" aria-hidden="true" />
        </BaseButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tour {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: none;
}
/* The rest of the page: frosted, with the palette's dots over the blur, the
   same soft mosaic as a tile's words on hover. Clicks stop here; the hole lets
   them through to the lit part. */
.tour-frost {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  background:
    radial-gradient(circle, color-mix(in oklab, var(--color-primary) 22%, transparent) 1.3px, transparent 1.8px) 0 0 / 10px 10px,
    color-mix(in oklab, var(--color-surface) 45%, transparent);
  -webkit-backdrop-filter: blur(7px) saturate(1.2);
  backdrop-filter: blur(7px) saturate(1.2);
}
.tour-ring {
  position: absolute;
  border: 2px solid var(--color-primary);
  border-radius: 18px;
  box-shadow: 0 0 0 5px color-mix(in oklab, var(--color-primary) 18%, transparent);
  transition: opacity 0.3s ease;
}
.tour-card {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  display: grid;
  gap: 0.875rem;
  width: min(22.5rem, calc(100vw - 2rem));
  padding: 1rem;
  pointer-events: auto;
  box-shadow: var(--shadow-overlay, 0 24px 48px -16px rgb(0 0 0 / 0.3));
  outline: none;
  transition: top 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.tour-body {
  font-size: 1rem;
  line-height: 1.55;
  color: var(--color-ink-soft);
}
.tour-lang {
  min-height: 2.75rem;
  border: 1px solid var(--color-hair);
  font-weight: 700;
}
.tour-lang.is-active {
  border-color: var(--color-primary);
  box-shadow: inset 0 0 0 1px var(--color-primary);
  color: var(--color-primary);
}
.tour-dot {
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: color-mix(in oklab, var(--color-primary) 22%, transparent);
  transition: background-color 0.3s ease;
}
.tour-dot.is-on {
  background: var(--color-primary);
}
@media (prefers-reduced-motion: reduce) {
  .tour-card {
    transition: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .tour-card {
    animation: tour-in 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
}
@keyframes tour-in {
  from {
    opacity: 0;
    scale: 0.96;
  }
}
</style>
