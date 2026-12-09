import { ref } from 'vue'

import { plain } from '@/lib/ruby'
import { dayKey } from '@/lib/study-log'
import { requestSync } from '@/lib/sync'

/**
 * The term-exam module's own helpers, free of components: the data's furigana
 * turned into the site's notation, and the progress record
 * (`progress_schema` in data.json) kept in browser storage.
 *
 * Every storage access is guarded: blocked storage just means nothing is kept.
 */

/* ── Furigana ─────────────────────────────────────────────────────────── */

/** The data's `漢字{よみ}`: the reading belongs to the unbroken kanji block before it. */
const DATA_RUBY = /([一-鿿々ヶ]+)\{([^}|]+)\}/g

/**
 * `漢字{よみ}` → the site notation `{漢字|よみ}` (rendered by notation() / JpText).
 * A reading that follows no kanji is dropped, so a brace never reaches the screen.
 */
export function toNotation(s: string): string {
  return s.replace(DATA_RUBY, '{$1|$2}').replace(/\{([^|}]*)\}/g, '')
}

/** The whole data object with every string converted (meta.furigana_format and progress_schema left as they are). */
export function convertData<T>(v: T): T {
  const walk = (x: unknown, path: string): unknown => {
    if (path === '.meta.furigana_format' || path === '.progress_schema') return x
    if (typeof x === 'string') return toNotation(x)
    if (Array.isArray(x)) return x.map((y, i) => walk(y, `${path}[${i}]`))
    if (x && typeof x === 'object')
      return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, walk(y, `${path}.${k}`)]))
    return x
  }
  return walk(v, '') as T
}

/* ── Answer checking ──────────────────────────────────────────────────── */

/**
 * A typed answer, made comparable: readings dropped, full/half width folded
 * (NFKC), whitespace and punctuation removed.
 */
export function normalize(s: string): string {
  return plain(s)
    .normalize('NFKC')
    .replace(/[\s　]/g, '')
    .replace(/[、。，,．.・!！?？「」『』（）()［］[\]→⇒:：;；"'“”‘’…]/g, '')
    .toLowerCase()
}
/** Right if it matches the answer or any accepted form, ignoring punctuation, spaces and kana width. */
export function isAccepted(input: string, answer: string, accepted: readonly string[] = []): boolean {
  const n = normalize(input)
  if (!n) return false
  return [answer, ...accepted].some((a) => normalize(a) === n)
}

/**
 * The box word a worksheet blank is filled from. Usually the answer itself;
 * when the answer is a changed form (めしあがる → めしあがれない), the box word
 * sharing the longest start with it.
 */
export function boxSource(it: { answer: string; accepted?: readonly string[] }, box: readonly string[]): string | null {
  const forms = [it.answer, ...(it.accepted ?? [])].map(normalize)
  const exact = box.find((b) => forms.includes(normalize(b)))
  if (exact) return exact
  const common = (a: string, b: string) => {
    let i = 0
    while (i < a.length && i < b.length && a[i] === b[i]) i++
    return i
  }
  let best: string | null = null
  let len = 1
  for (const b of box) {
    const n = Math.max(...forms.map((f) => common(normalize(b), f)))
    if (n > len) [best, len] = [b, n]
  }
  return best
}

/** A question answered by typing, ordering pieces or self-marking (TypedQuiz). */
export interface TypedItem {
  id: string
  mode: 'type' | 'order' | 'self'
  /** Notation allowed. */
  prompt: string
  answer: string
  accepted?: string[]
  /** For 'order': the pieces (notation allowed), in any order. */
  pieces?: string[]
  /** A small line above the prompt (topic). */
  kind?: string
  /** Shown after answering (notation allowed). */
  note?: string
  /** The answer is the data's best guess, not the teacher's key. */
  inferred?: boolean
}

/** The pieces of an `order` question: the text after the last colon, quotes off, split on ／. */
export function orderPieces(prompt: string): string[] {
  const i = Math.max(prompt.lastIndexOf('：'), prompt.lastIndexOf(':'))
  const body = (i >= 0 ? prompt.slice(i + 1) : prompt).trim().replace(/^「|」$/g, '')
  return body
    .split('／')
    .map((s) => s.trim())
    .filter(Boolean)
}
/** Pieces put in this order make the answer (arrows, punctuation and spaces ignored). */
export function orderRight(pieces: readonly string[], answer: string): boolean {
  return normalize(pieces.join('')) === normalize(answer)
}

/* ── Progress ─────────────────────────────────────────────────────────── */

/** progress_schema.storage_key in data.json is `chukyu1_final_progress`; kept under a `nihongo-` key so backup/sync carry it. */
export const PROGRESS_KEY = 'nihongo-chukyu1:progress'

export interface ItemProgress {
  item_id: string
  attempts: number
  correct: number
  /** ISO time. */
  last_seen: string
  /** Day key (YYYY-MM-DD) the item is due again. */
  next_due: string
  /** Whether the latest answer was right. */
  last_ok: boolean
  /** Right answers in a row, for the spacing. */
  streak: number
  /** The exam it was last answered for. */
  exam?: string
}
export interface DayProgress {
  date: string
  studied: boolean
  minutes: number
  exam_ids_touched: string[]
  items_done: number
  /** 0–1. */
  accuracy: number
  correct: number
  total: number
}
export interface ExamProgress {
  exam_id: string
  readiness_percent: number
  speech_rehearsals: number
  roleplay_rehearsals: { A: number; B: number; C: number }
  sakubun_attempts: number
  /** Anything else a screen keeps for the exam (notes, last essay …). */
  [field: string]: unknown
}
export interface Progress {
  per_item: Record<string, ItemProgress>
  per_day: Record<string, DayProgress>
  per_exam: Record<string, ExamProgress>
  /** Study-plan ticks: plan day → indexes of the done focus lines. */
  plan_done: Record<string, number[]>
}

type Store = Pick<Storage, 'getItem' | 'setItem'>
const store = (): Store | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

/** Bumped on every write, so computed values that read the progress update. */
export const progressTick = ref(0)
if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key === PROGRESS_KEY) progressTick.value++
  })

const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}

/** The saved progress (or an empty one). */
export function getProgress(s: Pick<Storage, 'getItem'> | null = store()): Progress {
  let v: Record<string, unknown> = {}
  try {
    v = obj(JSON.parse(s?.getItem(PROGRESS_KEY) ?? 'null'))
  } catch {
    // Unreadable: start over.
  }
  return {
    per_item: obj(v.per_item) as Progress['per_item'],
    per_day: obj(v.per_day) as Progress['per_day'],
    per_exam: obj(v.per_exam) as Progress['per_exam'],
    plan_done: obj(v.plan_done) as Progress['plan_done'],
  }
}
export function saveProgress(p: Progress, s: Store | null = store()) {
  try {
    s?.setItem(PROGRESS_KEY, JSON.stringify(p))
    requestSync()
  } catch {
    // Not kept: storage full or blocked.
  }
  progressTick.value++
}
function update(fn: (p: Progress) => void, s: Store | null = store()) {
  const p = getProgress(s)
  fn(p)
  saveProgress(p, s)
}

/** An exam's record, created with zeros if new. */
export function examOf(p: Progress, examId: string): ExamProgress {
  const e = (p.per_exam[examId] ??= {
    exam_id: examId,
    readiness_percent: 0,
    speech_rehearsals: 0,
    roleplay_rehearsals: { A: 0, B: 0, C: 0 },
    sakubun_attempts: 0,
  })
  e.roleplay_rehearsals ??= { A: 0, B: 0, C: 0 }
  e.speech_rehearsals ??= 0
  e.sakubun_attempts ??= 0
  e.readiness_percent ??= 0
  return e
}
function dayOf(p: Progress, date = dayKey()): DayProgress {
  return (p.per_day[date] ??= {
    date,
    studied: false,
    minutes: 0,
    exam_ids_touched: [],
    items_done: 0,
    accuracy: 0,
    correct: 0,
    total: 0,
  })
}
/** Mark today as studied for an exam, adding minutes and answers. */
function touchDay(p: Progress, examId: string, minutes = 0, correct = 0, total = 0, date = dayKey()) {
  const d = dayOf(p, date)
  d.studied = true
  d.minutes = (d.minutes ?? 0) + Math.max(0, Math.round(minutes))
  if (!d.exam_ids_touched.includes(examId)) d.exam_ids_touched.push(examId)
  d.items_done = (d.items_done ?? 0) + total
  d.correct = (d.correct ?? 0) + correct
  d.total = (d.total ?? 0) + total
  d.accuracy = d.total ? Math.round((d.correct / d.total) * 100) / 100 : 0
}

/**
 * Count one rehearsal / attempt for an exam and mark today as studied.
 * `key`: 'A' | 'B' | 'C' (role-play set), 'speech', 'sakubun', or any other
 * numeric field name of the exam's record. (Logging the session to the study
 * diary with logSession is the caller's job.)
 */
export function bumpRehearsal(examId: string, key: string, minutes = 0, s: Store | null = store()) {
  update((p) => {
    const e = examOf(p, examId)
    if (key === 'A' || key === 'B' || key === 'C') e.roleplay_rehearsals[key] = (e.roleplay_rehearsals[key] ?? 0) + 1
    else if (key === 'speech' || key === 'speech_rehearsals') e.speech_rehearsals++
    else if (key === 'sakubun' || key === 'sakubun_attempts') e.sakubun_attempts++
    else e[key] = (typeof e[key] === 'number' ? (e[key] as number) : 0) + 1
    touchDay(p, examId, minutes)
  }, s)
}

/** Keep any value on an exam's record (a note, a draft …). */
export function setExamField(examId: string, field: string, value: unknown, s: Store | null = store()) {
  update((p) => {
    examOf(p, examId)[field] = value
  }, s)
}

const addDaysKey = (key: string, n: number) => {
  const [y, m, d] = key.split('-').map(Number) as [number, number, number]
  return dayKey(new Date(y, m - 1, d + n))
}

/**
 * Answers of one session. A right answer spaces the item out (1, 2, 4 … days);
 * a wrong one makes it due today, so it leads the next session.
 */
export function recordResults(
  examId: string,
  results: readonly { id: string; ok: boolean }[],
  minutes = 0,
  s: Store | null = store(),
  now = new Date(),
) {
  if (!results.length && !minutes) return
  update((p) => {
    const today = dayKey(now)
    for (const { id, ok } of results) {
      const it = (p.per_item[id] ??= {
        item_id: id,
        attempts: 0,
        correct: 0,
        last_seen: '',
        next_due: today,
        last_ok: false,
        streak: 0,
      })
      it.attempts++
      if (ok) it.correct++
      it.streak = ok ? (it.streak ?? 0) + 1 : 0
      it.last_ok = ok
      it.last_seen = now.toISOString()
      it.next_due = ok ? addDaysKey(today, 2 ** Math.min(5, it.streak - 1)) : today
      it.exam = examId
    }
    const right = results.filter((r) => r.ok).length
    touchDay(p, examId, minutes, right, results.length, today)
  }, s)
}

/** Right on its latest answer. */
export const isKnown = (p: Progress, id: string) => !!p.per_item[id]?.last_ok

/** Readiness: items whose latest answer was right / all items of the exam, 0–100. */
export function readiness(p: Progress, ids: readonly string[]): number {
  if (!ids.length) return 0
  return Math.round((ids.filter((id) => isKnown(p, id)).length / ids.length) * 100)
}
/** Store the readiness on the exam's record too (progress_schema.per_exam.readiness_percent). */
export function saveReadiness(examId: string, ids: readonly string[], s: Store | null = store()) {
  update((p) => {
    examOf(p, examId).readiness_percent = readiness(p, ids)
  }, s)
}

/**
 * Items needing work, most urgent first: missed on the latest answer (those
 * missed for `firstExam` before the others), then due, in the given order.
 */
export function mistakes(p: Progress, ids: readonly string[], firstExam?: string, today = dayKey()): string[] {
  const wrong = ids.filter((id) => p.per_item[id] && !p.per_item[id]!.last_ok)
  const lead = firstExam ? wrong.filter((id) => p.per_item[id]!.exam === firstExam) : []
  const rest = wrong.filter((id) => !lead.includes(id))
  const due = ids.filter((id) => p.per_item[id]?.last_ok && p.per_item[id]!.next_due <= today)
  return [...lead, ...rest, ...due]
}

/** Order a set for a session: mistakes first, then never seen, then the rest by due day. */
export function prioritize(p: Progress, ids: readonly string[], firstExam?: string, today = dayKey()): string[] {
  const urgent = mistakes(p, ids, firstExam, today)
  const unseen = ids.filter((id) => !p.per_item[id])
  const rest = ids
    .filter((id) => !urgent.includes(id) && !unseen.includes(id))
    .sort((a, b) => p.per_item[a]!.next_due.localeCompare(p.per_item[b]!.next_due))
  return [...urgent, ...unseen, ...rest]
}

/** Tick / untick one focus line of a study-plan day. */
export function togglePlan(date: string, index: number, s: Store | null = store()) {
  update((p) => {
    const done = new Set(p.plan_done[date] ?? [])
    if (done.has(index)) done.delete(index)
    else done.add(index)
    p.plan_done[date] = [...done].sort((a, b) => a - b)
  }, s)
}

/* ── Dates ────────────────────────────────────────────────────────────── */

/** Whole days from `today` to `date` (both YYYY-MM-DD, local). */
export function daysUntil(date: string, today = dayKey()): number {
  const at = (k: string) => {
    const [y, m, d] = k.split('-').map(Number) as [number, number, number]
    return Date.UTC(y, m - 1, d)
  }
  return Math.round((at(date) - at(today)) / 86_400_000)
}

/** The first exam day on or after today, with how many days are left (null when all are over). */
export function nextExamDay<D extends { date: string; exams: readonly unknown[] }>(
  days: readonly D[],
  today = dayKey(),
): { day: D; days: number } | null {
  const d = days.filter((x) => x.exams.length && x.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0]
  return d ? { day: d, days: daysUntil(d.date, today) } : null
}
