import { applyBackup, parseBackup, type BackupFile } from './backup'

/**
 * Progress carried over from the old address.
 *
 * localStorage belongs to one origin, so the progress kept on
 * ramazandogna.github.io is invisible here. The old site's inline script
 * (index.html) packs its `nihongo-*` keys into the URL fragment when it
 * redirects: `#rn-transfer=<base64url(gzip(backup JSON))>`, plus
 * `&rn-hash=<original fragment>` when the page had one. A fragment never
 * reaches a server, so the data goes from one browser tab to the next only.
 *
 * `#rn-transfer=skip` means the old site could not pack it (too large, or no
 * CompressionStream): the reader gets a hint to move it by cloud sync or a
 * backup file instead.
 *
 * The data goes in through the same checks and merge as a backup file.
 */

export const TRANSFER_KEY = 'rn-transfer'
/** The old site gives up above this many characters of payload. */
export const MAX_PAYLOAD = 1_500_000
/** Decompressed, a payload may be larger than a backup file (2 MB). */
const MAX_JSON = 6_000_000
export const OLD_SITE = 'https://ramazandogna.github.io/nihongo-grammar-n5/'

export interface TransferHash {
  /** The packed data, or 'skip'. */
  data: string
  /** The fragment the page had before the redirect, without '#'. */
  hash: string
}

/** Read `#rn-transfer=…[&rn-hash=…]`; null for any other fragment. */
export function readTransferHash(fragment: string): TransferHash | null {
  const f = fragment.replace(/^#/, '')
  if (!f.startsWith(`${TRANSFER_KEY}=`)) return null
  const rest = f.slice(TRANSFER_KEY.length + 1)
  const amp = rest.indexOf('&rn-hash=')
  const data = amp < 0 ? rest : rest.slice(0, amp)
  let hash = ''
  if (amp >= 0) {
    try {
      hash = decodeURIComponent(rest.slice(amp + '&rn-hash='.length))
    } catch {
      hash = ''
    }
  }
  return { data, hash }
}

function toB64url(u: Uint8Array): string {
  let s = ''
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000))
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function fromB64url(s: string): Uint8Array {
  const b = s.replace(/-/g, '+').replace(/_/g, '/')
  return Uint8Array.from(atob(b + '='.repeat((4 - (b.length % 4)) % 4)), (c) => c.charCodeAt(0))
}

/**
 * What the old site's inline script does, as a module (for tests and as the
 * reference for that script): null when it cannot or should not be sent.
 */
export async function encodeTransfer(file: BackupFile): Promise<string | null> {
  if (typeof CompressionStream === 'undefined') return null
  const stream = new Blob([JSON.stringify(file)]).stream().pipeThrough(new CompressionStream('gzip'))
  const out = toB64url(new Uint8Array(await new Response(stream).arrayBuffer()))
  return out.length > MAX_PAYLOAD ? null : out
}

/** The backup JSON text inside a payload. Throws on anything malformed. */
export async function decodeTransfer(data: string): Promise<string> {
  if (data.length > MAX_PAYLOAD || !/^[\w-]+$/.test(data)) throw new Error('bad transfer payload')
  if (typeof DecompressionStream === 'undefined') throw new Error('no DecompressionStream')
  const bytes = fromB64url(data)
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip'))
  const text = await new Response(stream).text()
  if (text.length > MAX_JSON) throw new Error('transfer too large')
  return text
}

export type TransferResult = 'ok' | 'skip' | 'fail'

/** Decode, check and merge. Never replaces: what is already here is kept. */
export async function importTransfer(
  data: string,
  apply: (file: BackupFile, mode: 'merge') => boolean = applyBackup,
): Promise<TransferResult> {
  if (data === 'skip') return 'skip'
  try {
    const r = parseBackup(await decodeTransfer(data), MAX_JSON)
    if (!r.ok) return 'fail'
    return apply(r.file, 'merge') ? 'ok' : 'fail'
  } catch {
    return 'fail'
  }
}

/**
 * Take the payload out of the address right away, synchronously, before the
 * router reads the URL: otherwise the router would keep (and scroll to) the
 * fragment. The original fragment is put back.
 */
export function takeTransferFromUrl(): string | null {
  if (typeof window === 'undefined') return null
  const t = readTransferHash(window.location.hash)
  if (!t) return null
  const { pathname, search } = window.location
  try {
    window.history.replaceState(window.history.state, '', pathname + search + (t.hash ? `#${t.hash}` : ''))
  } catch {
    // The payload stays in the address; harmless.
  }
  return t.data
}

const MESSAGES: Record<TransferResult, string> = {
  ok: 'reinihongo’ya hoş geldin! Eski siteden ilerlemen bu cihaza aktarıldı.',
  skip: 'Yeni adrese hoş geldin! İlerlemen otomatik taşınamadı. Eski sitede Bulut eşitleme ya da yedek dosyası ile aktarabilirsin:',
  fail: 'Eski siteden gelen ilerleme okunamadı; buradaki veriler değişmedi. Eski sitede Bulut eşitleme ya da yedek dosyası ile aktarabilirsin:',
}

/** A small one-time banner, outside Vue (like the error bar). Tap to close. */
export function showTransferNotice(result: TransferResult) {
  if (typeof document === 'undefined') return
  const bar = document.createElement('div')
  bar.setAttribute('role', 'status')
  bar.style.cssText =
    'position:fixed;inset:auto 12px calc(12px + env(safe-area-inset-bottom)) 12px;z-index:9998;max-width:560px;' +
    'margin:0 auto;padding:10px 14px;border-radius:10px;font:14px/1.45 system-ui,sans-serif;' +
    'background:#1f2937;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.25);cursor:pointer'
  bar.textContent = `${MESSAGES[result]} `
  if (result !== 'ok') {
    const a = document.createElement('a')
    // `rn-stay=1` keeps the old site from redirecting for this tab.
    a.href = `${OLD_SITE}?rn-stay=1`
    a.textContent = 'eski siteyi aç'
    a.style.cssText = 'color:#93c5fd;text-decoration:underline'
    a.addEventListener('click', (e) => e.stopPropagation())
    bar.appendChild(a)
  }
  bar.addEventListener('click', () => bar.remove())
  document.body.appendChild(bar)
  if (result === 'ok') setTimeout(() => bar.remove(), 8000)
}
