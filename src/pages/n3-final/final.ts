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
export interface PracticeQ extends MiniQ {
  topic: string
}

/** The diagnostic is saved by JlptExam under `nihongo-exam:${EXAM_ID}:${section.id}`. */
export const EXAM_ID = 'n3final'
