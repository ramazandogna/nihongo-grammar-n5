<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { BaseButton, BaseCard, ProgressBar, SegmentedControl } from 'rei-kit'

import JpText from '@/components/JpText.vue'
import { bumpRehearsal, getProgress, progressTick, setExamField } from '@/pages/chukyu1/lib'
import { notation, plain } from '@/lib/ruby'
import { logSession } from '@/lib/study-log'
import { requestSync } from '@/lib/sync'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The 16 Dec speech prep: the speech as a teleprompter (Japanese large,
 * romaji and Turkish opened per line or for all), a 3-minute timer that runs
 * on timestamps, a rehearsal counter, a cloze mode for memorising (every Nth
 * word, or the key grammar, hidden), the key grammar as cards, and a note
 * area for what the teacher adds later.
 */
const { speech } = defineProps<{ speech: any }>()

const EXAM = 'speech_jikan'
const NOTE_KEY = 'nihongo-chukyu1:speech-note'

interface SpeechLine {
  n: number
  section?: string
  jp: string
  romaji?: string
  tr?: string
}
interface Grammar {
  pattern: string
  example: string
}
const sp = computed(
  () =>
    (speech ?? {}) as {
      theme?: string
      time_limit_sec?: number
      estimated_duration_sec?: [number, number]
      speaker?: string
      lines?: SpeechLine[]
      key_grammar?: Grammar[]
      practice_modes_tr?: string[]
      update_note_tr?: string
    },
)
const lines = computed(() => sp.value.lines ?? [])
const grammar = computed(() => sp.value.key_grammar ?? [])
const LIMIT = computed(() => (sp.value.time_limit_sec ?? 180) * 1000)

const SECTION: Record<string, string> = {
  intro: 'Giriş',
  routine: 'Günlük düzen',
  keep: 'Sürdürmek istediğim',
  change: 'Değiştirmek istediğim',
  closing: 'Kapanış',
}
const fmt = (ms: number) => {
  const t = Math.round(Math.abs(ms) / 1000)
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

/* ── Timer (timestamps, so a hidden tab keeps time) ────────────────────── */
const acc = ref(0)
const startedAt = ref<number | null>(null)
const now = ref(Date.now())
const running = computed(() => startedAt.value !== null)
const elapsed = computed(() => acc.value + (startedAt.value !== null ? Math.max(0, now.value - startedAt.value) : 0))
const left = computed(() => LIMIT.value - elapsed.value)
const over = computed(() => left.value < 0)
const est = computed(() => sp.value.estimated_duration_sec)
let tick: ReturnType<typeof setInterval> | undefined
const onVis = () => (now.value = Date.now())
onMounted(() => {
  tick = setInterval(() => (now.value = Date.now()), 250)
  document.addEventListener('visibilitychange', onVis)
})
onBeforeUnmount(() => {
  clearInterval(tick)
  document.removeEventListener('visibilitychange', onVis)
  saveNote()
})
function start() {
  if (running.value) return
  startedAt.value = Date.now()
  now.value = Date.now()
}
function pause() {
  if (startedAt.value === null) return
  acc.value += Date.now() - startedAt.value
  startedAt.value = null
}
function resetTimer() {
  acc.value = 0
  startedAt.value = null
}

/* ── Rehearsals ────────────────────────────────────────────────────────── */
const exam = computed(() => {
  void progressTick.value
  return getProgress().per_exam[EXAM]
})
const rehearsals = computed(() => exam.value?.speech_rehearsals ?? 0)
const lastSec = computed(() => (typeof exam.value?.last_speech_sec === 'number' ? exam.value.last_speech_sec : null))
const doneMsg = ref('')
function finishRehearsal() {
  pause()
  const ms = elapsed.value
  const minutes = Math.max(1, Math.round(ms / 60000))
  bumpRehearsal(EXAM, 'speech', minutes)
  if (ms > 0) setExamField(EXAM, 'last_speech_sec', Math.round(ms / 1000))
  logSession({ kind: 'speech', exam: EXAM, minutes })
  doneMsg.value = ms
    ? `Prova kaydedildi: ${fmt(ms)}${ms > LIMIT.value ? ' — süreyi aştın, kısalt.' : ''}`
    : 'Prova kaydedildi.'
  resetTimer()
  cur.value = 0
}

/* ── Teleprompter ──────────────────────────────────────────────────────── */
const cur = ref(0)
const allRomaji = ref(false)
const allTr = ref(false)
/** Lines whose romaji + Turkish are open on their own. */
const openLines = ref<Set<number>>(new Set())
const isOpen = (i: number) => openLines.value.has(i)
function toggleLine(i: number) {
  const s = new Set(openLines.value)
  if (s.has(i)) s.delete(i)
  else s.add(i)
  openLines.value = s
}
const listEl = ref<HTMLElement | null>(null)
const reduceMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
async function go(i: number) {
  cur.value = Math.max(0, Math.min(lines.value.length - 1, i))
  await nextTick()
  listEl.value
    ?.querySelector<HTMLElement>(`[data-line="${cur.value}"]`)
    ?.scrollIntoView({ block: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' })
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault()
    go(cur.value + 1)
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault()
    go(cur.value - 1)
  }
}

/* ── Cloze ─────────────────────────────────────────────────────────────── */
type Mode = 'full' | 'nth' | 'grammar'
const mode = ref<Mode>('full')
const modeOptions = [
  { value: 'full' as Mode, label: 'Tam metin' },
  { value: 'nth' as Mode, label: 'Boşluklu' },
  { value: 'grammar' as Mode, label: 'Dilbilgisi' },
]
const nth = ref(3)
const nthOptions = [2, 3, 4].map((n) => ({ value: n, label: `Her ${n}. kelime` }))
const revealed = ref<Set<string>>(new Set())
watch([mode, nth], () => (revealed.value = new Set()))

interface Unit {
  src: string
  start: number
  len: number
}
/** A line's notation cut into units: one ruby group or one character each, with its place in the plain text. */
function units(s: string): Unit[] {
  const out: Unit[] = []
  let pos = 0
  for (const m of s.matchAll(/\{([^|}]+)\|[^}]+\}|[\s\S]/gu)) {
    const base = m[1] ?? m[0]
    const len = [...base].length
    out.push({ src: m[0], start: pos, len })
    pos += len
  }
  return out
}
/** Word spans [start, end) in characters of the plain text. */
function words(text: string): [number, number][] {
  const chars = [...text]
  const Seg = (
    Intl as unknown as {
      Segmenter?: new (
        l: string,
        o: { granularity: string },
      ) => { segment(t: string): Iterable<{ segment: string; index: number; isWordLike?: boolean }> }
    }
  ).Segmenter
  const out: [number, number][] = []
  if (Seg) {
    // index is in UTF-16 units; convert to code points.
    const cpAt = (u: number) => [...text.slice(0, u)].length
    for (const x of new Seg('ja', { granularity: 'word' }).segment(text)) {
      if (!x.isWordLike) continue
      const a = cpAt(x.index)
      out.push([a, a + [...x.segment].length])
    }
    return out
  }
  // No segmenter: chunks between punctuation.
  let a = -1
  chars.forEach((c, i) => {
    const p = /[\s、。，．,.!?！？・「」]/.test(c)
    if (!p && a < 0) a = i
    if (p && a >= 0) {
      out.push([a, i])
      a = -1
    }
  })
  if (a >= 0) out.push([a, chars.length])
  return out
}
/** Character mask for the key-grammar mode: the pattern's own pieces inside each example. */
function grammarMask(text: string, mask: number[]) {
  let id = 0
  for (const g of grammar.value) {
    const ex = plain(g.example)
    const at = text.indexOf(ex)
    if (at < 0) continue
    const cpStart = [...text.slice(0, at)].length
    const exChars = [...ex]
    const parts = plain(g.pattern)
      .replace(/（[^）]*）|\([^)]*\)/g, '')
      .split('〜')
      .map((p) => p.trim())
      .filter(Boolean)
    let from = 0
    let hit = false
    for (const p of parts) {
      const i = ex.indexOf(p, from)
      if (i < 0) continue
      const s = [...ex.slice(0, i)].length
      for (let k = 0; k < [...p].length; k++) mask[cpStart + s + k] = id
      from = i + p.length
      hit = true
      id++
    }
    if (!hit) {
      for (let k = 0; k < exChars.length; k++) mask[cpStart + k] = id
      id++
    }
  }
}

interface Piece {
  html: string
  blank: number
  len: number
}
/** A line as visible pieces and blanks, for the current mode. */
function pieces(jp: string): Piece[] {
  const us = units(jp)
  if (mode.value === 'full') return [{ html: notation(jp), blank: -1, len: 0 }]
  const text = us.map((u) => (u.src.startsWith('{') ? u.src.replace(/^\{([^|}]+)\|.*$/, '$1') : u.src)).join('')
  const mask: number[] = Array.from({ length: [...text].length }, () => -1)
  if (mode.value === 'nth') {
    words(text).forEach(([a, b], wi) => {
      if (wi % nth.value !== nth.value - 1) return
      for (let k = a; k < b; k++) mask[k] = wi
    })
  } else grammarMask(text, mask)
  const out: Piece[] = []
  for (const u of us) {
    let b = -1
    for (let k = u.start; k < u.start + u.len; k++)
      if ((mask[k] ?? -1) >= 0) {
        b = mask[k]!
        break
      }
    const last = out[out.length - 1]
    if (last && last.blank === b) {
      last.html += u.src
      last.len += u.len
    } else out.push({ html: u.src, blank: b, len: u.len })
  }
  return out.map((p) => ({ ...p, html: notation(p.html) }))
}
const rendered = computed(() => lines.value.map((l) => pieces(l.jp)))
const blankCount = computed(() => rendered.value.reduce((a, ps) => a + ps.filter((p) => p.blank >= 0).length, 0))
const reveal = (i: number, b: number) => (revealed.value = new Set(revealed.value).add(`${i}-${b}`))
const isRevealed = (i: number, b: number) => revealed.value.has(`${i}-${b}`)
function revealAll() {
  const s = new Set<string>()
  rendered.value.forEach((ps, i) => ps.forEach((p) => p.blank >= 0 && s.add(`${i}-${p.blank}`)))
  revealed.value = s
}

/* ── Teacher notes ─────────────────────────────────────────────────────── */
const note = ref('')
const noteState = ref<'idle' | 'saved' | 'failed'>('idle')
onMounted(() => {
  try {
    note.value = localStorage.getItem(NOTE_KEY) ?? ''
  } catch {
    note.value = ''
  }
})
function saveNote() {
  try {
    if (note.value.trim()) localStorage.setItem(NOTE_KEY, note.value)
    else localStorage.removeItem(NOTE_KEY)
    noteState.value = 'saved'
    requestSync()
  } catch {
    noteState.value = 'failed'
  }
}
let noteT: ReturnType<typeof setTimeout> | undefined
watch(note, () => {
  noteState.value = 'idle'
  clearTimeout(noteT)
  noteT = setTimeout(saveNote, 600)
})
</script>

<template>
  <section class="grid min-w-0 gap-4">
    <!-- Timer + rehearsals -->
    <BaseCard class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <AppIcon name="timer" class="text-ink-soft size-5" aria-hidden="true" />
        <span
          class="text-3xl font-bold tabular-nums"
          :class="over ? 'text-negative' : est && elapsed > est[1] * 1000 ? 'text-ink-warning' : ''"
          role="timer"
          :aria-label="over ? `Süre aşıldı: ${fmt(left)}` : `Kalan ${fmt(left)}`"
          >{{ over ? '+' : '' }}{{ fmt(left) }}</span
        >
        <span class="text-ink-soft text-sm">/ {{ fmt(LIMIT) }}</span>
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
      <ProgressBar class="mt-2" size="sm" :value="Math.min(elapsed, LIMIT)" :max="LIMIT" label="Konuşma süresi" />
      <p class="text-ink-soft mt-1 text-xs tabular-nums">
        Geçen {{ fmt(elapsed)
        }}<template v-if="est"> · metin yaklaşık {{ fmt(est[0] * 1000) }}–{{ fmt(est[1] * 1000) }} sürer</template>
      </p>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <span class="text-sm">
          Prova: <b class="tabular-nums">{{ rehearsals }}</b>
          <template v-if="lastSec !== null">
            · son: <span class="tabular-nums">{{ fmt(lastSec * 1000) }}</span></template
          >
        </span>
        <BaseButton class="ms-auto" size="sm" variant="positive" @click="finishRehearsal">
          <AppIcon name="check" class="size-4" aria-hidden="true" /> Provayı bitir (+1)
        </BaseButton>
      </div>
      <p v-if="doneMsg" role="status" class="text-ink-positive mt-2 text-sm font-semibold">{{ doneMsg }}</p>
    </BaseCard>

    <!-- Teleprompter -->
    <BaseCard class="min-w-0">
      <div class="flex flex-wrap items-baseline gap-2">
        <JpText v-if="sp.theme" :text="`「${sp.theme}」`" as="h3" class="min-w-0 flex-1 text-lg font-bold" />
        <span v-if="sp.speaker" class="text-ink-soft text-sm">{{ sp.speaker }}</span>
      </div>

      <div class="mt-3 grid gap-2">
        <SegmentedControl class="seg" v-model="mode" :options="modeOptions" />
        <SegmentedControl class="seg" v-if="mode === 'nth'" v-model="nth" :options="nthOptions" />
        <div class="flex flex-wrap gap-2">
          <BaseButton
            size="sm"
            :variant="allRomaji ? 'primary' : 'secondary'"
            :aria-pressed="allRomaji"
            @click="allRomaji = !allRomaji"
          >
            Romaji
          </BaseButton>
          <BaseButton
            size="sm"
            :variant="allTr ? 'primary' : 'secondary'"
            :aria-pressed="allTr"
            @click="allTr = !allTr"
          >
            Türkçe
          </BaseButton>
          <template v-if="mode !== 'full' && blankCount">
            <BaseButton size="sm" variant="ghost" class="ms-auto" @click="revealAll">
              <AppIcon name="eye" class="size-4" aria-hidden="true" /> Tümünü aç
            </BaseButton>
            <BaseButton size="sm" variant="ghost" @click="revealed = new Set()">
              <AppIcon name="eye-off" class="size-4" aria-hidden="true" /> Gizle
            </BaseButton>
          </template>
        </div>
      </div>

      <ol
        ref="listEl"
        class="mt-4 grid gap-2"
        tabindex="0"
        aria-label="Konuşma metni; ok tuşlarıyla satır değiştir"
        @keydown="onKey"
      >
        <li
          v-for="(l, i) in lines"
          :key="l.n"
          :data-line="i"
          class="tp-line rounded-card min-w-0 px-3 py-2"
          :class="cur === i ? 'bg-muted border-primary border-s-4' : 'tp-dim border-s-4 border-transparent'"
          :aria-current="cur === i ? 'step' : undefined"
          @click="cur = i"
        >
          <div class="flex items-center gap-2">
            <span class="text-ink-soft text-xs font-semibold tabular-nums">{{ l.n }}</span>
            <span
              v-if="l.section && (i === 0 || lines[i - 1]?.section !== l.section)"
              class="text-primary text-xs font-semibold"
            >
              {{ SECTION[l.section] ?? l.section }}
            </span>
            <button
              v-if="l.romaji || l.tr"
              type="button"
              class="focus-ring text-ink-soft hover:text-ink rounded-control ms-auto -me-2 grid size-9 place-items-center"
              :aria-expanded="isOpen(i)"
              :aria-label="isOpen(i) ? 'Romaji ve Türkçeyi kapat' : 'Romaji ve Türkçeyi aç'"
              @click.stop="toggleLine(i)"
            >
              <AppIcon name="chevron-down"
                class="size-5 transition-transform motion-reduce:transition-none"
                :class="isOpen(i) ? 'rotate-180' : ''"
                aria-hidden="true"
              />
            </button>
          </div>
          <p class="jp text-jp-lead" lang="ja">
            <template v-for="(p, k) in rendered[i]" :key="k">
              <span v-if="p.blank < 0" v-html="p.html" />
              <span v-else-if="isRevealed(i, p.blank)" class="tp-revealed text-primary" v-html="p.html" />
              <button
                v-else
                type="button"
                class="tp-blank focus-ring rounded-cell"
                :style="{ minWidth: `${Math.min(6, Math.max(1.5, p.len))}em` }"
                :aria-label="`Boşluk (${p.len} karakter), açmak için dokun`"
                @click.stop="reveal(i, p.blank)"
              >
                <span aria-hidden="true">?</span>
              </button>
            </template>
          </p>
          <p v-if="l.romaji && (allRomaji || isOpen(i))" class="text-ink-soft mt-1 text-[15px] italic">
            {{ l.romaji }}
          </p>
          <p v-if="l.tr && (allTr || isOpen(i))" class="mt-1 text-[15px]">{{ l.tr }}</p>
        </li>
      </ol>
      <div class="mt-3 flex items-center gap-2">
        <BaseButton variant="secondary" :disabled="cur === 0" aria-label="Önceki satır" @click="go(cur - 1)">
          <AppIcon name="chevron-left" class="size-4" aria-hidden="true" /> Önceki
        </BaseButton>
        <span class="text-ink-soft min-w-0 flex-1 text-center text-sm tabular-nums"
          >{{ cur + 1 }}/{{ lines.length }}</span
        >
        <BaseButton :disabled="cur >= lines.length - 1" aria-label="Sonraki satır" @click="go(cur + 1)">
          Sonraki <AppIcon name="chevron-right" class="size-4" aria-hidden="true" />
        </BaseButton>
      </div>
      <ul v-if="sp.practice_modes_tr?.length" class="text-ink-soft mt-3 grid list-disc gap-0.5 ps-5 text-sm">
        <li v-for="(m, i) in sp.practice_modes_tr" :key="i">{{ m }}</li>
      </ul>
    </BaseCard>

    <!-- Key grammar -->
    <BaseCard v-if="grammar.length" class="min-w-0">
      <h3 class="text-lg font-bold">Anahtar dilbilgisi</h3>
      <ul class="mt-3 grid grid-cols-2 gap-2">
        <li v-for="g in grammar" :key="g.pattern" class="bg-muted rounded-control min-w-0 px-3 py-2">
          <JpText :text="g.pattern" as="p" class="text-primary text-lg font-bold" />
          <JpText :text="g.example" as="p" class="text-[15px] leading-[2]" />
        </li>
      </ul>
    </BaseCard>

    <!-- Teacher notes -->
    <BaseCard class="min-w-0">
      <h3 class="flex items-center gap-2 text-lg font-bold">
        <AppIcon name="notebook-pen" class="text-primary size-5" aria-hidden="true" /> Öğretmenden yeni bilgi
      </h3>
      <p v-if="sp.update_note_tr" class="text-ink-soft mt-1 text-sm">{{ sp.update_note_tr }}</p>
      <label for="speech-note" class="sr-only">Öğretmenin söyledikleri</label>
      <textarea
        id="speech-note"
        v-model="note"
        rows="5"
        class="border-hair bg-surface text-ink rounded-control focus-ring mt-2 block w-full resize-y border p-3 text-[16px]"
        placeholder="Süre, değerlendirme ölçütleri, sıra, eklenmesi istenen konular…"
        @blur="saveNote"
      />
      <p class="text-ink-soft mt-1 text-xs" aria-live="polite">
        <template v-if="noteState === 'saved'">Kaydedildi.</template>
        <template v-else-if="noteState === 'failed'">Kaydedilemedi (tarayıcı depolaması dolu ya da kapalı).</template>
      </p>
    </BaseCard>
  </section>
</template>

<style scoped>
.tp-dim {
  opacity: 0.6;
}
.tp-line {
  cursor: pointer;
}
.tp-blank {
  display: inline-block;
  vertical-align: baseline;
  margin-inline: 0.1em;
  border-bottom: 2px solid var(--color-primary);
  background: color-mix(in oklab, var(--color-primary) 10%, transparent);
  color: var(--color-primary);
  font-size: 0.8em;
  line-height: 1.6;
  text-align: center;
}
@media (prefers-reduced-motion: no-preference) {
  .tp-line {
    transition:
      opacity var(--motion-medium) var(--ease-out-soft),
      background-color var(--motion-medium);
  }
  .tp-revealed {
    animation: veil-open var(--motion-medium) var(--ease-out-soft);
  }
}
</style>
