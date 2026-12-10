import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import { useHead } from '@unhead/vue'

import { BRAND, HOME, PAGES, SITE_ORIGIN, type Lang, type SitePage } from '@/site'
import { DICT, uiLang } from './i18n'
import { lang } from './prefs'

interface PageContext {
  page: SitePage
  /** The language this page is shown in: the reader's, if the page has it. */
  lang: ComputedRef<Lang>
  t: ComputedRef<(typeof DICT)['tr']>
  /** Pick from a `[tr, en, zh]` triple; a single string passes through. */
  pick: (v: string | readonly string[]) => string
}

const KEY: InjectionKey<PageContext> = Symbol('page')

const OG_IMAGE = `${SITE_ORIGIN}/og-image.png`
const OG_ALT = `${BRAND}: レイ 日本語 — Japonca öğrenme uygulaması`

/** schema.org description of the app, for the home page's JSON-LD. */
function appJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'EducationalApplication'],
    name: BRAND,
    alternateName: 'レイ日本語',
    url: `${SITE_ORIGIN}/`,
    description: HOME.description,
    inLanguage: 'tr',
    applicationCategory: 'EducationApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    image: OG_IMAGE,
    author: { '@type': 'Person', name: 'Ramazan Doğan' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
  }
}

/**
 * Called once at the top of a page: claims the page's entry in `site.ts`,
 * writes its <head> (title, description, palette, language) and hands the
 * shared parts below it the language they should speak.
 */
export function usePage(path: string): PageContext {
  const page = [HOME, ...PAGES].find((p) => p.path === path)
  if (!page) throw new Error(`No entry in site.ts for ${path}`)

  const shown = computed<Lang>(() => (page.langs.includes(lang.value) ? lang.value : page.langs[0]!))
  const idx = computed(() => (['tr', 'en', 'zh'] as const).indexOf(shown.value))
  const ctx: PageContext = {
    page,
    lang: shown,
    t: computed(() => DICT[uiLang(shown.value)]),
    pick: (v) => (typeof v === 'string' ? v : (v[idx.value] ?? v[0] ?? '')),
  }

  const title = page.path === '/' ? `${BRAND} — Japonca öğrenme uygulaması` : `${page.title} · ${BRAND}`
  // Every copy of a page (the old GitHub Pages one included) names the
  // Vercel address as the original.
  const url = `${SITE_ORIGIN}${page.path}`
  // The GitHub Pages build (VITE_REDIRECT=1) only forwards to the new site:
  // kept out of search results. (Its no-JavaScript refresh is in index.html:
  // a <noscript> written here comes out escaped by the prerender.)
  const oldCopy = import.meta.env.VITE_REDIRECT === '1'
  useHead({
    title,
    meta: [
      { name: 'description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: BRAND },
      { property: 'og:locale', content: 'tr_TR' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      // One share card for every page: the wordmark and the tagline (public/og-image.png).
      // Absolute on the Vercel origin, whatever the build's base.
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: OG_ALT },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: page.description },
      { name: 'twitter:image', content: OG_IMAGE },
      { name: 'twitter:image:alt', content: OG_ALT },
      ...(oldCopy ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    link: [{ rel: 'canonical', href: url }],
    // The home page describes the app itself to search engines.
    script: page.path === '/' ? [{ type: 'application/ld+json', textContent: JSON.stringify(appJsonLd()) }] : [],
    htmlAttrs: {
      lang: computed(() => (shown.value === 'zh' ? 'zh-CN' : shown.value)),
      'data-palette': page.palette,
    },
  })

  provide(KEY, ctx)
  return ctx
}

export function usePageContext(): PageContext {
  const ctx = inject(KEY)
  if (!ctx) throw new Error('usePageContext() outside a page')
  return ctx
}
