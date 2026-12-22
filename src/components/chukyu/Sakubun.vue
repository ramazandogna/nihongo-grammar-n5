<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { BaseBadge, BaseButton, BaseCard, ProgressBar } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import { bumpRehearsal, getProgress, progressTick } from '@/pages/chukyu1/lib'
import { plain } from '@/lib/ruby'
import { logSession } from '@/lib/study-log'
import { requestSync } from '@/lib/sync'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The 15 Dec essay (意見文) prep: the six-step structure as a template, a
 * 45-minute timer and a writing area with a character counter (≥400). The
 * draft and the timer survive a reload; the timer runs on timestamps, so a
 * hidden tab keeps the right time. The model essay stays shut until asked.
 */
const { sakubun } = defineProps<{ sakubun: any }>()

const EXAM = 'sakubun_ikenbun'
const LIMIT_MS = 45 * 60 * 1000
const TARGET = 400
const DRAFT_KEY = 'nihongo-chukyu1:sakubun-draft'
const ATTEMPTS_KEY = 'nihongo-chukyu1:sakubun-attempts'

interface Step {
  step: number
  item: string
  pattern: string
}
interface Attempt {
  at: string
  theme: string
  chars: number
  minutes: number
  text: string
}
const s = computed(
  () =>
    (sakubun ?? {}) as {
      rules_tr?: string
      structure?: Step[]
      practice_theme?: { theme: string; rules?: string[]; note_tr?: string }
      model_essay?: { theme?: string; text: string; note_tr?: string }
      reusable_phrases?: string[]
      drill_themes_tr?: string[]
    },
)
const steps = computed(() => s.value.structure ?? [])

/* ── Draft + timer state, kept together ────────────────────────────────── */
const text = ref('')
const theme = ref('')
/** Time already spent while paused; plus now − startedAt while running. */
const acc = ref(0)
const startedAt = ref<number | null>(null)
const now = ref(Date.now())
const savedAt = ref<number | null>(null)

const ls = {
  get(k: string): unknown {
    try {
      return JSON.parse(localStorage.getItem(k) ?? 'null')
    } catch {
      return null
    }
  },
  set(k: string, v: unknown): boolean {
    try {
      if (v === null) localStorage.removeItem(k)
      else localStorage.setItem(k, JSON.stringify(v))
      return true
    } catch {
      return false
    }
  },
}

const saveWarn = ref(false)
function saveDraft() {
  const empty = !text.value && !acc.value && startedAt.value === null
  const ok = ls.set(
    DRAFT_KEY,
    empty ? null : { text: text.value, theme: theme.value, acc: acc.value, startedAt: startedAt.value },
  )
  saveWarn.value = !ok
  if (ok) {
    savedAt.value = Date.now()
    requestSync()
  }
}
let saveT: ReturnType<typeof setTimeout> | undefined
function saveSoon() {
  clearTimeout(saveT)
  saveT = setTimeout(saveDraft, 600)
}
watch([text, theme], saveSoon)

const attempts = ref<Attempt[]>([])
let ready = false

let tick: ReturnType<typeof setInterval> | undefined
function onVis() {
  now.value = Date.now()
  if (document.visibilityState === 'hidden') saveDraft()
}
onMounted(() => {
  const d = ls.get(DRAFT_KEY) as Partial<{ text: string; theme: string; acc: number; startedAt: number | null }> | null
  if (d && typeof d === 'object') {
    text.value = typeof d.text === 'string' ? d.text : ''
    theme.value = typeof d.theme === 'string' ? d.theme : ''
    acc.value = typeof d.acc === 'number' ? d.acc : 0
    startedAt.value = typeof d.startedAt === 'number' ? d.startedAt : null
  }
  if (!theme.value) theme.value = s.value.practice_theme?.theme ?? ''
  // Let the loaded draft settle before typing can start the clock.
  setTimeout(() => (ready = true))
  const a = ls.get(ATTEMPTS_KEY)
  attempts.value = Array.isArray(a) ? (a as Attempt[]) : []
  now.value = Date.now()
  tick = setInterval(() => (now.value = Date.now()), 500)
  document.addEventListener('visibilitychange', onVis)
  window.addEventListener('pagehide', saveDraft)
})
onBeforeUnmount(() => {
  clearInterval(tick)
  clearTimeout(saveT)
  saveDraft()
  document.removeEventListener('visibilitychange', onVis)
  window.removeEventListener('pagehide', saveDraft)
})

const elapsed = computed(() => acc.value + (startedAt.value !== null ? Math.max(0, now.value - startedAt.value) : 0))
const running = computed(() => startedAt.value !== null)
const left = computed(() => LIMIT_MS - elapsed.value)
const over = computed(() => left.value < 0)
const clock = computed(() => {
  const t = Math.ceil(Math.abs(left.value) / 1000)
  return `${over.value ? '+' : ''}${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
})

function start() {
  if (running.value) return
  startedAt.value = Date.now()
  now.value = Date.now()
  saveDraft()
}
function pause() {
  if (startedAt.value === null) return
  acc.value += Date.now() - startedAt.value
  startedAt.value = null
  saveDraft()
}
function resetTimer() {
  acc.value = 0
  startedAt.value = null
  saveDraft()
}
/* Typing starts the clock, as sitting down to write would. */
watch(text, (v, old) => {
  if (ready && !running.value && !acc.value && v.length > (old?.length ?? 0)) start()
})

/* ── Counting ──────────────────────────────────────────────────────────── */
/** Japanese characters as the exam counts them: everything but whitespace. */
const count = (t: string) => [...t.replace(/\s/g, '')].length
const chars = computed(() => count(text.value))
const reached = computed(() => chars.value >= TARGET)

/* ── Template help ─────────────────────────────────────────────────────── */
const ta = ref<HTMLTextAreaElement | null>(null)
function insert(snippet: string) {
  const el = ta.value
  const v = text.value
  const at = el ? el.selectionStart : v.length
  const end = el ? el.selectionEnd : v.length
  text.value = v.slice(0, at) + snippet + v.slice(end)
  requestAnimationFrame(() => {
    if (!el) return
    el.focus()
    const pos = at + snippet.length
    el.setSelectionRange(pos, pos)
  })
}
/** The first form of a step's pattern, as plain text, ready to fill in. */
const firstForm = (p: string) => plain(p).split('／')[0] ?? ''

const themes = computed(() => {
  const out: string[] = []
  if (s.value.practice_theme?.theme) out.push(s.value.practice_theme.theme)
  for (const t of s.value.drill_themes_tr ?? []) out.push(t)
  return out
})
/** The first drill theme carries a Turkish lead-in before the colon; the topic is after it. */
const themeText = (t: string) => t.replace(/^[^:：]*[:：]\s*/, '') || t

/* ── Model essay ───────────────────────────────────────────────────────── */
const showModel = ref(false)
const modelParas = computed(() => (s.value.model_essay?.text ?? '').split('\n').filter(Boolean))
const modelChars = computed(() => count(plain(s.value.model_essay?.text ?? '')))

/* ── Finishing an attempt ──────────────────────────────────────────────── */
const finishedMsg = ref('')
const attemptCount = computed(() => {
  void progressTick.value
  return getProgress().per_exam[EXAM]?.sakubun_attempts ?? 0
})

function finish() {
  if (!text.value.trim()) return
  pause()
  const minutes = Math.max(1, Math.round(elapsed.value / 60000))
  // sakubun_attempts++ on the exam's record, and today marked as studied.
  bumpRehearsal(EXAM, 'sakubun', minutes)
  logSession({ kind: 'sakubun', exam: EXAM, minutes })
  const a: Attempt = { at: new Date().toISOString(), theme: theme.value, chars: chars.value, minutes, text: text.value }
  const list = [a, ...attempts.value].slice(0, 20)
  if (ls.set(ATTEMPTS_KEY, list)) attempts.value = list
  finishedMsg.value = `Deneme kaydedildi: ${chars.value} karakter, ${minutes} dk.${chars.value < TARGET ? ' 400’e ulaşmadı; bir dahakine hedefi tut.' : ''}`
  text.value = ''
  acc.value = 0
  startedAt.value = null
  saveDraft()
}
function discard() {
  text.value = ''
  resetTimer()
}
const when = (iso: string) => {
  try {
    return new Date(iso).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}
</script>

<template>
  <section class="grid min-w-0 gap-4">
    <!-- Rules + structure -->
    <BaseCard class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <h3 class="min-w-0 flex-1 text-lg font-bold">Yazı şablonu (意見文)</h3>
        <span class="text-ink-soft text-sm tabular-nums">Deneme: {{ attemptCount }}</span>
      </div>
      <p v-if="s.rules_tr" class="text-ink-soft mt-1 text-[15px]">{{ s.rules_tr }}</p>
      <ol class="mt-3 grid gap-2">
        <li
          v-for="st in steps"
          :key="st.step"
          class="bg-muted rounded-control flex min-w-0 items-start gap-3 px-3 py-2"
        >
          <span
            class="bg-primary text-on-primary mt-1 grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold"
          >
            {{ st.step }}
          </span>
          <div class="min-w-0 flex-1">
            <JpText :text="st.item" as="p" class="font-bold" />
            <JpText :text="st.pattern" as="p" class="text-[17px] leading-[2]" />
          </div>
          <BaseButton
            icon
            variant="ghost"
            size="sm"
            :aria-label="`${st.step}. adımın kalıbını yazıya ekle`"
            :title="'Kalıbı ekle'"
            @click="insert(firstForm(st.pattern))"
          >
            <AppIcon name="plus" class="size-4" aria-hidden="true" />
          </BaseButton>
        </li>
      </ol>
    </BaseCard>

    <!-- Writing -->
    <BaseCard class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <AppIcon name="timer" class="text-ink-soft size-5" aria-hidden="true" />
        <span
          class="text-2xl font-bold tabular-nums"
          :class="over ? 'text-negative' : left < 5 * 60 * 1000 ? 'text-ink-warning' : ''"
          role="timer"
          :aria-label="over ? `Süre doldu, ${clock} geçti` : `Kalan süre ${clock}`"
          >{{ clock }}</span
        >
        <span class="text-ink-soft text-sm">/ 45:00</span>
        <div class="ms-auto flex gap-1">
          <BaseButton v-if="!running" size="sm" @click="start">
            <AppIcon name="play" class="size-4" aria-hidden="true" /> {{ elapsed ? 'Devam' : 'Başlat' }}
          </BaseButton>
          <BaseButton v-else size="sm" variant="secondary" @click="pause">
            <AppIcon name="pause" class="size-4" aria-hidden="true" /> Duraklat
          </BaseButton>
          <BaseButton
            icon
            size="sm"
            variant="ghost"
            aria-label="Süreyi sıfırla"
            title="Süreyi sıfırla"
            @click="resetTimer"
          >
            <AppIcon name="rotate-ccw" class="size-4" aria-hidden="true" />
          </BaseButton>
        </div>
      </div>
      <p v-if="over" role="status" class="text-negative mt-1 text-sm font-semibold">
        45 dakika doldu. Sınavda burada kalem bırakılır.
      </p>

      <div class="mt-3">
        <p class="text-ink-soft text-sm font-semibold">Konu</p>
        <JpText :text="themeText(theme) || '—'" as="p" class="text-jp-body font-bold" />
      </div>

      <label for="sakubun-text" class="sr-only">Kompozisyon</label>
      <textarea
        id="sakubun-text"
        ref="ta"
        v-model="text"
        lang="ja"
        rows="12"
        class="jp border-hair bg-surface text-ink rounded-control focus-ring mt-2 block w-full resize-y border p-3 text-[17px] leading-[1.9]"
        placeholder="私は〜と思います。なぜならば、〜からです。"
        aria-describedby="sakubun-count"
      />
      <div id="sakubun-count" class="mt-2" aria-live="polite">
        <div class="flex items-baseline gap-2">
          <span class="text-xl font-bold tabular-nums" :class="reached ? 'text-ink-positive' : ''">{{ chars }}</span>
          <span class="text-ink-soft text-sm">/ {{ TARGET }} karakter (boşluklar sayılmaz)</span>
          <BaseBadge v-if="reached" tone="success" class="ms-auto">Hedef tamam</BaseBadge>
        </div>
        <ProgressBar
          class="mt-1"
          size="sm"
          :value="Math.min(chars, TARGET)"
          :max="TARGET"
          label="400 karakter hedefi"
        />
      </div>
      <p class="text-ink-soft mt-1 text-xs">
        <template v-if="saveWarn">Taslak kaydedilemedi (depolama dolu ya da kapalı).</template>
        <template v-else-if="savedAt">Taslak otomatik kaydedildi.</template>
      </p>

      <div class="mt-3 flex flex-wrap gap-2">
        <BaseButton class="min-w-0 flex-1" variant="positive" :disabled="!text.trim()" @click="finish">
          <AppIcon name="check" class="size-4" aria-hidden="true" /> Denemeyi bitir
        </BaseButton>
        <BaseButton variant="ghost" :disabled="!text && !elapsed" @click="discard">Temizle</BaseButton>
      </div>
      <p v-if="finishedMsg" role="status" class="text-ink-positive mt-2 text-sm font-semibold">{{ finishedMsg }}</p>
    </BaseCard>

    <!-- Themes -->
    <BaseCard v-if="themes.length" class="min-w-0">
      <h3 class="text-lg font-bold">Alıştırma konuları</h3>
      <p v-if="s.practice_theme?.note_tr" class="text-ink-soft mt-1 text-sm">{{ s.practice_theme.note_tr }}</p>
      <ul v-if="s.practice_theme?.rules?.length" class="mt-2 grid list-disc gap-1 ps-5">
        <li v-for="(r, i) in s.practice_theme.rules" :key="i"><JpText :text="r" class="text-[17px] leading-[2]" /></li>
      </ul>
      <ul class="mt-3 grid gap-1.5">
        <li v-for="t in themes" :key="t">
          <button
            type="button"
            class="focus-ring rounded-control border-hair flex min-h-11 w-full min-w-0 items-center gap-2 border px-3 py-1.5 text-start"
            :class="theme === t ? 'border-primary bg-muted' : ''"
            :aria-pressed="theme === t"
            @click="theme = t"
          >
            <JpText :text="themeText(t)" class="min-w-0 flex-1 text-[17px] leading-[2]" />
            <AppIcon name="check" v-if="theme === t" class="text-primary size-4 shrink-0" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </BaseCard>

    <!-- Phrases -->
    <BaseCard v-if="s.reusable_phrases?.length" class="min-w-0">
      <h3 class="text-lg font-bold">Her konuda kullanılabilecek kalıplar</h3>
      <ul class="mt-2 flex flex-wrap gap-1.5">
        <li v-for="p in s.reusable_phrases" :key="p">
          <button
            type="button"
            class="focus-ring bg-muted rounded-control min-h-11 px-3 py-1.5"
            :aria-label="`${plain(p)} — yazıya ekle`"
            @click="insert(plain(p).replace(/〜/g, ''))"
          >
            <JpText :text="p" class="text-[16px]" />
          </button>
        </li>
      </ul>
      <p class="text-ink-soft mt-2 text-xs">Dokununca imlecin olduğu yere eklenir.</p>
    </BaseCard>

    <!-- Model essay -->
    <BaseCard v-if="s.model_essay?.text" class="min-w-0">
      <button
        type="button"
        class="focus-ring rounded-control flex min-h-11 w-full items-center gap-2 text-start"
        :aria-expanded="showModel"
        aria-controls="sakubun-model"
        @click="showModel = !showModel"
      >
        <AppIcon name="book" class="text-primary size-5 shrink-0" aria-hidden="true" />
        <span class="min-w-0 flex-1 text-lg font-bold">{{
          showModel ? 'Model metni gizle' : 'Model metni göster'
        }}</span>
        <AppIcon name="chevron-down"
          class="size-5 shrink-0 transition-transform motion-reduce:transition-none"
          :class="showModel ? 'rotate-180' : ''"
          aria-hidden="true"
        />
      </button>
      <p v-if="!showModel" class="text-ink-soft text-sm">Önce kendin yaz; sonra karşılaştır.</p>
      <div v-if="showModel" id="sakubun-model" class="mt-2">
        <JpText v-if="s.model_essay.theme" :text="s.model_essay.theme" as="p" class="font-bold" />
        <JpText v-for="(p, i) in modelParas" :key="i" :text="p" as="p" class="text-jp-body mt-2 indent-[1em]" />
        <p class="text-ink-soft mt-2 text-xs tabular-nums">{{ modelChars }} karakter (boşluklar hariç)</p>
        <p v-if="s.model_essay.note_tr" class="text-ink-soft mt-1 text-sm">{{ s.model_essay.note_tr }}</p>
      </div>
    </BaseCard>

    <!-- Past attempts -->
    <details v-if="attempts.length" class="surface rounded-card p-3">
      <summary class="cursor-pointer font-bold">Önceki denemeler ({{ attempts.length }})</summary>
      <ul class="mt-2 grid gap-2">
        <li v-for="a in attempts" :key="a.at" class="bg-muted rounded-control min-w-0 px-3 py-2">
          <p class="text-ink-soft text-xs tabular-nums">
            {{ when(a.at) }} · {{ a.chars }} karakter · {{ a.minutes }} dk
          </p>
          <JpText v-if="a.theme" :text="themeText(a.theme)" as="p" class="text-sm font-bold" />
          <p class="jp mt-1 text-[15px] whitespace-pre-wrap" lang="ja">{{ a.text }}</p>
        </li>
      </ul>
    </details>
  </section>
</template>
