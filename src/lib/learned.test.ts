import { describe, expect, it } from 'vitest'

import { learnedKey, logLearnedOnce } from './learned'
import { readLog } from './study-log'

class Mem {
  m = new Map<string, string>()
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, v)
  }
}

describe('logLearnedOnce', () => {
  it('builds the section key', () => {
    expect(learnedKey('/n5/', 'te-form')).toBe('nihongo-learned:/n5/:te-form')
  })
  it('logs a section once per day', () => {
    const s = new Mem()
    logLearnedOnce('k', s)
    const first = s.getItem('k:day')
    expect(first).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    logLearnedOnce('k', s)
    expect(s.getItem('k:day')).toBe(first)
    const days = Object.values(readLog(s))
    expect(days).toHaveLength(1)
    expect(days[0]!.sessions.map((x) => x.kind)).toEqual(['learned'])
  })
})
