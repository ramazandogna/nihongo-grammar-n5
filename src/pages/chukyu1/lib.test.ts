import { describe, expect, it } from 'vitest'

import {
  boxSource,
  convertData,
  daysUntil,
  getProgress,
  isAccepted,
  mistakes,
  nextExamDay,
  normalize,
  orderPieces,
  orderRight,
  prioritize,
  PROGRESS_KEY,
  readiness,
  recordResults,
  bumpRehearsal,
  setExamField,
  togglePlan,
  toNotation,
} from './lib'
import { DATA, EXAMS, ITEMS, examSets, readinessIds } from './content'
import { plain } from '@/lib/ruby'

class Mem {
  m = new Map<string, string>()
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, v)
  }
}

describe('toNotation', () => {
  it('puts the reading on the kanji block before it', () => {
    expect(toNotation('新入社員歓迎会{しんにゅうしゃいんかんげいかい}のお知{し}らせ')).toBe(
      '{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせ',
    )
    expect(toNotation('お見{み}えになる')).toBe('お{見|み}えになる')
  })
  it('never leaves a raw brace', () => {
    expect(toNotation('ab{x}c')).toBe('abc')
  })
  it('converts the whole data with no stray braces', () => {
    const walk = (x: unknown): string[] =>
      typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(walk) : x && typeof x === 'object' ? Object.values(x).flatMap(walk) : []
    const { meta, progress_schema: _, ...rest } = DATA as unknown as Record<string, unknown> & { meta: Record<string, unknown> }
    const { furigana_format: __, ...m } = meta
    for (const s of walk({ ...rest, m })) expect(plain(s)).not.toMatch(/[{}]/)
    expect(convertData({ a: ['漢{かん}'] })).toEqual({ a: ['{漢|かん}'] })
  })
})

describe('answer checking', () => {
  it('ignores punctuation, spaces and width', () => {
    expect(normalize('先輩、来ていただけませんか。')).toBe(normalize('先輩 来ていただけませんか'))
    expect(isAccepted('ｾﾝﾎﾟｳ', 'センポウ')).toBe(true)
    expect(isAccepted('昼ごはんはもうめしあがりましたか？', '昼ご飯はもう召し上がりましたか。', ['昼ごはんはもうめしあがりましたか'])).toBe(true)
    expect(isAccepted('', 'a')).toBe(false)
  })
  it('splits and checks order questions', () => {
    const q = DATA.question_bank.find((x) => x.id === 'q056')!
    const pieces = orderPieces(q.prompt).map(plain)
    expect(pieces).toEqual(['では', '確認してから', '召し上がれないものを', '予約いたします'])
    expect(orderRight(['では', '召し上がれないものを', '確認してから', '予約いたします'], q.answer!)).toBe(true)
    expect(orderRight(pieces, q.answer!)).toBe(false)
    const q58 = DATA.question_bank.find((x) => x.id === 'q058')!
    const p58 = orderPieces(q58.prompt).map(plain)
    const right = ['私は〜と思います', 'なぜならば〜からです', 'たとえば〜', '確かに〜', 'しかし〜', 'ですから〜']
    expect([...p58].sort()).toEqual([...right].sort())
    expect(orderRight(right, q58.answer!)).toBe(true)
  })
  it('finds the box word a changed form comes from', () => {
    const box = ['かける', 'もうける', 'おみえになる', 'めしあがる', '承知いたしました']
    expect(boxSource({ answer: 'めしあがれない' }, box)).toBe('めしあがる')
    expect(boxSource({ answer: 'かけた' }, box)).toBe('かける')
    expect(boxSource({ answer: 'おみえになります' }, box)).toBe('おみえになる')
    expect(boxSource({ answer: '承知いたしました' }, box)).toBe('承知いたしました')
  })
})

describe('progress', () => {
  it('records answers, readiness and the day', () => {
    const s = new Mem()
    const now = new Date(2026, 11, 10, 12)
    recordResults('biz_kijutsu', [{ id: 'a', ok: true }, { id: 'b', ok: false }], 12, s, now)
    const p = getProgress(s)
    expect(p.per_item.a).toMatchObject({ attempts: 1, correct: 1, last_ok: true, next_due: '2026-12-11' })
    expect(p.per_item.b).toMatchObject({ attempts: 1, correct: 0, last_ok: false, next_due: '2026-12-10' })
    expect(p.per_day['2026-12-10']).toMatchObject({ studied: true, minutes: 12, items_done: 2, accuracy: 0.5, exam_ids_touched: ['biz_kijutsu'] })
    expect(readiness(p, ['a', 'b', 'c', 'd'])).toBe(25)
    expect(s.m.has(PROGRESS_KEY)).toBe(true)
  })
  it('puts mistakes first, the written-test ones before the rest', () => {
    const s = new Mem()
    const now = new Date(2026, 11, 14, 12)
    recordResults('biz_achievement', [{ id: 'x', ok: false }], 0, s, now)
    recordResults('biz_kijutsu', [{ id: 'y', ok: false }, { id: 'z', ok: true }], 0, s, now)
    const p = getProgress(s)
    expect(mistakes(p, ['x', 'y', 'z'], 'biz_kijutsu', '2026-12-14')).toEqual(['y', 'x'])
    expect(prioritize(p, ['new', 'z', 'x', 'y'], 'biz_kijutsu', '2026-12-14')).toEqual(['y', 'x', 'new', 'z'])
  })
  it('counts rehearsals and keeps fields and plan ticks', () => {
    const s = new Mem()
    bumpRehearsal('biz_roleplay', 'A', 5, s)
    bumpRehearsal('biz_roleplay', 'A', 0, s)
    bumpRehearsal('speech_jikan', 'speech', 3, s)
    bumpRehearsal('sakubun_ikenbun', 'sakubun', 45, s)
    setExamField('speech_jikan', 'note', 'x', s)
    togglePlan('2026-12-10', 1, s)
    const p = getProgress(s)
    expect(p.per_exam.biz_roleplay!.roleplay_rehearsals.A).toBe(2)
    expect(p.per_exam.speech_jikan!.speech_rehearsals).toBe(1)
    expect(p.per_exam.speech_jikan!.note).toBe('x')
    expect(p.per_exam.sakubun_ikenbun!.sakubun_attempts).toBe(1)
    expect(p.plan_done['2026-12-10']).toEqual([1])
    togglePlan('2026-12-10', 1, s)
    expect(getProgress(s).plan_done['2026-12-10']).toEqual([])
  })
})

describe('dates', () => {
  it('counts down to the next exam day', () => {
    expect(daysUntil('2026-12-14', '2026-12-09')).toBe(5)
    expect(nextExamDay(DATA.calendar, '2026-12-09')).toMatchObject({ days: 5, day: { date: '2026-12-14' } })
    // 11 Dec has no exam: skipped.
    expect(nextExamDay(DATA.calendar, '2026-12-11')!.day.date).toBe('2026-12-14')
    expect(nextExamDay(DATA.calendar, '2026-12-19')).toBeNull()
  })
})

describe('content', () => {
  it('builds valid questions for every choice item', () => {
    for (const it of ITEMS.values()) {
      if (it.kind !== 'choice') continue
      for (let n = 0; n < 5; n++) {
        const q = it.build()
        expect(q.options.length, it.id).toBeGreaterThanOrEqual(2)
        expect(q.options[q.answer], it.id).toBeTruthy()
        expect(new Set(q.options.map(plain)).size, it.id).toBe(q.options.length)
      }
    }
  })
  it('gives each item a unique label (the mistakes are read back by label)', () => {
    const labels = [...ITEMS.values()].map((x) => x.label)
    expect(new Set(labels).size).toBe(labels.length)
  })
  it('only asks an exam its own bank questions', () => {
    for (const e of EXAMS)
      for (const s of examSets(e.id).filter((x) => x.id.startsWith('bank')))
        for (const id of s.ids) expect(DATA.question_bank.find((q) => `q:${q.id}` === id)!.exam_ids).toContain(e.id)
    expect(readinessIds('dokkai_chokai')).toEqual([])
    expect(readinessIds('biz_kijutsu').length).toBeGreaterThan(100)
  })
})
