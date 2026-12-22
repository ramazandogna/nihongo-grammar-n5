<script setup lang="ts" generic="K extends string | number">
import { computed, onMounted, reactive, ref, toRefs, watch } from 'vue'
import { BaseButton, BaseCard, BaseSheet } from 'rei-kit'

import { usePageContext } from '@/lib/page'
import { accuracy, addAttempt, groupMisses, loadHistory, loadRun, saveRun, type Attempt, type Miss } from '@/lib/quiz-store'
import { notation, plain } from '@/lib/ruby'
import * as engine from '@/engine/mastery'
import MissList from './MissList.vue'
import LeaveTestSheet from './LeaveTestSheet.vue'
import { useQuizLeaveGuard } from '@/lib/test-route'
import QuizHistory from './QuizHistory.vue'
import QuizResults from './QuizResults.vue'
import AppIcon, { type IconName } from '@/components/AppIcon.vue'

export type { Question } from '@/engine/mastery'
type Question = engine.Question
type Retry = engine.Retry

/**
 * The one test engine of the site.
 *
 * Every item is asked until it has been answered correctly twice. A wrong
 * answer brings that exact question back two questions later, resets the
 * item's count, and after two misses cuts it to two options; a first right answer sends it a
 * few places further. Options are shuffled on every showing, so the second
 * time cannot be answered by remembering where the right one was.
 *
 * `build` is called on every showing rather than once, so a page can vary the
 * question type for the same key (kanji → meaning, word → reading …).
 *
 * With a `storageKey` the run survives leaving the page — it resumes on the
 * same question — and each finished run goes into the test's history, named
 * item by item through `label`.
 */
const { pool, build, storageKey, label } = defineProps<{
  pool: readonly K[]
  build: (key: K) => Question
  storageKey?: string
  /** How an item is named in the mistakes list (notation allowed). */
  label?: (key: K) => string
}>()
const emit = defineEmits<{ finish: [] }>()
defineSlots<{
  feedback?: (p: { item: K; correct: boolean }) => unknown
  more?: (p: { item: K }) => unknown
  actions?: () => unknown
}>()

const { t, lang } = usePageContext()
const showDetail = ref(false)

/** The run itself, driven by the pure rules in engine/mastery.ts. */
const run = reactive(engine.emptyState<K>()) as engine.RunState<K>
const { queue, counts, current, question, order, picked, tries, wrong, streak, best, misses, retry } = toRefs(run)
const rng = Math.random
const finished = ref(false)
/** Leaving a run with answers in it asks first (test-route.ts). */
const leaveGuard = useQuizLeaveGuard(() => !finished.value && engine.started(run))
/** Set for one answer: what to celebrate (re-keyed by `tries` so it replays). */
const burst = ref<'right' | 'mastered' | 'wrong' | null>(null)
const resumed = ref(false)
/** A short note at the top that fades on its own (resumed, streak milestones). */
const toast = ref('')
const toastIcon = ref<IconName>('history')
let toastTimer: ReturnType<typeof setTimeout> | undefined
function showToast(text: string, icon: IconName) {
  toast.value = text
  toastIcon.value = icon
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2600)
}
/** Bumped on every right answer from 5 in a row, to replay the flash, quake and banner. */
const flash = ref(0)
const hype = ref(0)
/** The streak just before an answer, to say what a miss broke. */
const lostStreak = ref(0)
/** 0 calm · 1 hot (5+) · 2 on fire (10+) · 3 blazing (15+). */
/** 0 calm, then one step per 5 in a row up to 6 at 30: the effects keep growing to 30. */
const heat = computed(() => Math.min(6, Math.floor(streak.value / 5)))
/** 0–1 over the first 30 answers in a row, for effects that scale smoothly. */
const fire = computed(() => Math.min(streak.value, 30) / 30)
const hypeText = computed(() =>
  [t.value.hype1, t.value.hype1, t.value.hype2, t.value.hype3, t.value.hype4, t.value.hype5, t.value.hype6][heat.value]!,
)
const showHistory = ref(false)
/** The explanation sheet, opened from the bar after answering. */
const explaining = ref(false)
const actions = ref<HTMLElement | null>(null)
/** The finished run's mistakes, kept for the end screen. */
const lastMisses = ref<Miss[]>([])
/** The finished run and the history it closes (for the results screen). */
const lastAttempt = ref<Attempt | null>(null)
const pastRuns = ref<Attempt[]>([])
const lastGroups = computed(() => groupMisses(lastMisses.value, Infinity))
function start() {
  engine.reset(run, pool, rng)
  burst.value = null
  finished.value = false
  resumed.value = false
  showHistory.value = false
  showDetail.value = false
  next()
}
function persist() {
  if (!storageKey) return
  saveRun<K>(storageKey, {
    pool: [...pool],
    queue: queue.value,
    counts: [...counts.value],
    current: current.value,
    question: question.value,
    order: order.value,
    picked: picked.value,
    tries: tries.value,
    wrong: wrong.value,
    misses: [...misses.value],
    retry: [...retry.value],
    streak: streak.value,
    best: best.value,
    at: new Date().toISOString(),
  })
}
/** The saved run, if it belongs to this same test. */
function resume(): boolean {
  if (!storageKey) return false
  const saved = loadRun<K>(storageKey)
  const same = saved && saved.pool.length === pool.length && saved.pool.every((k) => pool.includes(k))
  // Runs saved before misses were filed per question cannot be resumed.
  const filedPerQuestion = saved?.misses.every(([, m]) => typeof m === 'object')
  if (!saved || !same || !filedPerQuestion || saved.current === null) return false
  queue.value = saved.queue
  counts.value = new Map(saved.counts)
  current.value = saved.current
  question.value = saved.question as Question
  order.value = saved.order
  picked.value = saved.picked
  tries.value = saved.tries
  wrong.value = saved.wrong
  misses.value = new Map(saved.misses as [string, Miss][])
  retry.value = new Map((saved.retry ?? []) as [K, Retry][])
  streak.value = saved.streak ?? 0
  best.value = saved.best ?? 0
  finished.value = false
  resumed.value = true
  showToast(t.value.resumed.replace(/^↩\s*/, ''), 'history')
  return true
}
function finish() {
  finished.value = true
  emit('finish')
  current.value = null
  lastMisses.value = [...misses.value.values()]
  const attempt: Attempt = {
    at: new Date().toISOString(),
    tries: tries.value,
    wrong: wrong.value,
    misses: lastMisses.value,
  }
  lastAttempt.value = attempt
  if (storageKey) {
    saveRun(storageKey, null)
    addAttempt(storageKey, attempt)
    const h = loadHistory(storageKey)
    // Storage blocked: compare against nothing rather than lose the screen.
    pastRuns.value = h.length && h[h.length - 1]!.at === attempt.at ? h : [...h, attempt]
  } else pastRuns.value = [attempt]
}
function restart() {
  if (storageKey) saveRun(storageKey, null)
  start()
}
function next() {
  burst.value = null
  if (!engine.next(run, build, rng)) finish()
  // Still on a run of 10+: the new question lands with a small tremor.
  else if (heat.value >= 2) requestAnimationFrame(() => quake(1))
}
function pick(i: number) {
  lostStreak.value = streak.value
  const out = engine.answer(run, i, rng, label)
  if (!out) return
  if (out.correct) {
    const s = streak.value
    if (s >= 5) {
      // From 5 in a row every right answer celebrates, hotter as it grows.
      flash.value++
      hype.value++
      quake(Math.min(3, Math.ceil(heat.value / 2)))
      buzz(s >= 15 ? [40, 30, 60, 30, 90] : s >= 10 ? [30, 30, 50] : [25, 20, 25])
    } else buzz(out.mastered ? [10, 30, 10, 30, 40] : 15)
    burst.value = out.mastered ? 'mastered' : 'right'
  } else {
    if (lostStreak.value >= 5) showToast(t.value.streakLost(lostStreak.value), 'fire')
    burst.value = 'wrong'
    buzz([30, 40, 30])
  }
  persist()
  // On a short screen, bring the buttons under the question into view.
  requestAnimationFrame(() =>
    actions.value?.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }),
  )
}
/** Only the question card trembles, so the page itself never slides. */
const shaker = ref<HTMLElement | null>(null)
/** Shake the whole quiz; level 1–3, and the shake distance keeps growing to 30. */
function quake(level: number) {
  const el = shaker.value
  if (!el || reduceMotion()) return
  el.style.setProperty('--q', `${2 + fire.value * 4}px`)
  el.classList.remove('quiz-quake-1', 'quiz-quake-2', 'quiz-quake-3')
  void el.offsetWidth
  el.classList.add(`quiz-quake-${level}`)
}
const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
/** A short vibration where the phone supports it. */
function buzz(pattern: number | number[]) {
  try {
    if (!reduceMotion() && typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(pattern)
  } catch {
    // Not allowed here: no haptics.
  }
}
function proceed() {
  explaining.value = false
  next()
  // finish() already cleared the saved run; writing it back would leave a dead one.
  if (!finished.value) persist()
  if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
}

onMounted(() => {
  if (!resume()) {
    start()
    persist()
  }
})
watch(
  () => pool,
  () => {
    if (!resume()) {
      start()
      persist()
    }
  },
)
defineExpose({ start: restart })

const total = computed(() => pool.length)
const prog = computed(() => engine.progress(run, total.value))
const done = computed(() => prog.value.done)
const percent = computed(() => prog.value.percent)
const owed = computed(() => prog.value.owed)
const count = computed(() => (current.value === null ? 0 : (counts.value.get(current.value) ?? 0)))
const correct = computed(() => picked.value !== null && picked.value === question.value?.answer)
/** Furigana needs tall lines; plain options can sit tighter. */
const ruby = computed(() => (question.value?.options ?? []).some((o) => o.includes('{')))
/** A strip segment's colour from how many times the item was answered right. */
function segClass(k: K) {
  const c = counts.value.get(k) ?? 0
  return c >= 2 ? 'bg-positive quiz-seg-edge' : c === 1 ? 'quiz-seg-half quiz-seg-edge' : 'bg-hair'
}
/** Where confetti piece `n` flies: evenly round a circle, a little jitter. */
function confetti(n: number) {
  const a = (n / 12) * Math.PI * 2
  const d = 40 + (n % 3) * 14
  const colors = ['var(--color-positive)', 'var(--color-primary)', 'var(--color-warning)', 'var(--color-accent)']
  return {
    '--x': `${Math.cos(a) * d}px`,
    '--y': `${Math.sin(a) * d - 20}px`,
    '--r': `${n * 47}deg`,
    background: colors[n % colors.length],
  }
}
/** How the streak chip looks as the run heats up: 3+, 5+, 10+, 15+. */
const streakTier = computed(() => {
  const n = streak.value
  if (n >= 25) return { chip: 'quiz-fire quiz-blaze text-white quiz-ring quiz-inferno', icon: 'size-8 quiz-flicker-fast', text: 'text-2xl' }
  if (n >= 15) return { chip: 'quiz-fire quiz-blaze text-white quiz-ring', icon: 'size-7 quiz-flicker-fast', text: 'text-xl' }
  if (n >= 10) return { chip: 'quiz-fire text-white quiz-glow-soft', icon: 'size-6 quiz-flicker-fast', text: 'text-lg' }
  if (n >= 5) return { chip: 'bg-warning/25 text-ink-warning', icon: 'size-5 quiz-flicker', text: 'text-base' }
  return { chip: 'bg-warning/15 text-ink-warning', icon: 'size-4', text: 'text-sm' }
})
/** How option `i` looks once an answer is locked in. */
function optState(i: number): 'hit' | 'miss' | 'answer' | 'other' | null {
  const q = question.value
  if (picked.value === null || !q) return null
  if (i === picked.value) return i === q.answer ? 'hit' : 'miss'
  return i === q.answer ? 'answer' : 'other'
}
const wide = computed(() => (question.value?.options ?? []).some((o) => plain(o).length > 12))
</script>

<template>
  <div class="test-open flex flex-col gap-4" :class="{ 'quiz-running': !finished && question }">
    <!-- Resumed: a passing note, not a row of its own. -->
    <p
      v-if="toast"
      :key="toast"
      role="status"
      class="quiz-toast bg-ink text-canvas fixed start-1/2 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex -translate-x-1/2 items-center gap-1.5 max-w-[calc(100vw-32px)] rounded-full px-3.5 py-1.5 text-center text-[13px] font-semibold shadow-lg"
    >
      <AppIcon :name="toastIcon" class="size-4" aria-hidden="true" /> {{ toast }}
    </p>
    <!-- Streak milestone (5, 10, 15 …): a warm flash over the whole screen. -->
    <div
      v-if="flash && !finished"
      :key="flash"
      class="quiz-flash pointer-events-none fixed inset-0 z-30"
      :class="`quiz-flash-${heat}`"
      aria-hidden="true"
    />
    <!-- From 5 in a row: a banner on every right answer, hotter with the streak. -->
    <div
      v-if="hype && heat && !finished && picked !== null && correct"
      :key="`h${hype}`"
      class="quiz-hype quiz-seal pointer-events-none fixed start-1/2 top-[16%] z-40 grid place-items-center rounded-full text-center"
      :class="`quiz-hype-${Math.min(heat, 3)} quiz-heat-${heat}`"
      :style="{ '--fire': fire }"
      role="status"
    >
      <span class="quiz-seal-ring" aria-hidden="true" />
      <span class="relative block leading-none">
        <span class="quiz-hype-fire flex justify-center" aria-hidden="true"><AppIcon name="fire" class="size-[1em]" /></span>
        <span class="quiz-hype-n block font-black">{{ streak }}</span>
        <span class="quiz-seal-text mt-1 block font-extrabold tracking-wide">{{ hypeText }}</span>
      </span>
      <span v-if="heat >= 2" class="quiz-embers" aria-hidden="true">
        <span v-for="n in heat * 5" :key="n" :style="{ '--i': n }" />
      </span>
    </div>
    <template v-if="!finished && question">
      <!-- The run at a glance: one segment per item — grey never right, half
           green right once, green mastered; red underline = still owed after
           a miss; ring = the current one. -->
      <div>
        <div class="flex items-center gap-3">
          <div
            class="flex flex-1 items-end"
            :class="pool.length > 40 ? 'gap-px' : 'gap-1'"
            role="img"
            :aria-label="t.done(percent, owed)"
          >
            <span v-for="k in pool" :key="String(k)" class="flex flex-1 flex-col gap-0.5">
              <span
                class="quiz-seg h-2.5 rounded-full"
                :class="[
                  segClass(k),
                  k === current ? 'ring-primary ring-2 ring-offset-1 ring-offset-[var(--color-canvas)]' : '',
                  k === current && burst === 'mastered' ? 'quiz-seg-pulse' : '',
                ]"
              />
              <span class="h-0.5 rounded-full" :class="retry.has(k) ? 'bg-negative' : ''" />
            </span>
          </div>
          <!-- The streak grows with the run: bigger, hotter, livelier. -->
          <span
            v-if="streak >= 3"
            :key="streak"
            class="quiz-pop flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 font-bold"
            :class="streakTier.chip"
            :aria-label="t.streak(streak)"
          >
            <AppIcon name="fire" :class="streakTier.icon" aria-hidden="true" />
            <span :class="streakTier.text">{{ streak }}</span>
          </span>
        </div>
        <p class="text-ink-soft mt-1.5 text-sm">
          {{ t.mastered }} <b class="text-ink">{{ done }}/{{ total }}</b> · {{ percent }}% ·
          <span class="inline-flex items-center gap-0.5" :class="wrong ? 'text-negative' : ''"
            ><AppIcon name="x" class="size-3.5" aria-hidden="true" />{{ wrong }}</span
          >
        </p>
      </div>

      <div class="test-card">
      <div ref="shaker">
      <BaseCard
        :class="[heat >= 2 ? 'quiz-card-hot' : '', heat >= 3 ? 'quiz-card-blaze' : '']"
        :style="{ '--fire': fire }"
      >
        <div class="text-ink-soft flex items-center gap-2 text-sm">
          <span v-if="question.kind" v-html="notation(question.kind)" />
          <span class="ms-auto flex gap-1" :aria-label="`${count}/2`">
            <span
              v-for="n in 2"
              :key="`${n}-${count >= n}`"
              class="border-positive size-3 rounded-full border-2"
              :class="count >= n ? 'bg-positive quiz-pop' : ''"
            />
          </span>
        </div>
        <div
          class="my-3"
          :class="{
            'jp py-3 text-center text-[3.4rem] leading-tight': question.size === 'big',
            'jp text-[1.6rem] leading-[2.3]': (question.size ?? 'jp') === 'jp',
            'py-3 text-center text-xl font-bold': question.size === 'text',
          }"
          :lang="question.size === 'text' ? undefined : 'ja'"
          v-html="notation(question.prompt)"
        />
        <div class="grid gap-2.5" :class="wide ? 'grid-cols-1' : 'grid-cols-2'">
          <button
            v-for="i in order"
            :key="i"
            type="button"
            class="control focus-ring rounded-control press jp relative px-3 py-2 text-[1.45rem] transition-[opacity,transform,filter] duration-200 [--control-border-width:2px]"
            :class="[
              question.options.length === 2 ? 'min-h-16' : 'min-h-12',
              wide ? 'text-start' : 'text-center',
              ruby ? 'leading-[2]' : 'leading-snug',
              optState(i) === 'hit' ? 'quiz-glow opt-hit' : '',
              optState(i) === 'miss' ? 'quiz-shake opt-miss' : '',
              optState(i) === 'answer' ? 'opt-hit opt-pulse' : '',
              optState(i) === 'other' ? 'opt-other' : '',
            ]"
            :aria-pressed="picked === i"
            :disabled="picked !== null && i !== picked && i !== question.answer"
            @click="pick(i)"
          >
            <span class="block" v-html="notation(question.options[i]!)" />
            <span
              v-if="optState(i) === 'hit' || optState(i) === 'answer' || optState(i) === 'miss'"
              :key="`b${tries}`"
              class="quiz-stamp absolute -end-2 -top-2 grid size-6 place-items-center rounded-full font-sans text-sm font-bold shadow"
              :class="optState(i) === 'miss' ? 'bg-negative text-on-negative' : 'bg-positive text-on-positive'"
              role="img"
              :aria-label="optState(i) === 'miss' ? (lang === 'tr' ? 'yanlış' : 'wrong') : lang === 'tr' ? 'doğru' : 'right'"
              ><AppIcon name="x" v-if="optState(i) === 'miss'" class="size-4" aria-hidden="true" /><AppIcon name="check" v-else class="size-4" aria-hidden="true" /></span
            >
            <span v-if="optState(i) === 'hit'" :key="`p${tries}`" class="opt-burst" aria-hidden="true">
              <i v-for="n in 8" :key="n" :style="{ '--a': `${45 * n}deg`, background: n % 2 ? 'var(--color-positive)' : 'var(--color-warning)' }" />
            </span>
            <span
              v-if="picked !== null && (i === picked || i === question.answer) && question.glosses?.[i]"
              class="mt-0.5 block font-sans text-sm leading-snug text-ink-soft break-words"
              v-html="notation(question.glosses[i]!)"
            />
          </button>
        </div>
      </BaseCard>
      </div>
      </div>

      <!-- After answering: the verdict and two buttons right under the
           question — explanation on the left, next question on the right. -->
      <template v-if="picked !== null">
        <div
          ref="actions"
          :key="tries"
          class="quiz-in bg-surface border-hair rounded-card relative -mt-2 scroll-mb-12 border border-s-4 p-3"
          :class="correct ? 'border-s-positive' : 'border-s-negative'"
        >
          <!-- Mastered: a stamp and a small burst of confetti. -->
          <template v-if="burst === 'mastered'">
            <span
              class="quiz-stamp font-jp text-ink-positive border-positive absolute -top-4 end-3 grid size-14 place-items-center rounded-full border-[3px] bg-[var(--color-surface)] text-lg font-bold"
              aria-hidden="true"
              >習得</span
            >
            <span class="pointer-events-none absolute end-10 top-2" aria-hidden="true">
              <span v-for="n in 12" :key="n" class="quiz-confetti" :style="confetti(n)" />
            </span>
          </template>
          <p
            class="mb-2.5 flex items-center gap-1.5 font-bold"
            :class="correct ? 'text-ink-positive' : 'text-negative'"
            role="status"
          >
            <AppIcon
              :name="correct ? (count >= 2 ? 'party' : 'check') : 'x'"
              class="size-5 shrink-0"
              aria-hidden="true"
            />
            <span v-if="correct">{{ count >= 2 ? t.correctDone : t.correctOnce }}</span>
            <span v-else>{{ t.wrong }} <span class="jp" v-html="notation(question.options[question.answer]!)" /></span>
          </p>
          <div class="flex gap-3">
            <BaseButton variant="secondary" class="flex-1 whitespace-nowrap" @click="explaining = true"
              ><AppIcon name="tip" class="size-4" aria-hidden="true" /> {{ t.explain }}</BaseButton
            >
            <BaseButton class="flex-1 whitespace-nowrap" @click="proceed">{{ t.nextQuestion }} →</BaseButton>
          </div>
        </div>
        <BaseSheet v-model="explaining" :title="correct ? t.correctTitle : t.wrongTitle" :close-label="t.close">
          <div class="grid gap-3 pb-2">
            <p v-if="!correct">
              {{ t.wrong }} <b class="jp text-lg" v-html="notation(question.options[question.answer]!)" />
              <span class="text-ink-soft block text-sm">{{ t.wrongBack }}</span>
            </p>
            <div v-if="question.explain" class="text-[15px]" v-html="notation(question.explain)" />
            <slot v-if="current !== null" name="feedback" :item="current" :correct="correct" />
            <BaseButton block @click="explaining = false">{{ t.understood }}</BaseButton>
            <!-- Extra reading below the button: browsing, not needed to go on. -->
            <slot v-if="current !== null" name="more" :item="current" />
          </div>
        </BaseSheet>
      </template>
    </template>

    <div v-else-if="finished" class="py-10 text-center">
      <QuizResults v-if="lastAttempt" :history="pastRuns" :current="lastAttempt" />
      <h2 class="mt-4 text-lg font-bold">{{ t.doneTitle }}</h2>
      <dl class="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2">
        <div class="surface rounded-card px-2 py-3">
          <dd class="text-2xl font-bold">%{{ accuracy({ tries, wrong }) }}</dd>
          <dt class="text-ink-soft text-xs">{{ lang === 'tr' ? 'isabet (doğru/cevap)' : 'hit rate (right/answers)' }}</dt>
        </div>
        <div class="surface rounded-card px-2 py-3">
          <dd class="text-ink-warning flex items-center justify-center gap-1 text-2xl font-bold">
            <AppIcon name="fire" class="size-6" aria-hidden="true" />{{ best }}
          </dd>
          <dt class="text-ink-soft text-xs">{{ t.bestStreak }}</dt>
        </div>
        <div class="surface rounded-card px-2 py-3">
          <dd class="text-2xl font-bold" :class="wrong ? 'text-negative' : 'text-ink-positive'">{{ wrong }}</dd>
          <dt class="text-ink-soft text-xs">{{ t.mistakes }}</dt>
        </div>
      </dl>
      <p class="text-ink-soft mt-2 text-sm">{{ t.doneStats(tries, wrong) }}</p>
      <div v-if="lastMisses.length" class="mx-auto mt-4 max-w-md text-start">
        <BaseButton variant="ghost" block :aria-expanded="showDetail" @click="showDetail = !showDetail"
          ><AppIcon name="circle-x" class="text-negative size-4" aria-hidden="true" />
          {{ lang === 'tr' ? 'Ayrıntı' : 'Details' }} {{ showDetail ? '▴' : '▾' }}</BaseButton
        >
        <BaseCard v-if="showDetail" class="mt-2">
          <p class="mb-2 font-bold">{{ t.runMisses }}</p>
          <MissList :groups="lastGroups" />
        </BaseCard>
      </div>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <BaseButton variant="secondary" @click="restart">{{ t.again }}</BaseButton>
        <BaseButton
          v-if="storageKey"
          :variant="showHistory ? 'secondary' : 'ghost'"
          @click="showHistory = !showHistory"
          >{{ t.history }}</BaseButton
        >
        <slot name="actions" />
      </div>
      <BaseCard v-if="storageKey && showHistory" class="mx-auto mt-4 max-w-md">
        <QuizHistory :storage-key="storageKey" />
      </BaseCard>
    </div>
    <LeaveTestSheet :open="leaveGuard.asking.value" @leave="leaveGuard.leave" @stay="leaveGuard.stay" />
  </div>
</template>
