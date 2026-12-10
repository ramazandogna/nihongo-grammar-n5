import { toDateKey } from 'rei-kit'
import { GROUPS, PAGES, type Group, type SitePage } from '@/site'
import { isAttempt, isSavedRun, runProgress, type Attempt, type Miss } from './quiz-store'
import { diaryCount, readLog } from './study-log'

/**
 * What the home page shows about this browser's study: the test to continue,
 * day streak, accuracy, finished tests per menu block, the items missed most
 * and what was done today. Read-only over the existing storage keys and the
 * study diary (`study-log.ts`).
 *
 * The calendar counts THINGS studied per day, not answers: a finished test,
 * a diary session (term-exam module) and the Monoxer tick are 1 each, a
 * started-but-unfinished test is 0.5.
 */

type Store = Pick<Storage, 'getItem' | 'key' | 'length'>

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

/** Calendar shade for a day's count: 0 none, 1 a started test only, 2 one thing, 3 two, 4 three–four, 5 five or more. */
export function activityLevel(n: number): 0 | 1 | 2 | 3 | 4 | 5 {
  if (!(n > 0)) return 0
  if (n < 1) return 1
  if (n < 2) return 2
  if (n < 3) return 3
  if (n < 5) return 4
  return 5
}

/** Days in a row with anything studied, ending today (or yesterday, so the streak survives until tonight). */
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

export interface Today {
  key: string
  /** Things studied today (same count as the calendar). */
  count: number
  /** Minutes from the study diary. */
  minutes: number
  /** Term-exam ids touched in today's diary sessions. */
  exams: string[]
  /** Today's answers (finished tests + diary sessions with a score), or null. */
  accuracy: number | null
  monoxer: boolean
}

export interface Summary {
  resume: { key: string; place: Place; percent: number; at: string } | null
  streakDays: number
  /** Things studied per local day (rei-kit date key → count; 0.5 for an unfinished test). */
  activity: Record<string, number>
  /** Days ticked as studied on Monoxer. */
  monoxer: Record<string, true>
  today: Today
  accuracy: number | null
  finished: number
  answers: number
  groups: Record<Group, { finished: number; last: string | null }>
  weak: { label: string; n: number; place: Place | null }[]
}

export function summarize(s: Store | null, now = new Date()): Summary {
  const groups = Object.fromEntries(GROUPS.map((g) => [g.id, { finished: 0, last: null }])) as Summary['groups']
  const empty: Summary = {
    resume: null,
    streakDays: 0,
    activity: {},
    monoxer: {},
    today: { key: toDateKey(now), count: 0, minutes: 0, exams: [], accuracy: null, monoxer: false },
    accuracy: null,
    finished: 0,
    answers: 0,
    groups,
    weak: [],
  }
  if (!s) return empty
  const activity: Record<string, number> = {}
  const keyOf = (at: string) => {
    const t = Date.parse(at)
    return Number.isFinite(t) ? toDateKey(new Date(t)) : null
  }
  const mark = (at: string, n = 1) => {
    const k = keyOf(at)
    if (k) activity[k] = (activity[k] ?? 0) + n
  }
  const todayKey = toDateKey(now)
  let todayTries = 0
  let todayWrong = 0

  let resume: Summary['resume'] = null
  for (const k of all(s, 'nihongo-run:')) {
    const run = json(s, k)
    if (!isSavedRun(run) || run.current === null) continue
    const key = k.slice('nihongo-run:'.length)
    const place = placeOf(key)
    const at = run.at ?? ''
    if (at) mark(at, 0.5)
    if (place && (!resume || at > resume.at)) resume = { key, place, percent: runProgress(run), at }
  }

  let tries = 0
  let wrong = 0
  let finished = 0
  const misses = new Map<string, { label: string; n: number; key: string }>()
  for (const k of all(s, 'nihongo-history:')) {
    const h = json(s, k)
    if (!Array.isArray(h)) continue
    const key = k.slice('nihongo-history:'.length)
    const place = placeOf(key)
    for (const a of h.filter(isAttempt) as Attempt[]) {
      finished++
      tries += a.tries
      wrong += a.wrong
      mark(a.at)
      if (keyOf(a.at) === todayKey) {
        todayTries += a.tries
        todayWrong += a.wrong
      }
      if (place) {
        const g = groups[place.page.group ?? 'grammar']
        g.finished++
        if (!g.last || a.at > g.last) g.last = a.at
      }
      for (const m of a.misses as Miss[]) {
        const id = `${key}|${m.label}`
        const cur = misses.get(id) ?? { label: m.label, n: 0, key }
        cur.n += m.n
        misses.set(id, cur)
      }
    }
  }

  // A JLPT sitting is one thing studied once handed in, half while still open.
  for (const k of all(s, 'nihongo-exam:')) {
    const e = json(s, k) as { startedAt?: unknown; submitted?: unknown } | null
    if (typeof e?.startedAt === 'string') mark(e.startedAt, e.submitted ? 1 : 0.5)
  }

  // The study diary: term-exam sessions 1 each, the Monoxer tick MONOXER_WEIGHT.
  const log = readLog(s)
  const monoxer: Summary['monoxer'] = {}
  for (const [k, d] of Object.entries(log)) {
    if (!d || typeof d !== 'object') continue
    const n = diaryCount({ ...d, sessions: Array.isArray(d.sessions) ? d.sessions : [] })
    if (n) activity[k] = (activity[k] ?? 0) + n
    if (d.monoxer) monoxer[k] = true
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
  const today: Today = {
    key: todayKey,
    count: activity[todayKey] ?? 0,
    minutes: Math.round(minutes),
    exams: [...exams],
    accuracy: todayTries ? Math.round(((todayTries - todayWrong) / todayTries) * 100) : null,
    monoxer: !!dl?.monoxer,
  }

  const weak = [...misses.values()]
    .sort((a, b) => b.n - a.n)
    .slice(0, 6)
    .map((m) => ({ label: m.label, n: m.n, place: placeOf(m.key) }))
  return {
    resume,
    streakDays: streakOf(activity, now),
    activity,
    monoxer,
    today,
    accuracy: tries ? Math.round(((tries - wrong) / tries) * 100) : null,
    finished,
    answers: tries,
    groups,
    weak,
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
