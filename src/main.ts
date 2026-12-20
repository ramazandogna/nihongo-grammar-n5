import { ViteSSG } from 'vite-ssg'
import { setThemeStorageKey, useTheme } from 'rei-kit'

import App from './App.vue'
import { routes } from './routes'
import { loadPrefs } from './lib/prefs'
import { installErrorBar, showError } from './lib/error-bar'
import { importTransfer, showTransferNotice, takeTransferFromUrl } from './lib/transfer'
import { printSignature } from './signature'

import './assets/main.css'

// Before anything reads a preference: two rei-kit apps on one origin would
// otherwise share a theme setting.
setThemeStorageKey('nihongo-theme')

// Progress sent along by the old GitHub Pages address (see lib/transfer.ts).
// Out of the URL now, before the router reads it.
const transfer = takeTransferFromUrl()

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, _from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 130 }
      return { top: 0 }
    },
  },
  async ({ app, router, isClient }) => {
    // Merged before anything reads storage: vite-ssg waits for this function
    // before it installs the router and mounts the app.
    if (isClient && transfer) {
      const result = await importTransfer(transfer)
      router.isReady().then(() => showTransferNotice(result))
    }

    // Errors inside Vue (event handlers, lifecycle hooks) do not reach
    // window.onerror; send both to the on-screen bar.
    if (isClient) {
      printSignature()
      installErrorBar()
      app.config.errorHandler = (err) => {
        console.error(err)
        showError(err)
      }
      router.onError((err) => showError(err))
      // After a deploy, an open tab may ask for a chunk that no longer exists:
      // reload once to get the new HTML instead of showing a broken page.
      // Loaded fine: a later deploy may reload again.
      router.isReady().then(() =>
        setTimeout(() => {
          try {
            sessionStorage.removeItem('nihongo-left:reloaded')
          } catch {
            // nothing to clear
          }
        }, 5000),
      )
      window.addEventListener('vite:preloadError', (e) => {
        try {
          if (sessionStorage.getItem('nihongo-left:reloaded') === '1') return
          sessionStorage.setItem('nihongo-left:reloaded', '1')
        } catch {
          return
        }
        e.preventDefault()
        window.location.reload()
      })
    }

    // The theme controller's watcher belongs to whichever scope first calls
    // useTheme(). Called from a page's layout, it died with that page on the
    // first navigation: the button kept changing the preference but nothing
    // wrote `.dark` to <html> any more, until a reload. Created here, outside
    // every component, it lives as long as the app.
    if (isClient) useTheme()

    // The boot screen (index.html) leaves once the first page is ready, after
    // its short show; later loads in the same tab skip it.
    if (isClient)
      router.isReady().then(() => {
        const boot = document.getElementById('boot')
        if (!boot) return
        if (document.documentElement.classList.contains('boot-en')) {
          const t = document.getElementById('boot-text')
          if (t?.firstChild) t.firstChild.textContent = 'loading'
        }
        setTimeout(() => {
          boot.classList.add('is-done')
          setTimeout(() => boot.remove(), 500)
          try {
            sessionStorage.setItem('rn-boot', '1')
          } catch {
            // shown again next load
          }
        }, Math.max(0, 1500 - performance.now()))
      })

    // After hydration, so the first client render matches the prerendered HTML.
    if (isClient) router.isReady().then(() => setTimeout(loadPrefs))
  },
)
