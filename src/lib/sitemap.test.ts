import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { SITE_ORIGIN, sitePaths } from '@/site'

// public/sitemap.xml is written by hand: it must list exactly the pages of site.ts.
describe('public/sitemap.xml', () => {
  it('lists every page of site.ts on the Vercel origin', () => {
    const xml = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    expect(locs).toEqual(sitePaths.map((p) => `${SITE_ORIGIN}${p}`))
  })
})
