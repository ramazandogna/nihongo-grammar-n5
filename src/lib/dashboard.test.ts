import { describe, expect, it } from 'vitest'

import {
  activityLevel,
  badgeOf,
  dayPoints,
  groupProgress,
  nextExam,
  placeOf,
  pointsLevel,
  POINTS,
  summarize,
  TEST_TOTALS,
  trDay,
  weakItems,
} from './dashboard'
import { extrasOf, readLog, setCount, setMonoxer, STUDY_LOG } from './study-log'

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
    // 洗 was solved again in the latest attempt, so it is no longer worth reviewing.
    expect(r.weak).toEqual([])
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

  it('shades by points: >0, 3, 6, 10, 15+', () => {
    expect([0, 0.5, 2.5, 3, 5.5, 6, 9.5, 10, 14.5, 15, 40].map(pointsLevel)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5])
    expect(activityLevel).toBe(pointsLevel)
  })

  it('points model', () => {
    expect(POINTS).toEqual({ test: 1, run: 0.5, exam: 1, learned: 1, monoxer: 3, reading: 3, listening: 3 })
    expect(
      dayPoints({
        tests: 2,
        runs: 1,
        examSessions: 1,
        learned: 2,
        extras: { monoxer: 2, reading: 1, listening: 0 },
      }),
    ).toBe(2 + 0.5 + 1 + 2 + 6 + 3)
  })

  it('badges: two extras ⭐, three 🌟, three and 15+ points 👑', () => {
    expect(badgeOf({ monoxer: 1, reading: 0, listening: 0 }, 20)).toBeNull()
    expect(badgeOf({ monoxer: 1, reading: 1, listening: 0 }, 6)).toBe('star')
    expect(badgeOf({ monoxer: 1, reading: 1, listening: 1 }, 9)).toBe('shine')
    expect(badgeOf({ monoxer: 2, reading: 2, listening: 1 }, 15)).toBe('crown')
  })

  it('diary: old monoxer:true is one Monoxer test; counts, learned sessions and badges', () => {
    const s = new Mem()
    s.setItem(
      STUDY_LOG,
      JSON.stringify({
        '2026-12-08': { monoxer: true, sessions: [] },
        '2026-12-09': {
          counts: { monoxer: 2, reading: 1, listening: 1 },
          sessions: [
            { at: '2026-12-09T11:00:00', kind: 'learned' },
            { at: '2026-12-09T12:00:00', kind: 'roleplay', exam: 'biz_roleplay' },
          ],
        },
      }),
    )
    const r = summarize(s, new Date('2026-12-09T20:00:00'))
    expect(r.days['2026-12-08']).toMatchObject({ points: 3, level: 2, badge: null })
    expect(r.days['2026-12-08']!.extras.monoxer).toBe(1)
    // 6 + 3 + 3 + 1 learned + 1 exam session
    expect(r.today).toMatchObject({ points: 14, level: 4, badge: 'shine', learned: 1, examSessions: 1 })
    expect(r.monoxer).toEqual({ '2026-12-08': true, '2026-12-09': true })
  })

  it('study log: steppers keep the old tick readable and in step', () => {
    const s = new Mem()
    s.setItem(STUDY_LOG, JSON.stringify({ '2026-12-01': { monoxer: true, sessions: [{ at: 'x', kind: 'quiz' }] } }))
    expect(extrasOf(readLog(s)['2026-12-01'])).toEqual({ monoxer: 1, reading: 0, listening: 0 })
    setCount('reading', 3, '2026-12-01', s)
    let d = readLog(s)['2026-12-01']!
    expect(d.counts).toEqual({ monoxer: 1, reading: 3, listening: 0 })
    expect(d.monoxer).toBe(true)
    expect(d.sessions).toHaveLength(1)
    setCount('monoxer', 0, '2026-12-01', s)
    setCount('listening', 99, '2026-12-01', s)
    d = readLog(s)['2026-12-01']!
    expect(d.monoxer).toBe(false)
    expect(extrasOf(d)).toEqual({ monoxer: 0, reading: 3, listening: 20 })
    setMonoxer(true, '2026-12-02', s)
    expect(extrasOf(readLog(s)['2026-12-02'])).toMatchObject({ monoxer: 1 })
  })

  it('review list: misses drop out once the latest attempt solved them', () => {
    const a = (at: string, misses: { label: string; n: number }[]) => ({ at, tries: 5, wrong: misses.length, misses })
    const w = weakItems([
      [
        'kb2:u1',
        [
          a('2026-12-01T10:00:00', [
            { label: '洗', n: 2 },
            { label: '港', n: 1 },
          ]),
          a('2026-12-02T10:00:00', [{ label: '港', n: 2 }]),
        ],
      ],
      ['kb2:u2', [a('2026-12-03T10:00:00', [{ label: '湖', n: 1 }])]],
    ])
    expect(w.map((x) => [x.label, x.n])).toEqual([
      ['港', 3],
      ['湖', 1],
    ])
  })

  it('block progress: finished tests over known tests per page', () => {
    const p = groupProgress(['kb2:u1', 'kb2:u2', 'radikaller:a'], ['radikaller:b', 'kb2:u2'])
    // kanji: Kanji Book 2 counts its 30 tests, radikaller the 2 seen
    expect(p.kanji.done).toBe(3)
    expect(p.kanji.total).toBe(TEST_TOTALS['/kanji-book-2/']! + 2)
    expect(p.kanji.percent).toBe(Math.round((3 / p.kanji.total) * 100))
    expect(p.phrases.done).toBe(0)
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
