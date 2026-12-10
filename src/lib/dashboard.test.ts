import { describe, expect, it } from 'vitest'

import { activityLevel, nextExam, placeOf, summarize, trDay } from './dashboard'
import { STUDY_LOG } from './study-log'

class Mem {
  m = new Map<string, string>()
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, v)
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null
  }
  get length() {
    return this.m.size
  }
}
const run = (at: string) =>
  JSON.stringify({
    pool: [1, 2],
    queue: [2],
    counts: [
      [1, 1],
      [2, 0],
    ],
    current: 1,
    question: { prompt: 'x', options: ['a', 'b'], answer: 0 },
    order: [0, 1],
    picked: null,
    tries: 1,
    wrong: 0,
    misses: [],
    at,
  })

describe('dashboard', () => {
  it('maps storage keys to pages; radikaller reopens the exact test', () => {
    expect(placeOf('radikaller:kan15-3')).toMatchObject({
      to: { path: '/radikaller/', query: { test: 'kan15-3' } },
      exact: true,
    })
    expect(placeOf('past-n3:2023-12:c1')?.to.path).toBe('/past-n3/')
    expect(placeOf('/blue-book/1-1:quiz')?.to.path).toBe('/blue-book/')
    expect(placeOf('/n4/13-15/x')?.to.path).toBe('/n4/13-15/')
    expect(placeOf('nothing')).toBeNull()
  })

  it('continue = most recent unfinished run; stats from history', () => {
    const s = new Mem()
    s.setItem('nihongo-run:radikaller:rad15-1', run('2026-11-10T10:00:00'))
    s.setItem('nihongo-run:matsuya:menu', run('2026-11-12T10:00:00'))
    s.setItem('nihongo-run:broken', '{')
    s.setItem(
      'nihongo-history:radikaller:rad15-2',
      JSON.stringify([
        { at: '2026-11-13T09:00:00', tries: 10, wrong: 2, misses: [{ label: '洗', n: 2 }] },
        { at: '2026-11-14T09:00:00', tries: 10, wrong: 0, misses: [] },
      ]),
    )
    const r = summarize(s, new Date('2026-11-14T20:00:00'))
    expect(r.resume?.key).toBe('matsuya:menu')
    expect(r.resume?.percent).toBe(25)
    expect(r.accuracy).toBe(90)
    expect(r.finished).toBe(2)
    expect(r.groups.kanji.finished).toBe(2)
    expect(r.streakDays).toBe(3) // 12, 13, 14
    expect(r.weak[0]).toMatchObject({ label: '洗', n: 2 })
  })

  it('calendar counts things studied, not answers; diary and Monoxer count too', () => {
    const s = new Mem()
    s.setItem('nihongo-run:matsuya:menu', run('2026-12-09T08:00:00'))
    s.setItem(
      'nihongo-history:/blue-book/1-1:quiz',
      JSON.stringify([
        { at: '2026-12-09T09:00:00', tries: 40, wrong: 10, misses: [] },
        { at: '2026-12-09T10:00:00', tries: 10, wrong: 0, misses: [] },
        { at: '2026-12-07T10:00:00', tries: 30, wrong: 0, misses: [] },
      ]),
    )
    s.setItem('nihongo-exam:2023-12:c1', JSON.stringify({ startedAt: '2026-12-06T10:00:00', submitted: true }))
    s.setItem(
      STUDY_LOG,
      JSON.stringify({
        '2026-12-09': {
          monoxer: true,
          sessions: [
            { at: '2026-12-09T11:00:00', kind: 'roleplay', minutes: 15, exam: 'biz_roleplay' },
            { at: '2026-12-09T12:00:00', kind: 'quiz', minutes: 10, exam: 'biz_kijutsu', correct: 8, total: 10 },
          ],
        },
        '2026-12-08': { monoxer: true, sessions: [] },
      }),
    )
    const r = summarize(s, new Date('2026-12-09T20:00:00'))
    // 0.5 run + 2 tests + 2 sessions + Monoxer (weighs 3)
    expect(r.activity['2026-12-09']).toBe(7.5)
    expect(r.activity['2026-12-08']).toBe(3)
    expect(r.activity['2026-12-07']).toBe(1)
    expect(r.activity['2026-12-06']).toBe(1)
    expect(r.streakDays).toBe(4)
    expect(r.monoxer).toEqual({ '2026-12-09': true, '2026-12-08': true })
    expect(r.today).toMatchObject({ key: '2026-12-09', count: 7.5, minutes: 25, monoxer: true })
    expect(r.today.exams).toEqual(['biz_roleplay', 'biz_kijutsu'])
    // (50 - 10 + 10 - 2) / 60
    expect(r.today.accuracy).toBe(80)
  })

  it('an unfinished test alone is a light day and keeps the streak', () => {
    const s = new Mem()
    s.setItem('nihongo-run:matsuya:menu', run('2026-12-08T08:00:00'))
    const r = summarize(s, new Date('2026-12-09T08:00:00'))
    expect(r.activity['2026-12-08']).toBe(0.5)
    expect(r.streakDays).toBe(1)
    expect(r.today.count).toBe(0)
    expect(r.today.accuracy).toBeNull()
  })

  it('shades: 0.5 lightest, 1, 2, 3–4, 5+', () => {
    expect([0, 0.5, 1, 2, 3, 4, 5, 9].map(activityLevel)).toEqual([0, 1, 2, 3, 4, 4, 5, 5])
  })

  it('term exam countdown', () => {
    const cal = [
      { date: '2026-12-11', exams: [] },
      { date: '2026-12-14', exams: [{ id: 'biz_roleplay' }, { id: 'biz_kijutsu' }] },
      { date: '2026-12-18', exams: [{ id: 'x', title_jp: 'テスト' }] },
    ]
    expect(nextExam(cal, new Date('2026-12-09T23:00:00'))).toEqual({
      state: 'next',
      date: '2026-12-14',
      names: ['ロールプレイ', '記述テスト'],
      days: 5,
    })
    expect(nextExam(cal, new Date('2026-12-18T15:00:00'))).toMatchObject({ names: ['テスト'], days: 0 })
    expect(nextExam(cal, new Date('2026-12-19T09:00:00'))).toEqual({ state: 'done' })
    expect(nextExam([], new Date())).toEqual({ state: 'none' })
    expect(trDay('2026-12-14')).toBe('14 Ara Pzt')
  })

  it('empty or blocked storage is harmless', () => {
    expect(summarize(null).resume).toBeNull()
    expect(summarize(new Mem()).accuracy).toBeNull()
  })
})
