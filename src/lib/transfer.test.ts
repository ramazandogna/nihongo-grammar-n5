import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'

import { collect, type BackupFile } from './backup'
import { decodeTransfer, encodeTransfer, importTransfer, MAX_PAYLOAD, readTransferHash } from './transfer'

class Mem {
  m = new Map<string, string>()
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v))
  }
  removeItem(k: string) {
    this.m.delete(k)
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null
  }
  get length() {
    return this.m.size
  }
}

const attempt = (at: string) => ({ at, tries: 10, wrong: 1, misses: [] })
const sample = (): Mem => {
  const s = new Mem()
  s.setItem('nihongo-theme', 'dark')
  s.setItem('nihongo-history:n5:q1', JSON.stringify([attempt('2026-01-01T00:00:00.000Z')]))
  s.setItem('nihongo-note', 'çalışma 日本語 '.repeat(200))
  s.setItem('nihongo-backup-sync-code', 'secret') // never carried
  s.setItem('other-app', 'x') // not ours
  return s
}

describe('transfer payload', () => {
  it('round-trips a backup through gzip + base64url', async () => {
    const file = collect(sample())
    const data = await encodeTransfer(file)
    expect(data).toMatch(/^[\w-]+$/)
    const back = JSON.parse(await decodeTransfer(data!)) as BackupFile
    expect(back.data).toEqual(file.data)
    expect(Object.keys(back.data)).not.toContain('nihongo-backup-sync-code')
    expect(Object.keys(back.data)).not.toContain('other-app')
  })

  it('rejects malformed payloads', async () => {
    await expect(decodeTransfer('not base64!')).rejects.toThrow()
    await expect(decodeTransfer('x'.repeat(MAX_PAYLOAD + 1))).rejects.toThrow()
    expect(await importTransfer('AAAA')).toBe('fail')
  })

  it('reads the fragment and the original hash', () => {
    expect(readTransferHash('#about')).toBeNull()
    expect(readTransferHash('#rn-transfer=skip')).toEqual({ data: 'skip', hash: '' })
    expect(readTransferHash('#rn-transfer=abc-_1&rn-hash=q%3D1%26x')).toEqual({ data: 'abc-_1', hash: 'q=1&x' })
  })
})

describe('importTransfer', () => {
  it('merges with backup.ts semantics, keeping what is here', async () => {
    const data = (await encodeTransfer(collect(sample())))!
    const here = new Mem()
    here.setItem('nihongo-theme', 'light')
    here.setItem('nihongo-history:n5:q1', JSON.stringify([attempt('2026-02-01T00:00:00.000Z')]))
    const { applyBackup } = await import('./backup')
    const apply = vi.fn((f: BackupFile, mode: 'merge') => applyBackup(f, mode, here))
    expect(await importTransfer(data, apply)).toBe('ok')
    expect(apply).toHaveBeenCalledWith(expect.objectContaining({ format: 'nihongo-progress' }), 'merge')
    expect(here.getItem('nihongo-theme')).toBe('light') // this device's preference wins
    expect(JSON.parse(here.getItem('nihongo-history:n5:q1')!)).toHaveLength(2) // histories unioned
    expect(here.getItem('nihongo-note')).toContain('日本語')
  })

  it('reports a skipped transfer', async () => {
    expect(await importTransfer('skip', () => true)).toBe('skip')
  })
})

/** The inline redirect in index.html, run against a fake github.io page. */
function runRedirect(href: string, store: Mem, extra: Record<string, unknown> = {}) {
  const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
  const code = html.match(/<script>\s*\/\/ The site moved[\s\S]*?<\/script>/)![0].replace(/<\/?script>/g, '')
  const url = new URL(href)
  return new Promise<string>((resolve) => {
    const location = {
      hostname: url.hostname,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      replace: resolve,
    }
    runInNewContext(code, {
      location,
      localStorage: store,
      sessionStorage: new Mem(),
      CompressionStream,
      Response,
      Blob,
      btoa,
      JSON,
      Date,
      Uint8Array,
      String,
      ...extra,
    })
    setTimeout(() => resolve('(no redirect)'), 2000)
  })
}

describe('old-site redirect script', () => {
  it('stays put off github.io', async () => {
    expect(await runRedirect('https://reinihongo.vercel.app/n5/', sample())).toBe('(no redirect)')
  })

  it('redirects without the base and carries progress that the new site can merge', async () => {
    const to = await runRedirect('https://ramazandogna.github.io/nihongo-grammar-n5/n4/13-15/?test=a#about', sample())
    expect(to.startsWith('https://reinihongo.vercel.app/n4/13-15/?test=a#rn-transfer=')).toBe(true)
    const t = readTransferHash(new URL(to).hash)!
    expect(t.hash).toBe('about')
    const here = new Mem()
    const { applyBackup } = await import('./backup')
    expect(await importTransfer(t.data, (f, m) => applyBackup(f, m, here))).toBe('ok')
    expect(here.getItem('nihongo-theme')).toBe('dark')
    expect(here.getItem('nihongo-backup-sync-code')).toBeNull()
  })

  it('redirects plain with nothing stored, and skips without CompressionStream', async () => {
    expect(await runRedirect('https://ramazandogna.github.io/nihongo-grammar-n5/', new Mem())).toBe(
      'https://reinihongo.vercel.app/',
    )
    expect(
      await runRedirect('https://ramazandogna.github.io/nihongo-grammar-n5', sample(), {
        CompressionStream: undefined,
      }),
    ).toBe('https://reinihongo.vercel.app/#rn-transfer=skip')
  })

  it('stays on the old site with ?rn-stay=1', async () => {
    expect(await runRedirect('https://ramazandogna.github.io/nihongo-grammar-n5/?rn-stay=1', sample())).toBe(
      '(no redirect)',
    )
  })
})
