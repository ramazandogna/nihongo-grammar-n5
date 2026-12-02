import { describe, expect, it } from 'vitest'
import { mastery } from './final'

describe('mastery', () => {
  it('needs both a full diagnostic and strong practice', () => {
    expect(mastery(null, null)).toBe('none')
    expect(mastery(100, null)).toBe('building')
    expect(mastery(100, 90)).toBe('mastered')
    expect(mastery(50, 90)).toBe('weak')
    expect(mastery(80, 70)).toBe('weak')
    expect(mastery(80, 80)).toBe('building')
  })
})
