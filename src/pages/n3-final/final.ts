import { isExamState, score, type ExamItem } from '@/engine/exam'
import type { ExamSection } from '@/pages/past-n3/types'

/** Data shapes of src/pages/n3-final/data/*.json (Turkish text, site notation). */
export interface MiniQ {
  q: string
  opts: string[]
  a: number
  why: string
}
export interface Grammar {
  id: string
  title: string
  priority: 1 | 2 | 3
  importance: string
  weak?: boolean
  meaning: string
  formation: string[]
  logic: string
  examples: [string, string][]
  compare?: { with: string[]; rows: string[][] }
  exam: MiniQ
  expects: string
  solve: string
  mistake: string
  memory: string
  sheet?: string
}
export interface Sheet {
  id: string
  title: string
  items: string[]
  meaning: string
  attach: string[]
  examples: [string, string][]
  table: string[][]
  traps: string[]
  mini: MiniQ
}
export interface Plan {
  days: {
    day: number
    title: string
    study: string[]
    grammar: string[]
    sheets: string[]
    questions: number
    memorize: string[]
    beforeSleep: string[]
  }[]
  note?: string
}
export interface Cheat {
  rows: string[][]
}
export interface Strategy {
  id: string
  title: string
  asks: string
  identify: string
  clue: string
  eliminate: string
  trap: string
  fastest: string
  example: MiniQ
}
export interface Analysis {
  materials: { file: string; what: string; readable: boolean; notes: string }[]
  missing: string[]
  weaknesses: { topic: string; evidence: string; advice: string }[]
  keyIssues: string[]
}
export interface PracticeQ extends MiniQ {
  topic: string
}

/** The diagnostic is saved by JlptExam under `nihongo-exam:${EXAM_ID}:${section.id}`. */
export const EXAM_ID = 'n3final'

/** Per-topic result of the submitted diagnostic (topic = group title), or empty if not submitted. */
export function examTopicScores(section: ExamSection, store: Storage | null = safeStorage()) {
  const out = new Map<string, { right: number; total: number }>()
  if (!store) return out
  try {
    const v: unknown = JSON.parse(store.getItem(`nihongo-exam:${EXAM_ID}:${section.id}`) ?? 'null')
    if (!isExamState(v) || !v.submitted) return out
    const items = new Map<string, ExamItem>()
    for (const g of section.groups)
      for (const q of g.items) {
        const id = `${section.id}:${q.no}`
        items.set(id, { id, no: q.no, answer: q.a, options: q.opts.length, topic: g.title ?? section.title })
      }
    for (const t of score(v, items).topics) out.set(t.topic, { right: t.correct, total: t.total })
  } catch {
    // Unreadable: nothing measured yet.
  }
  return out
}
function safeStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

/**
 * Never "mastered" from one right answer: the diagnostic must be all right
 * and the targeted practice (every item right twice) at 85% or more.
 */
export function mastery(diag: number | null, drill: number | null): 'none' | 'weak' | 'building' | 'mastered' {
  if (diag === null && drill === null) return 'none'
  if (diag === 100 && drill !== null && drill >= 85) return 'mastered'
  if ((diag !== null && diag < 60) || (drill !== null && drill < 75)) return 'weak'
  return 'building'
}
