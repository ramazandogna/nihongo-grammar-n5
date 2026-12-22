<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * A halftone field drawn behind a tile's content: a grid of print dots, the
 * lower `level` (0–1) of it large and inked, the rest a faint screen.
 *
 * - A mouse pointing at the tile swells the dots around it like a magnet and
 *   lifts the ink a little; a finger pressing it does the same where it lands.
 * - `splash()` (a tap, a click) sends a shock wave out from that point: a
 *   ring of swollen dots that spreads across the tile and fades.
 * - `active` (the tile is opening) fills the whole field with ink.
 *
 * It follows the rei-kit material the reader picked (`data-material` on
 * <html>): quiet draws small square dots, soft larger round ones, glass round
 * dots that glow (main.css `.df-canvas`). The ink colour is the host's
 * `--df-dot` (main.css `.df-host`), read again whenever the palette, the
 * theme or the material changes.
 *
 * It only draws while something moves, pauses off screen, inside `[inert]`
 * or while its section waits to fall in (lib/drop-in.ts), and for a reader
 * who asked for less motion it is one still frame.
 */
const {
  level = 0.35,
  seed = 0,
  active = false,
} = defineProps<{
  /** How much of the field is inked, 0–1. */
  level?: number
  /** Shifts the ink's edge, so tiles side by side never match. */
  seed?: number
  /** The tile is opening: ink the whole field. */
  active?: boolean
}>()

interface Look {
  gap: number
  big: number
  small: number
  square: boolean
}
const LOOKS: Record<string, Look> = {
  quiet: { gap: 10, big: 2.3, small: 0.9, square: true },
  soft: { gap: 12, big: 3.1, small: 1.1, square: false },
  glass: { gap: 11, big: 2.6, small: 1, square: false },
}

const cv = ref<HTMLCanvasElement | null>(null)
let host: HTMLElement | null = null
let ctx: CanvasRenderingContext2D | null = null
let w = 0
let h = 0
let look = LOOKS.quiet!
let ink = '#26667f'
let still = false
let visible = false
let raf = 0
let nap = 0

/** Where the ink stands now, eased toward its goal. */
let lvl = 0
/** How strongly the pointer pulls, 0–1, eased. */
let pull = 0
let pointer: { x: number; y: number } | null = null
let pressed = false
let rings: { x: number; y: number; t0: number }[] = []

const goal = () => (active ? 1.05 : pointer ? Math.min(1, level + 0.12) : level)

function readTheme() {
  if (!cv.value) return
  const m = document.documentElement.dataset.material ?? 'quiet'
  look = LOOKS[m] ?? LOOKS.quiet!
  ink = getComputedStyle(cv.value).color || ink
}

function measure() {
  const el = cv.value
  if (!el || !host) return
  const nw = host.clientWidth
  const nh = host.clientHeight
  if (!nw || !nh) return
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  w = nw
  h = nh
  el.width = Math.round(w * dpr)
  el.height = Math.round(h * dpr)
  ctx = el.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  draw(performance.now())
}

function draw(now: number) {
  if (!ctx) return
  const g = ctx
  const { gap, big, small, square } = look
  g.clearRect(0, 0, w, h)
  g.fillStyle = ink
  const wave = 2.5 + 4 * pull
  const t = still ? 0 : now / 1000
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      const edge = h * (1 - lvl) + Math.sin(x * 0.035 + seed * 1.9 + t * 1.6 * pull) * wave
      const inside = y > edge
      let r = inside ? big : small
      let a = inside ? 0.62 : 0.16
      if (pointer) {
        const dx = x - pointer.x
        const dy = y - pointer.y
        const k = Math.exp(-(dx * dx + dy * dy) / 6400) * pull
        r += 2.4 * k
        a = Math.max(a, 0.16 + 0.6 * k)
      }
      for (const ring of rings) {
        const age = (now - ring.t0) / 1000
        const d = Math.hypot(x - ring.x, y - ring.y)
        const q = Math.exp(-((d - age * 420) ** 2) / 360) * Math.max(0, 1 - age / 1.2)
        r += 2.6 * q
        a = Math.max(a, q * 0.9)
      }
      r = Math.min(r, gap * 0.5)
      g.globalAlpha = Math.min(1, a)
      if (square) g.fillRect(x - r, y - r, r * 2, r * 2)
      else {
        g.beginPath()
        g.arc(x, y, r, 0, 6.2832)
        g.fill()
      }
    }
  }
  g.globalAlpha = 1
}

/** Waiting to fall in, or under an open sheet: hold still, look again soon. */
function napped() {
  if (!host?.closest('[inert], [data-drop="wait"]')) return false
  raf = 0
  clearTimeout(nap)
  nap = window.setTimeout(() => (napped() ? undefined : run()), 400)
  return true
}

let last = 0
function frame(now: number) {
  if (napped()) return
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
  last = now
  const k = 1 - Math.exp(-dt * 5)
  lvl += (goal() - lvl) * k
  pull += ((pointer ? 1 : 0) - pull) * (1 - Math.exp(-dt * 8))
  rings = rings.filter((r) => now - r.t0 < 1200)
  draw(now)
  // While a pointer rests on it the ink's edge keeps rippling; otherwise stop once still.
  const settled = Math.abs(goal() - lvl) < 0.002 && !pointer && pull < 0.005 && !rings.length
  raf = visible && !settled ? requestAnimationFrame(frame) : 0
}
function run() {
  if (still) {
    lvl = Math.min(1, goal())
    draw(0)
    return
  }
  if (!raf && visible) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
}

/** A tap or a click: a shock wave from that point (the middle for a key). */
function splash(at?: { x: number; y: number }) {
  if (still) return
  rings.push({ ...(at ?? { x: w / 2, y: h / 2 }), t0: performance.now() })
  run()
}
defineExpose({ splash })

function at(e: PointerEvent) {
  const r = host!.getBoundingClientRect()
  return { x: e.clientX - r.left, y: e.clientY - r.top }
}
function onMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' && !pressed) return
  pointer = at(e)
  run()
}
function onLeave(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  pointer = null
  run()
}
/** A finger has no hover: pressing does what pointing does, plus a wave. */
function onDown(e: PointerEvent) {
  if (e.pointerType === 'mouse') return
  pressed = true
  pointer = at(e)
  host?.classList.add('is-pressed')
  splash(pointer)
}
function onUp() {
  if (!pressed) return
  pressed = false
  pointer = null
  host?.classList.remove('is-pressed')
  run()
}

watch(
  () => [level, active],
  () => run(),
)

let ro: ResizeObserver | null = null
let io: IntersectionObserver | null = null
let mo: MutationObserver | null = null
onMounted(() => {
  host = cv.value?.parentElement ?? null
  if (!host) return
  still = matchMedia('(prefers-reduced-motion: reduce)').matches
  readTheme()
  ro = new ResizeObserver(measure)
  ro.observe(host)
  io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting
    run()
  })
  io.observe(host)
  // A new palette, theme or material: new ink, new dots.
  mo = new MutationObserver(() => {
    readTheme()
    draw(performance.now())
  })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-palette', 'data-material'] })
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  host.addEventListener('pointerdown', onDown)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
  measure()
})
onBeforeUnmount(() => {
  clearTimeout(nap)
  cancelAnimationFrame(raf)
  ro?.disconnect()
  io?.disconnect()
  mo?.disconnect()
  host?.removeEventListener('pointermove', onMove)
  host?.removeEventListener('pointerleave', onLeave)
  host?.removeEventListener('pointerdown', onDown)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
})
</script>

<template>
  <canvas ref="cv" class="df-canvas" aria-hidden="true" />
</template>
