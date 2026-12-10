import { dayKey, logSession } from './study-log'

/** Where a section's "learned" mark lives. */
export const learnedKey = (path: string, id: string | number) => `nihongo-learned:${path}:${id}`

/**
 * Write one 'learned' session to the study diary for `key`, unless one was
 * already written for it today (tracked in `<key>:day`). Called when a
 * "learned"/"studied" stamp is ticked on; unticking never takes points back.
 */
export function logLearnedOnce(key: string, s: Pick<Storage, 'getItem' | 'setItem'> | null = safeStore()) {
  const today = dayKey()
  try {
    if (s?.getItem(`${key}:day`) === today) return
    s?.setItem(`${key}:day`, today)
  } catch {
    // No storage: log anyway, at most once per tick.
  }
  logSession({ kind: 'learned', minutes: undefined }, s)
}

function safeStore() {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}
