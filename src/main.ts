import { ViteSSG } from 'vite-ssg'
import { setMaterialStorageKey, setPaletteStorageKey, setThemeStorageKey, useMaterial, usePalette, useTheme } from 'rei-kit'

import App from './App.vue'
import { routes } from './routes'
import { loadPrefs } from './lib/prefs'
import { installErrorBar, showError } from './lib/error-bar'
import { importTransfer, showTransferNotice, takeTransferFromUrl } from './lib/transfer'
import { printSignature } from './signature'
import { markBooted } from './lib/drop-in'

import './assets/main.css'

// Before anything reads a preference: two rei-kit apps on one origin would
// otherwise share a theme setting.
setThemeStorageKey('nihongo-theme')
// One palette and one material for the whole app, chosen in the menu.
setPaletteStorageKey('nihongo-palette')
setMaterialStorageKey('nihongo-material')

// Progress sent along by the old GitHub Pages address (see lib/transfer.ts).
// Out of the URL now, before the router reads it.
const transfer = takeTransferFromUrl()

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, _from, saved) {
      // Back where we were: the page coming in may still be loading or
      // sliding in, so wait (up to ~1.5 s) until it is tall enough to scroll there.
      if (saved)
        return new Promise((resolve) => {
          let frames = 90
          const ready = () =>
            document.documentElement.scrollHeight >= saved.top + innerHeight || !frames--
              ? resolve(saved)
              : requestAnimationFrame(ready)
          ready()
        })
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
      // iOS Safari applies :active only under a touchstart listener: the
      // press effects (main.css, hover: none) need one on the document.
      document.addEventListener('touchstart', () => {}, { passive: true })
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
    if (isClient) {
      useTheme()
      // Same for the palette and the material picked in the menu. Nothing
      // chosen yet: the app's default look, Dracula on the soft material
      // (index.html paints the same before this runs).
      try {
        if (!localStorage.getItem('nihongo-palette')) localStorage.setItem('nihongo-palette', 'dracula')
        if (!localStorage.getItem('nihongo-material')) localStorage.setItem('nihongo-material', 'soft')
      } catch {
        // storage blocked: rei-kit's own defaults
      }
      usePalette()
      useMaterial()
    }

    // The boot screen (index.html): once the first page is ready and the logo
    // has come in (about 2.2 s from the start of the load), its pieces leave
    // one by one (.is-going, about 1.1 s), then it lifts.
    if (isClient)
      router.isReady().then(() => {
        const boot = document.getElementById('boot')
        if (!boot) return
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches
        setTimeout(() => {
          boot.classList.add('is-going')
          setTimeout(() => {
            boot.classList.add('is-done')
            // The page's sections start falling in as the screen lifts (lib/drop-in.ts).
            markBooted()
            setTimeout(() => boot.remove(), 700)
          }, still ? 0 : 1100)
        }, Math.max(0, 2200 - performance.now()))
      })

    // After hydration, so the first client render matches the prerendered HTML.
    if (isClient) router.isReady().then(() => setTimeout(loadPrefs))
  },
)
