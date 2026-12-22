import { toDateKey } from 'rei-kit'

import { requestSync } from './sync'

/**
 * The study diary: what was studied on which local day, beyond the tests the
 * quiz engine already records. Monoxer, reading, listening and watching (done outside
 * the site) are counted by hand per day; the
 * term-exam module logs its sessions here. The home calendar adds these to the
 * finished tests to colour each day — more things studied, darker square.
 *
 * Browser storage only, every access guarded.
 */
export const STUDY_LOG = 'nihongo-studylog'

export interface Session {
  /** ISO time it ended. */
  at: string
  /** What kind of study: 'exam-prep', 'roleplay', 'sakubun', 'speech', 'quiz', … */
  kind: string
  minutes?: number
  /** Term-exam id it was for (chukyu1 exam ids). */
  exam?: string
  correct?: number
  total?: number
}
/** Things studied outside the site, counted per day: Monoxer tests, reading units, listening units, watching (Netflix, YouTube…). */
export type Extra = 'monoxer' | 'reading' | 'listening' | 'watching'
export type Extras = Record<Extra, number>
export const EXTRAS: readonly Extra[] = ['monoxer', 'reading', 'listening', 'watching']
/** Most a stepper goes up to in one day. */
export const EXTRA_MAX = 20

export interface DayLog {
  /** The older Monoxer tick (before counts): `true` reads as one Monoxer test. Kept in step with `counts.monoxer`. */
  monoxer?: boolean
  counts?: Partial<Extras>
  sessions: Session[]
}
export type StudyLog = Record<string, DayLog>

type Store = Pick<Storage, 'getItem' | 'setItem'>
const store = (): Store | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

export function readLog(s: Pick<Storage, 'getItem'> | null = store()): StudyLog {
  try {
    const v = JSON.parse(s?.getItem(STUDY_LOG) ?? 'null') as unknown
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as StudyLog) : {}
  } catch {
    return {}
  }
}
function write(log: StudyLog, s: Store | null = store()) {
  try {
    s?.setItem(STUDY_LOG, JSON.stringify(log))
    requestSync()
  } catch {
    // Not kept: storage full or blocked.
  }
}
export const dayKey = (d = new Date()) => toDateKey(d)

/** Record one study session today. */
export function logSession(x: Omit<Session, 'at'> & { at?: string }, s: Store | null = store()) {
  const at = x.at ?? new Date().toISOString()
  const k = dayKey(new Date(at))
  const log = readLog(s)
  const d = log[k] ?? { sessions: [] }
  d.sessions = [...(d.sessions ?? []), { ...x, at }]
  log[k] = d
  write(log, s)
}

const clampCount = (v: unknown) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(EXTRA_MAX, Math.max(0, Math.round(v))) : 0

/**
 * A day's outside-the-site counts. A day saved before counts existed has only
 * `monoxer: true`, which reads as one Monoxer test; `counts.monoxer`, once
 * written, wins.
 */
export function extrasOf(d: Partial<DayLog> | null | undefined): Extras {
  const c = d && typeof d.counts === 'object' && d.counts ? d.counts : {}
  return {
    monoxer: 'monoxer' in c ? clampCount(c.monoxer) : d?.monoxer === true ? 1 : 0,
    reading: clampCount(c.reading),
    listening: clampCount(c.listening),
    watching: clampCount(c.watching),
  }
}

/** Set one outside count (0…EXTRA_MAX) for a day, today by default. */
export function setCount(kind: Extra, n: number, key = dayKey(), s: Store | null = store()) {
  const log = readLog(s)
  const d = log[key] ?? { sessions: [] }
  const counts = { ...extrasOf(d), [kind]: clampCount(n) }
  d.counts = counts
  d.monoxer = counts.monoxer > 0
  if (!Array.isArray(d.sessions)) d.sessions = []
  log[key] = d
  write(log, s)
}

/** Tick / untick "I studied on Monoxer" for a day (today by default): at least one Monoxer test, or none. */
export function setMonoxer(on: boolean, key = dayKey(), s: Store | null = store()) {
  const cur = extrasOf(readLog(s)[key]).monoxer
  setCount('monoxer', on ? Math.max(1, cur) : 0, key, s)
}

/** One Monoxer test is a full study session of its own, so it weighs as much as three tests. */
export const MONOXER_WEIGHT = 3
/** How many things were studied that day from the diary: each Monoxer test counts MONOXER_WEIGHT, each session 1. */
export const diaryCount = (d: DayLog | undefined) =>
  d ? extrasOf(d).monoxer * MONOXER_WEIGHT + (Array.isArray(d.sessions) ? d.sessions.length : 0) : 0
