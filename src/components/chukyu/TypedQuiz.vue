<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, toRefs, watch } from 'vue'
import { BaseButton, BaseCard } from 'rei-kit'

import * as engine from '@/engine/mastery'
import { accuracy, addAttempt, groupMisses, loadHistory, loadRun, saveRun, type Attempt, type Miss } from '@/lib/quiz-store'
import { notation, plain } from '@/lib/ruby'
import { isAccepted, orderRight, type TypedItem } from '@/pages/chukyu1/lib'
import MissList from '@/components/MissList.vue'
import LeaveTestSheet from '@/components/LeaveTestSheet.vue'
import { useQuizLeaveGuard } from '@/lib/test-route'
import QuizResults from '@/components/QuizResults.vue'
import AppIcon from '@/components/AppIcon.vue'

/**
 * The questions MasteryQuiz cannot ask — a typed answer, pieces put in order,
 * or "say it, then check yourself" — run by the same mastery rules
 * (engine/mastery.ts): each item until it is right twice, a miss comes back
 * two questions later. It looks like MasteryQuiz and saves its finished runs
 * into the same history, so the dashboard counts them too.
 *
 * The order is the caller's: items it puts first (the mistakes) come first.
 * Like MasteryQuiz, the run is saved after every answer (same format, same
 * key) and a reload resumes on the same question.
 */

const { items, storageKey } = defineProps<{ items: readonly TypedItem[]; storageKey?: string }>()
const emit = defineEmits<{
  /** The first answer to each item in this run, and the run's totals. */
  finish: [results: { id: string; ok: boolean }[], totals: { tries: number; wrong: number }]
}>()
defineSlots<{ actions?: () => unknown }>()

const run = reactive(engine.emptyState<string>()) as engine.RunState<string>
const { counts, current, tries, wrong, misses } = toRefs(run)
const byId = computed(() => new Map(items.map((x) => [x.id, x])))
const item = computed(() => (current.value === null ? null : (byId.value.get(current.value) ?? null)))
const first = new Map<string, boolean>()
const finished = ref(false)
/** Leaving a run with answers in it asks first (test-route.ts). */
const leaveGuard = useQuizLeaveGuard(() => !finished.value && engine.started(run))

/* The answer being made: typed text, or the pieces placed so far (indexes into `shuffled`). */
const typed = ref('')
const placed = ref<number[]>([])
const shuffled = ref<string[]>([])
const revealed = ref(false)
/** null while answering; then whether it counts as right (the learner may overrule a strict check). */
const verdict = ref<boolean | null>(null)
const overruled = ref(false)
const input = ref<HTMLInputElement | null>(null)
const panel = ref<HTMLElement | null>(null)

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const rng = Math.random
const label = (id: string) => {
  const x = byId.value.get(id)
  return x ? plain(x.prompt).slice(0, 60) : id
}

function start() {
  engine.reset(run, items.map((x) => x.id), rng)
  // Keep the caller's order (mistakes first) instead of the engine's shuffle.
  run.queue = items.map((x) => x.id)
  first.clear()
  finished.value = false
  lastAttempt.value = null
  show()
}
function show() {
  const ok = engine.next(run, () => ({ prompt: '', options: ['✓', '✗'], answer: 0 }), rng)
  if (!ok) return finish()
  prepare()
  persist()
}
/** Clears the answer area for the current item. */
function prepare() {
  typed.value = ''
  placed.value = []
  revealed.value = false
  verdict.value = null
  overruled.value = false
  const x = item.value
  shuffled.value = x?.mode === 'order' ? engine.shuffleWith(x.pieces ?? [], rng) : []
  if (x?.mode === 'type') nextTick(() => input.value?.focus({ preventScroll: true }))
}

/* ── Saved run: the same store and format as MasteryQuiz ── */
function persist() {
  if (!storageKey || finished.value) return
  saveRun<string>(storageKey, {
    pool: items.map((x) => x.id),
    queue: [...run.queue],
    counts: [...run.counts],
    current: run.current,
    question: run.question,
    order: [...run.order],
    picked: null,
    tries: run.tries,
    wrong: run.wrong,
    misses: [...run.misses],
    retry: [...run.retry],
    streak: run.streak,
    best: run.best,
    at: new Date().toISOString(),
  })
}
/** The saved run, if it belongs to this same set of items. */
function resume(): boolean {
  if (!storageKey) return false
  const s = loadRun<string>(storageKey)
  const ids = items.map((x) => x.id)
  if (!s || s.current === null || s.pool.length !== ids.length || !s.pool.every((k) => ids.includes(k))) return false
  if (!s.misses.every(([, m]) => typeof m === 'object')) return false
  run.queue = s.queue
  run.counts = new Map(s.counts)
  run.current = s.current
  run.question = s.question as engine.RunState<string>['question']
  run.order = s.order
  run.picked = null
  run.tries = s.tries
  run.wrong = s.wrong
  run.misses = new Map(s.misses as [string, Miss][])
  run.retry = new Map((s.retry ?? []) as [string, engine.Retry][])
  run.streak = s.streak ?? 0
  run.best = s.best ?? 0
  first.clear()
  finished.value = false
  lastAttempt.value = null
  prepare()
  return true
}
function begin() {
  if (!resume()) start()
}

/* ── Answering ── */
const remaining = computed(() => shuffled.value.map((_, i) => i).filter((i) => !placed.value.includes(i)))
function place(i: number) {
  if (verdict.value === null) placed.value = [...placed.value, i]
}
function unplace(pos: number) {
  if (verdict.value === null) placed.value = placed.value.filter((_, k) => k !== pos)
}
const canCheck = computed(() => {
  const x = item.value
  if (!x || verdict.value !== null) return false
  if (x.mode === 'type') return typed.value.trim().length > 0
  if (x.mode === 'order') return remaining.value.length === 0
  return false
})
function check() {
  const x = item.value
  if (!x || !canCheck.value) return
  verdict.value =
    x.mode === 'type'
      ? isAccepted(typed.value, x.answer, x.accepted)
      : orderRight(
          placed.value.map((i) => plain(shuffled.value[i]!)),
          x.answer,
        )
  revealIn()
}
function selfMark(ok: boolean) {
  verdict.value = ok
  revealIn()
}
function revealIn() {
  requestAnimationFrame(() =>
    panel.value?.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }),
  )
}
/** A strict check said no, but the learner's form was right (another spelling, kana for kanji …). */
function overrule() {
  verdict.value = true
  overruled.value = true
}
function proceed() {
  const x = item.value
  if (!x || verdict.value === null) return
  if (!first.has(x.id)) first.set(x.id, verdict.value)
  engine.answer(run, verdict.value ? 0 : 1, rng, label)
  show()
  if (!finished.value && typeof window !== 'undefined') window.scrollTo({ top: 0 })
}

/* ── End ── */
const lastAttempt = ref<Attempt | null>(null)
const pastRuns = ref<Attempt[]>([])
const lastMisses = ref<Miss[]>([])
const showDetail = ref(false)
function finish() {
  finished.value = true
  if (storageKey) saveRun(storageKey, null)
  lastMisses.value = [...misses.value.values()]
  const attempt: Attempt = { at: new Date().toISOString(), tries: tries.value, wrong: wrong.value, misses: lastMisses.value }
  lastAttempt.value = attempt
  if (storageKey) {
    addAttempt(storageKey, attempt)
    const h = loadHistory(storageKey)
    pastRuns.value = h.length && h[h.length - 1]!.at === attempt.at ? h : [...h, attempt]
  } else pastRuns.value = [attempt]
  emit(
    'finish',
    // After a resume the first answers of earlier questions are gone: an
    // item never missed in this run counts as right the first time.
    items.map((x) => ({ id: x.id, ok: first.get(x.id) ?? !misses.value.has(label(x.id)) })),
    { tries: tries.value, wrong: wrong.value },
  )
}

onMounted(begin)
watch(
  () => items.map((x) => x.id).join('|'),
  () => begin(),
)
defineExpose({ start })

const total = computed(() => items.length)
const prog = computed(() => engine.progress(run, total.value))
const count = computed(() => (current.value === null ? 0 : (counts.value.get(current.value) ?? 0)))
const segClass = (k: string) => {
  const c = counts.value.get(k) ?? 0
  return c >= 2 ? 'bg-positive quiz-seg-edge' : c === 1 ? 'quiz-seg-half quiz-seg-edge' : 'bg-hair'
}
const answers = computed(() => {
  const x = item.value
  if (!x) return []
  const seen = new Set<string>()
  return [x.answer, ...(x.accepted ?? [])].filter((a) => {
    const k = plain(a)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
})
</script>

<template>
  <div class="test-open flex flex-col gap-4" :class="{ 'quiz-running': !finished && item }">
    <template v-if="!finished && item">
      <div>
        <div class="flex items-end" :class="items.length > 40 ? 'gap-px' : 'gap-1'" role="img" :aria-label="`${prog.percent}%`">
          <span
            v-for="x in items"
            :key="x.id"
            class="quiz-seg h-2.5 flex-1 rounded-full"
            :class="[segClass(x.id), x.id === current ? 'ring-primary ring-2 ring-offset-1 ring-offset-[var(--color-canvas)]' : '']"
          />
        </div>
        <p class="text-ink-soft mt-1.5 text-sm">
          Öğrenilen <b class="text-ink">{{ prog.done }}/{{ total }}</b> · {{ prog.percent }}% ·
          <span class="inline-flex items-center gap-0.5" :class="wrong ? 'text-negative' : ''"
            ><AppIcon name="x" class="size-3.5" aria-hidden="true" />{{ wrong }}</span
          >
        </p>
      </div>

      <BaseCard class="test-card">
        <div class="text-ink-soft flex items-center gap-2 text-sm">
          <span v-if="item.kind" v-html="notation(item.kind)" />
          <span
            v-if="item.inferred"
            class="bg-warning/15 text-ink-warning rounded-full px-2 py-0.5 text-xs font-semibold"
            title="Fotoğraftaki boşluk için en olası cevap; öğretmenin anahtarından farklı olabilir."
            >tahmini cevap</span
          >
          <span class="ms-auto flex gap-1" :aria-label="`${count}/2`">
            <span
              v-for="n in 2"
              :key="`${n}-${count >= n}`"
              class="border-positive size-3 rounded-full border-2"
              :class="count >= n ? 'bg-positive quiz-pop' : ''"
            />
          </span>
        </div>
        <p
          class="jp my-3"
          :class="plain(item.prompt).length <= 6 ? 'py-2 text-center text-[3rem] leading-tight' : 'text-[1.35rem] leading-[2.2]'"
          lang="ja"
          v-html="notation(item.prompt)"
        />

        <!-- Typed answer -->
        <form v-if="item.mode === 'type'" class="grid gap-2.5" @submit.prevent="check">
          <label class="sr-only" for="typed-answer">Cevabın</label>
          <input
            id="typed-answer"
            ref="input"
            v-model="typed"
            lang="ja"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="done"
            placeholder="Cevabını yaz…"
            class="control focus-ring rounded-control jp min-h-12 w-full px-3 py-2 text-[1.3rem] [--control-border-width:2px]"
            :class="verdict === true ? 'opt-hit' : verdict === false ? 'opt-miss' : ''"
            :readonly="verdict !== null"
          />
          <BaseButton v-if="verdict === null" type="submit" block :disabled="!canCheck">Kontrol et</BaseButton>
        </form>

        <!-- Tap the pieces into order -->
        <div v-else-if="item.mode === 'order'" class="grid gap-3">
          <div
            class="rounded-control border-hair flex min-h-14 flex-wrap items-center gap-2 border-2 border-dashed p-2"
            :class="verdict === true ? 'opt-hit' : verdict === false ? 'opt-miss' : ''"
            aria-label="Senin sıran"
          >
            <span v-if="!placed.length" class="text-ink-soft px-1 text-sm">Parçalara sırayla dokun…</span>
            <button
              v-for="(i, pos) in placed"
              :key="`p${i}`"
              type="button"
              class="control focus-ring rounded-control press jp px-2.5 py-1 text-lg leading-[2]"
              :disabled="verdict !== null"
              :aria-label="`${pos + 1}. parça, geri al`"
              @click="unplace(pos)"
            >
              <span class="text-ink-soft me-1 font-sans text-xs">{{ pos + 1 }}</span
              ><span v-html="notation(shuffled[i]!)" />
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="i in remaining"
              :key="`r${i}`"
              type="button"
              class="control focus-ring rounded-control press jp px-2.5 py-1 text-lg leading-[2] [--control-border-width:2px]"
              @click="place(i)"
              v-html="notation(shuffled[i]!)"
            />
          </div>
          <div v-if="verdict === null" class="flex gap-3">
            <BaseButton variant="secondary" class="flex-1" :disabled="!placed.length" @click="placed = []"
              ><AppIcon name="rotate-ccw" class="size-4" aria-hidden="true" /> Sıfırla</BaseButton
            >
            <BaseButton class="flex-1" :disabled="!canCheck" @click="check">Kontrol et</BaseButton>
          </div>
        </div>

        <!-- Say it, then check yourself -->
        <div v-else class="grid gap-3">
          <p class="text-ink-soft text-sm">Önce cevabı kendin söyle ya da yaz, sonra aç ve kendini değerlendir.</p>
          <BaseButton v-if="!revealed" block variant="secondary" @click="revealed = true"
            ><AppIcon name="eye" class="size-4" aria-hidden="true" /> Cevabı göster</BaseButton
          >
          <template v-else>
            <p class="bg-muted rounded-control jp px-3 py-2 text-lg leading-[2.1]" lang="ja" v-html="notation(item.answer)" />
            <div v-if="verdict === null" class="grid grid-cols-2 gap-3">
              <BaseButton variant="secondary" @click="selfMark(false)"><AppIcon name="x" class="size-4" aria-hidden="true" /> Bilemedim</BaseButton>
              <BaseButton @click="selfMark(true)"><AppIcon name="check" class="size-4" aria-hidden="true" /> Bildim</BaseButton>
            </div>
          </template>
        </div>
      </BaseCard>

      <!-- Verdict and the way on, right under the question (MasteryQuiz's bar). -->
      <div
        v-if="verdict !== null"
        ref="panel"
        :key="tries"
        class="quiz-in bg-surface border-hair rounded-card relative -mt-2 scroll-mb-12 border border-s-4 p-3"
        :class="verdict ? 'border-s-positive' : 'border-s-negative'"
      >
        <p class="mb-2 flex items-center gap-1.5 font-bold" :class="verdict ? 'text-ink-positive' : 'text-negative'" role="status">
          <AppIcon :name="verdict ? (count >= 1 ? 'party' : 'check') : 'x'" class="size-5 shrink-0" aria-hidden="true" />
          <span v-if="verdict">{{ overruled ? 'Doğru sayıldı' : 'Doğru!' }}</span>
          <span v-else>Yanlış — bu soru birazdan tekrar gelecek.</span>
        </p>
        <div v-if="item.mode !== 'self'" class="mb-2.5">
          <p class="text-ink-soft text-xs">{{ answers.length > 1 ? 'Kabul edilen cevaplar' : 'Doğru cevap' }}</p>
          <ul class="grid gap-0.5">
            <li v-for="a in answers" :key="a" class="jp text-lg leading-[2]" lang="ja" v-html="notation(a)" />
          </ul>
        </div>
        <p v-if="item.note" class="mb-2.5 text-[15px]" v-html="notation(item.note)" />
        <div class="flex gap-3">
          <BaseButton
            v-if="verdict === false && item.mode === 'type'"
            variant="ghost"
            class="flex-1 whitespace-nowrap"
            @click="overrule"
            ><AppIcon name="undo-2" class="size-4" aria-hidden="true" /> Benimki de doğru</BaseButton
          >
          <BaseButton class="flex-1 whitespace-nowrap" @click="proceed">Sonraki soru →</BaseButton>
        </div>
      </div>
    </template>

    <div v-else-if="finished" class="py-10 text-center">
      <QuizResults v-if="lastAttempt" :history="pastRuns" :current="lastAttempt" />
      <h2 class="mt-4 text-lg font-bold">Bitti — hepsi iki kez doğru!</h2>
      <dl class="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2">
        <div class="surface rounded-card px-2 py-3">
          <dd class="text-2xl font-bold">%{{ accuracy({ tries, wrong }) }}</dd>
          <dt class="text-ink-soft text-xs">isabet (doğru/cevap)</dt>
        </div>
        <div class="surface rounded-card px-2 py-3">
          <dd class="text-2xl font-bold" :class="wrong ? 'text-negative' : 'text-ink-positive'">{{ wrong }}</dd>
          <dt class="text-ink-soft text-xs">hata</dt>
        </div>
      </dl>
      <div v-if="lastMisses.length" class="mx-auto mt-4 max-w-md text-start">
        <BaseButton variant="ghost" block :aria-expanded="showDetail" @click="showDetail = !showDetail"
          ><AppIcon name="circle-x" class="text-negative size-4" aria-hidden="true" /> Ayrıntı {{ showDetail ? '▴' : '▾' }}</BaseButton
        >
        <BaseCard v-if="showDetail" class="mt-2">
          <MissList :groups="groupMisses(lastMisses, Infinity)" />
        </BaseCard>
      </div>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <BaseButton variant="secondary" @click="start">Yeniden</BaseButton>
        <slot name="actions" />
      </div>
    </div>
    <LeaveTestSheet :open="leaveGuard.asking.value" @leave="leaveGuard.leave" @stay="leaveGuard.stay" />
  </div>
</template>
