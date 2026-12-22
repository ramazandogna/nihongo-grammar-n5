import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/**
 * Sections fall into place, top to bottom: on the first load once the boot
 * screen has lifted, after that as each one scrolls into view. Every page
 * gets it from SiteLayout; a page marks nothing.
 *
 * What falls: each direct child of the root, or, for a child that marks
 * sections of its own with `data-drop` (the home dashboard), those sections.
 * State lives in a `data-drop` attribute, never a class, so Vue's own class
 * and style patches never wipe it: `wait` (hidden, before its turn), `in` (falling), `fade`
 * (a block holding a fixed bar only fades, since a moving ancestor would
 * carry the bar along). Nothing happens without JavaScript, or for a reader
 * who asked for less motion: the prerendered page simply shows.
 */
const BOOT_EVENT = 'reinihongo:booted'
const STEP = 90
const FIXED_INSIDE = '.ftabs, .pager-nav, .to-top'

/** main.ts calls this when the boot screen has gone. */
export function markBooted() {
  document.documentElement.dataset.booted = ''
  window.dispatchEvent(new Event(BOOT_EVENT))
}

function whenBooted(): Promise<void> {
  if (!document.getElementById('boot') || 'booted' in document.documentElement.dataset) return Promise.resolve()
  return new Promise((ok) => window.addEventListener(BOOT_EVENT, () => ok(), { once: true }))
}

export function useDropIn(root: Ref<{ $el?: Element } | Element | null>) {
  let io: IntersectionObserver | null = null
  onMounted(async () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = root.value
    const el = r instanceof Element ? r : (r?.$el ?? null)
    if (!(el instanceof Element)) return
    const collect = () =>
      [...el.children]
        .flatMap((k) => {
          const marked = k.querySelectorAll('[data-drop]')
          return marked.length ? [...marked] : [k]
        })
        .filter((t): t is HTMLElement => t instanceof HTMLElement && t.dataset.drop !== 'in' && t.dataset.drop !== 'fade')
    for (const t of collect()) t.dataset.drop = 'wait'
    await whenBooted()
    // Sections that came with data read after mount (the home cards) join here.
    const targets = collect()
    for (const t of targets) t.dataset.drop = 'wait'
    // One batch per observer callback: the sections entering together fall one after another, in page order.
    io = new IntersectionObserver(
      (entries) => {
        const coming = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        coming.forEach((t, i) => {
          io?.unobserve(t)
          t.style.setProperty('--drop-at', `${i * STEP}ms`)
          t.dataset.drop = t.querySelector(FIXED_INSIDE) ? 'fade' : 'in'
          t.addEventListener('animationend', () => t.style.removeProperty('--drop-at'), { once: true })
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const t of targets) io.observe(t)
  })
  onBeforeUnmount(() => io?.disconnect())
}
