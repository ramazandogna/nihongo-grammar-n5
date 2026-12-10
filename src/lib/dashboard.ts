import { toDateKey } from 'rei-kit'
import { GROUPS, PAGES, type Group, type SitePage } from '@/site'
import { isAttempt, isSavedRun, runProgress, type Attempt, type Miss } from './quiz-store'
import { extrasOf, readLog, type Extras } from './study-log'

/**
 * What the home page shows about this browser's study: the test to continue,
 * day streak, points per day, accuracy, how much of each menu block's tests
 * have been finished, the items still missed and what was done today.
 * Read-only over the existing storage keys and the study diary
 * (`study-log.ts`).
 *
 * The calendar counts POINTS per day (see POINTS), not answers.
 */

type Store = Pick<Storage, 'getItem' | 'key' | 'length'>

/**
 * What one thing studied is worth. A finished app test (or handed-in JLPT
 * sitting) 1, a started-but-unfinished one 0.5, a term-exam diary session 1,
 * a "learned" section 1; each Monoxer test, reading unit and listening unit
 * done outside the site is a full session of its own, so 3.
 */
export const POINTS = {
  test: 1,
  run: 0.5,
  exam: 1,
  learned: 1,
  monoxer: 3,
  reading: 3,
  listening: 3,
} as const

/** Points for the outside-the-site counts of one day. */
export const extrasPoints = (e: Extras) =>
  e.monoxer * POINTS.monoxer + e.reading * POINTS.reading + e.listening * POINTS.listening

/** What one day's points are made of. */
export interface DayParts {
  tests: number
  runs: number
  /** Term-exam (and other non-'learned') diary sessions. */
  examSessions: number
  learned: number
  extras: Extras
}
export const dayPoints = (p: DayParts) =>
  p.tests * POINTS.test + p.runs * POINTS.run + p.examSessions * POINTS.exam + p.learned * POINTS.learned + extrasPoints(p.extras)

/** Calendar shade for a day's points: >0 L1, ≥3 L2, ≥6 L3, ≥10 L4, ≥15 L5 (darkest). */
export function pointsLevel(points: number): 0 | 1 | 2 | 3 | 4 | 5 {
  if (!(points > 0)) return 0
  if (points < 3) return 1
  if (points < 6) return 2
  if (points < 10) return 3
  if (points < 15) return 4
  return 5
}
/** @deprecated The same as pointsLevel; the calendar shades by points now. */
export const activityLevel = pointsLevel

/** Points that make a perfect day (with all three extras done). */
export const PERFECT_POINTS = 15
/**
 * A day's badge: two of the three extras (Monoxer, reading, listening) done → 'star' ⭐,
 * all three → 'shine' 🌟, all three and PERFECT_POINTS or more → 'crown' 👑 (perfect day).
 */
export type Badge = 'star' | 'shine' | 'crown' | null
export function badgeOf(e: Extras, points: number): Badge {
  const done = [e.monoxer, e.reading, e.listening].filter((n) => n > 0).length
  if (done === 3) return points >= PERFECT_POINTS ? 'crown' : 'shine'
  return done === 2 ? 'star' : null
}
export const BADGE_ICON: Record<Exclude<Badge, null>, string> = { star: '⭐', shine: '🌟', crown: '👑' }

export interface Place {
  page: SitePage
  /** Router location: path plus query (radikaller can reopen the exact test). */
  to: { path: string; query?: Record<string, string> }
  /** Opens on the saved question itself, not only on its page. */
  exact: boolean
}

/** Which page a test's storage key belongs to. */
export function placeOf(key: string): Place | null {
  const by = (path: string) => PAGES.find((p) => p.path === path)
  const prefixes: [string, string][] = [
    ['past-n3:', '/past-n3/'],
    ['matsuya:', '/matsuya/'],
    ['kanji-n3:', '/kanji-n3-book/'],
    ['kb2:', '/kanji-book-2/'],
    ['1315:', '/n4/13-15/'],
    ['kelime:', '/n3-kelime/'],
    ['n3final:', '/n3-final/'],
    ['chukyu1:', '/chukyu1/'],
  ]
  if (key.startsWith('radikaller:')) {
    const page = by('/radikaller/')
    return page ? { page, to: { path: page.path, query: { test: key.slice(11) } }, exact: true } : null
  }
  for (const [pre, path] of prefixes) {
    const page = by(path)
    if (key.startsWith(pre) && page) return { page, to: { path }, exact: false }
  }
  // Textbook and guide pages key their tests by their own path.
  const page = [...PAGES].sort((a, b) => b.path.length - a.path.length).find((p) => key.startsWith(p.path))
  return page ? { page, to: { path: page.path }, exact: false } : null
}

/**
 * How many tests a page offers, where that is fixed and cheap to know
 * (counted from the pages' data, Dec 2026): guides one per quiz, textbooks a
 * word test and a quiz per lesson, Kanji Book 2 its unit + block + 7 mixed
 * tests, Matsuya one per category. Pages not listed (tests made from
 * filters, past papers, radicals…) count only the tests seen in storage.
 */
export const TEST_TOTALS: Record<string, number> = {
  '/n5/': 14,
  '/n4/': 15,
  '/n4/13-15/': 2,
  '/blue-book/': 36,
  '/business-nihongo/': 2,
  '/kanji-book-2/': 30,
  '/matsuya/': 8,
}

export interface GroupProgress {
  /** Distinct tests finished at least once. */
  done: number
  /** Tests known for the block (see groupProgress). */
  total: number
  /** done / total, 0–100, rounded. */
  percent: number
}

/**
 * Share of a menu block's tests finished at least once. Per page of the block
 * (hidden pages included): total = max(TEST_TOTALS[page] ?? 0, tests of that
 * page seen in storage — finished or started); the block's total is the sum.
 * done = distinct test keys with at least one finished attempt.
 */
export function groupProgress(finishedKeys: Iterable<string>, startedKeys: Iterable<string>): Record<Group, GroupProgress> {
  const seen = new Map<string, { done: Set<string>; known: Set<string> }>()
  const at = (key: string) => {
    const path = placeOf(key)?.page.path
    if (!path) return null
    const x = seen.get(path) ?? { done: new Set<string>(), known: new Set<string>() }
    seen.set(path, x)
    return x
  }
  for (const k of finishedKeys) {
    const x = at(k)
    x?.done.add(k)
    x?.known.add(k)
  }
  for (const k of startedKeys) at(k)?.known.add(k)
  const out = Object.fromEntries(GROUPS.map((g) => [g.id, { done: 0, total: 0, percent: 0 }])) as Record<
    Group,
    GroupProgress
  >
  for (const p of PAGES) {
    const g = p.group ? out[p.group] : undefined
    if (!g) continue
    const x = seen.get(p.path)
    g.done += x?.done.size ?? 0
    g.total += Math.max(TEST_TOTALS[p.path] ?? 0, x?.known.size ?? 0)
  }
  for (const g of Object.values(out)) g.percent = g.total ? Math.min(100, Math.round((g.done / g.total) * 100)) : 0
  return out
}

/**
 * Items worth reviewing: misses counted over each test's finished attempts,
 * but an item drops out once the test's most recent attempt had no miss for
 * it (it was solved again). Most missed first.
 */
export function weakItems(histories: Iterable<[key: string, attempts: Attempt[]]>, top = 6) {
  const misses = new Map<string, { label: string; n: number; key: string }>()
  for (const [key, attempts] of histories) {
    if (!attempts.length) continue
    const latest = attempts.reduce((a, b) => (b.at > a.at ? b : a))
    const still = new Set((latest.misses as Miss[]).map((m) => m.label))
    for (const a of attempts) {
      for (const m of a.misses as Miss[]) {
        if (!still.has(m.label)) continue
        const id = `${key}|${m.label}`
        const cur = misses.get(id) ?? { label: m.label, n: 0, key }
        cur.n += m.n
        misses.set(id, cur)
      }
    }
  }
  return [...misses.values()]
    .sort((a, b) => b.n - a.n)
    .slice(0, top)
    .map((m) => ({ label: m.label, n: m.n, place: placeOf(m.key) }))
}

function json(s: Store, k: string): unknown {
  try {
    return JSON.parse(s.getItem(k) ?? 'null')
  } catch {
    return null
  }
}
function all(s: Store, prefix: string): string[] {
  const out: string[] = []
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i)
    if (k?.startsWith(prefix)) out.push(k)
  }
  return out
}

/** Days in a row with any points, ending today (or yesterday, so the streak survives until tonight). */
export function streakOf(activity: Record<string, number>, now = new Date()): number {
  const on = (d: Date) => (activity[toDateKey(d)] ?? 0) > 0
  const d = new Date(now)
  if (!on(d)) d.setDate(d.getDate() - 1)
  let n = 0
  while (on(d)) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** One calendar day. */
export interface DayStat {
  points: number
  level: 0 | 1 | 2 | 3 | 4 | 5
  extras: Extras
  badge: Badge
}

export interface Today extends DayStat, Omit<DayParts, 'extras'> {
  key: string
  /** Points today (same as `points`; the older name). */
  count: number
  /** Minutes from the study diary. */
  minutes: number
  /** Term-exam ids touched in today's diary sessions. */
  exams: string[]
  /** Today's answers (finished tests + diary sessions with a score), or null. */
  accuracy: number | null
  /** Any Monoxer test today. */
  monoxer: boolean
}

export interface Summary {
  resume: { key: string; place: Place; percent: number; at: string } | null
  streakDays: number
  /** Points per local day (rei-kit date key → points). */
  activity: Record<string, number>
  /** Each day with anything on it: points, shade, outside counts, badge. */
  days: Record<string, DayStat>
  /** Days with at least one Monoxer test. */
  monoxer: Record<string, true>
  today: Today
  accuracy: number | null
  finished: number
  answers: number
  groups: Record<Group, { finished: number; last: string | null }>
  /** Share of each block's tests finished at least once (groupProgress). */
  progress: Record<Group, GroupProgress>
  weak: { label: string; n: number; place: Place | null }[]
}

const NO_EXTRAS: Extras = { monoxer: 0, reading: 0, listening: 0 }
const emptyParts = (): DayParts => ({ tests: 0, runs: 0, examSessions: 0, learned: 0, extras: { ...NO_EXTRAS } })
function statOf(p: DayParts): DayStat {
  const points = dayPoints(p)
  return { points, level: pointsLevel(points), extras: p.extras, badge: badgeOf(p.extras, points) }
}

export function summarize(s: Store | null, now = new Date()): Summary {
  const groups = Object.fromEntries(GROUPS.map((g) => [g.id, { finished: 0, last: null }])) as Summary['groups']
  const todayKey = toDateKey(now)
  const blankToday: Today = {
    key: todayKey,
    ...emptyParts(),
    ...statOf(emptyParts()),
    count: 0,
    minutes: 0,
    exams: [],
    accuracy: null,
    monoxer: false,
  }
  const empty: Summary = {
    resume: null,
    streakDays: 0,
    activity: {},
    days: {},
    monoxer: {},
    today: blankToday,
    accuracy: null,
    finished: 0,
    answers: 0,
    groups,
    progress: groupProgress([], []),
    weak: [],
  }
  if (!s) return empty
  const parts: Record<string, DayParts> = {}
  const keyOf = (at: string) => {
    const t = Date.parse(at)
    return Number.isFinite(t) ? toDateKey(new Date(t)) : null
  }
  const partsOf = (k: string) => (parts[k] ??= emptyParts())
  const add = (at: string, field: 'tests' | 'runs') => {
    const k = keyOf(at)
    if (k) partsOf(k)[field]++
  }
  let todayTries = 0
  let todayWrong = 0

  let resume: Summary['resume'] = null
  const started: string[] = []
  for (const k of all(s, 'nihongo-run:')) {
    const run = json(s, k)
    if (!isSavedRun(run) || run.current === null) continue
    const key = k.slice('nihongo-run:'.length)
    started.push(key)
    const place = placeOf(key)
    const at = run.at ?? ''
    if (at) add(at, 'runs')
    if (place && (!resume || at > resume.at)) resume = { key, place, percent: runProgress(run), at }
  }

  let tries = 0
  let wrong = 0
  let finished = 0
  const finishedKeys: string[] = []
  const histories: [string, Attempt[]][] = []
  for (const k of all(s, 'nihongo-history:')) {
    const h = json(s, k)
    if (!Array.isArray(h)) continue
    const key = k.slice('nihongo-history:'.length)
    const attempts = h.filter(isAttempt) as Attempt[]
    if (!attempts.length) continue
    finishedKeys.push(key)
    histories.push([key, attempts])
    const place = placeOf(key)
    for (const a of attempts) {
      finished++
      tries += a.tries
      wrong += a.wrong
      add(a.at, 'tests')
      if (keyOf(a.at) === todayKey) {
        todayTries += a.tries
        todayWrong += a.wrong
      }
      if (place) {
        const g = groups[place.page.group ?? 'grammar']
        if (!g) continue
        g.finished++
        if (!g.last || a.at > g.last) g.last = a.at
      }
    }
  }

  // A JLPT sitting counts as a test once handed in, as an unfinished run while still open.
  for (const k of all(s, 'nihongo-exam:')) {
    const e = json(s, k) as { startedAt?: unknown; submitted?: unknown } | null
    if (typeof e?.startedAt === 'string') add(e.startedAt, e.submitted ? 'tests' : 'runs')
  }

  // The study diary: 'learned' sections and term-exam sessions, and the outside counts.
  const log = readLog(s)
  const monoxer: Summary['monoxer'] = {}
  for (const [k, d] of Object.entries(log)) {
    if (!d || typeof d !== 'object') continue
    const p = partsOf(k)
    for (const x of Array.isArray(d.sessions) ? d.sessions : []) {
      if (x?.kind === 'learned') p.learned++
      else p.examSessions++
    }
    p.extras = extrasOf(d)
    if (p.extras.monoxer > 0) monoxer[k] = true
  }

  const days: Summary['days'] = {}
  const activity: Summary['activity'] = {}
  for (const [k, p] of Object.entries(parts)) {
    const st = statOf(p)
    if (!st.points) continue
    days[k] = st
    activity[k] = st.points
  }

  const dl = log[todayKey]
  const sessions = Array.isArray(dl?.sessions) ? dl.sessions : []
  let minutes = 0
  const exams = new Set<string>()
  for (const x of sessions) {
    if (typeof x?.minutes === 'number' && x.minutes > 0) minutes += x.minutes
    if (typeof x?.exam === 'string' && x.exam) exams.add(x.exam)
    if (typeof x?.total === 'number' && x.total > 0 && typeof x.correct === 'number') {
      todayTries += x.total
      todayWrong += Math.max(0, x.total - x.correct)
    }
  }
  const tp = parts[todayKey] ?? emptyParts()
  const ts = statOf(tp)
  const today: Today = {
    key: todayKey,
    ...tp,
    ...ts,
    count: ts.points,
    minutes: Math.round(minutes),
    exams: [...exams],
    accuracy: todayTries ? Math.round(((todayTries - todayWrong) / todayTries) * 100) : null,
    monoxer: ts.extras.monoxer > 0,
  }

  return {
    resume,
    streakDays: streakOf(activity, now),
    activity,
    days,
    monoxer,
    today,
    accuracy: tries ? Math.round(((tries - wrong) / tries) * 100) : null,
    finished,
    answers: tries,
    groups,
    progress: groupProgress(finishedKeys, started),
    weak: weakItems(histories),
  }
}

/** Short names of the term exams (chukyu1 data.json ids), for one-line labels. */
export const EXAM_SHORT: Record<string, string> = {
  biz_roleplay: 'ロールプレイ',
  biz_kijutsu: '記述テスト',
  bunpo_goi_oct: '文法・語彙',
  sakubun_ikenbun: '作文',
  speech_jikan: 'スピーチ',
  dokkai_chokai: '読解・聴解',
  dekiru_3_4: 'できる 3〜4課',
  biz_achievement: 'アチーブメント',
}
export const examShort = (id: string, fallback = id) => EXAM_SHORT[id] ?? fallback

export interface CalendarDay {
  date: string
  exams: { id: string; title_jp?: string }[]
}
export type NextExam =
  | { state: 'next'; date: string; names: string[]; days: number }
  | { state: 'done' }
  | { state: 'none' }

/** The next exam day from today on (today counts until it ends); 'done' once the last one has passed. */
export function nextExam(calendar: readonly CalendarDay[], now = new Date()): NextExam {
  const today = toDateKey(now)
  const exams = calendar.filter((d) => d.exams?.length).sort((a, b) => (a.date < b.date ? -1 : 1))
  if (!exams.length) return { state: 'none' }
  const next = exams.find((d) => d.date >= today)
  if (!next) return { state: 'done' }
  const [y, m, d] = next.date.split('-').map(Number)
  const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.round((new Date(y!, m! - 1, d!).getTime() - t0.getTime()) / 864e5)
  return { state: 'next', date: next.date, names: next.exams.map((e) => examShort(e.id, e.title_jp ?? e.id)), days }
}

const TR_MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
const TR_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
/** '2026-12-14' → '14 Ara Pzt'. */
export function trDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number)
  const dt = new Date(y!, m! - 1, d!)
  return `${d} ${TR_MONTHS[m! - 1]} ${TR_DAYS[dt.getDay()]}`
}
