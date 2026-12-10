import { ref } from 'vue'
import type { Router } from 'vue-router'

/**
 * Which way the last navigation went, for the directional route transition
 * (App.vue, main.css `route-*`). vue-router keeps `history.state.position`:
 * it grows on a push and drops on browser back, a swipe or `router.back()`.
 * An up-navigation made with `router.push` counts as back only through
 * `markBack()`, called just before it. SSR-safe: nothing runs without a window.
 */
export const navDir = ref<'forward' | 'back' | 'none'>('none')

let lastPos = 0
let forced: null | 'back' = null

/** The next navigation is an up-step: animate it as back. */
export const markBack = () => {
  forced = 'back'
}

export function installNavDirection(router: Router) {
  if (typeof window === 'undefined') return
  lastPos = (history.state?.position as number | undefined) ?? 0
  router.afterEach((_to, from, fail) => {
    // The first paint (and a failed navigation) plays nothing.
    if (fail || !from.matched.length) {
      navDir.value = 'none'
      forced = null
      return
    }
    const pos = (history.state?.position as number | undefined) ?? lastPos
    navDir.value = forced ?? (pos < lastPos ? 'back' : pos > lastPos ? 'forward' : 'none')
    lastPos = pos
    forced = null
  })
}
