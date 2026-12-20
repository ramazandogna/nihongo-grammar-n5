import { computed, inject, onBeforeUnmount, onMounted, provide, ref, type InjectionKey } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter, type RouteLocationRaw } from 'vue-router'

/**
 * Keeps the open test in the URL (`?test=<id>`) so the browser's back button
 * closes the test instead of leaving the page, and asks before any way out of
 * a running test — back button, header link or the page's own back button.
 *
 * The run itself is saved by MasteryQuiz, so leaving loses nothing; the
 * question only stops a stray tap from closing the test.
 */
export function useTestRoute() {
  const route = useRoute()
  const router = useRouter()
  providePageLeaveGuard()

  /** Id of the open test, or null. */
  const testId = computed(() => (typeof route.query.test === 'string' ? route.query.test : null))
  /** Where the reader asked to go while a test was open, waiting for “leave?”. */
  const pending = ref<string | null>(null)
  let confirmed = false
  /** The open test is finished: nothing to lose, so leaving needs no question. */
  let finished = false

  function guard(to: { query: Record<string, unknown>; fullPath: string }) {
    if (!testId.value || confirmed || finished || to.query.test === testId.value) {
      confirmed = false
      return true
    }
    pending.value = to.fullPath
    return false
  }
  onBeforeRouteUpdate(guard)
  onBeforeRouteLeave(guard)

  function openTest(id: string) {
    finished = false
    router.push({ query: { ...route.query, test: id } })
  }
  /** The page's own back button: same question as the browser's. */
  function askClose() {
    const { test: _, ...rest } = route.query
    pending.value = router.resolve({ query: rest }).fullPath
    if (finished) leave()
  }
  /** Called when the run ends (MasteryQuiz's `finish` event). */
  function markFinished() {
    finished = true
  }
  /** Closing a test on purpose: the page should not reopen it on its own this visit. */
  const LEFT = `nihongo-left:${route.path}`
  const leftOnPurpose = () => {
    try {
      return sessionStorage.getItem(LEFT) === '1'
    } catch {
      return false
    }
  }
  function leave() {
    const to = pending.value
    pending.value = null
    if (!to) return
    try {
      sessionStorage.setItem(LEFT, '1')
    } catch {
      // No storage: the page may reopen the test next visit.
    }
    confirmed = true
    // Step back when the test was opened from where we are going, so the
    // history does not keep a stale “test open” entry behind the list.
    if (window.history.state?.back === to) router.back()
    else router.push(to as RouteLocationRaw)
  }
  function stay() {
    pending.value = null
  }

  return {
    testId,
    openTest,
    askClose,
    asking: computed(() => pending.value !== null),
    leave,
    stay,
    leftOnPurpose,
    markFinished,
  }
}

/**
 * A page that asks “leave the test?” itself (useTestRoute, chukyu1, past-n3)
 * says so here, so a quiz inside it does not ask a second time.
 */
const PAGE_GUARD: InjectionKey<true> = Symbol('page-leave-guard')
export function providePageLeaveGuard() {
  provide(PAGE_GUARD, true)
}

/**
 * The quiz engine's own “leave the test?”: while a run has answers and is not
 * finished, any way out — a link, the header's back, the browser's back —
 * stops on a question first. Used by MasteryQuiz and TypedQuiz, so every test
 * on the site asks the same way; quiet inside a page that already asks.
 * The run is saved after every answer, so leaving only closes it.
 */
export function useQuizLeaveGuard(running: () => boolean) {
  const router = useRouter()
  /** Where to go once the reader says leave: a route, or an in-page step back. */
  const pending = ref<string | (() => void) | null>(null)
  let confirmed = false
  if (!inject(PAGE_GUARD, false)) {
    const guard = (
      to: { path: string; fullPath: string; query: Record<string, unknown> },
      from: { path: string; query: Record<string, unknown> },
    ) => {
      // A hash-only move (an anchor) is not leaving.
      const same = to.path === from.path && JSON.stringify(to.query) === JSON.stringify(from.query)
      if (confirmed || same || !running()) {
        confirmed = false
        return true
      }
      pending.value = to.fullPath
      return false
    }
    onBeforeRouteLeave(guard)
    onBeforeRouteUpdate(guard)
    // In-page backs (StudyHeader) that close a test without a route change.
    const entry = {
      ask(go: () => void) {
        if (!running()) return false
        pending.value = go
        return true
      },
    }
    onMounted(() => openRuns.add(entry))
    onBeforeUnmount(() => openRuns.delete(entry))
  }
  return {
    asking: computed(() => pending.value !== null),
    leave() {
      const to = pending.value
      pending.value = null
      if (!to) return
      confirmed = true
      if (typeof to === 'function') {
        to()
        confirmed = false
      } else void router.push(to)
    },
    stay() {
      pending.value = null
    },
  }
}

/** Quizzes on screen that would ask before an in-page back closes them. */
const openRuns = new Set<{ ask: (go: () => void) => boolean }>()
/**
 * An in-page back (StudyHeader) closing a section: when a test in it has
 * answers and is not finished, its quiz asks first; otherwise `go` runs now.
 */
export function askBeforeLeaving(go: () => void) {
  for (const r of openRuns) if (r.ask(go)) return
  go()
}
