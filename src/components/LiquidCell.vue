<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'

/**
 * A soft liquid cell drawn behind a tile's content: an elastic skin that
 * tries to stay a rounded square, dense liquid inside with waves on top,
 * and drops that break off the skin, fly out and flow back to merge.
 *
 * - The skin is a ring of points on springs, each pulled by its neighbours,
 *   so a push travels around it like a wave through jelly. It breathes on
 *   its own, bulges toward the pointer, and shudders on `splash()`.
 * - Drops sit just inside the skin; now and then one is thrown out on an
 *   underdamped spring: it stretches a neck, snaps off (the goo filter),
 *   swings back and merges. `splash()` throws a burst of them.
 * - The liquid's level is `level` (0–1); it fills up on mount and its
 *   surface sloshes harder after a splash.
 *
 * Pointed at (a mouse) or `active` (a tap), the liquid rises to the brim
 * and a few drops wander off, each on its own slow clock: drops share the
 * physics but not the rhythm, so together they look loose, not in step.
 *
 * Colours come from the host's CSS custom properties (main.css `.lc-host`):
 * `--lc-fill` (skin), `--lc-wave` / `--lc-wave2` (liquid), `--tone` (glow).
 * They are registered with @property, so a hover or a theme change fades.
 *
 * The goo filter is applied inside the SVG (to a <g>), which Safari renders,
 * unlike a CSS `filter: url()` on an HTML element. Before mount, on a
 * server, and for a reader who asked for less motion, it is one still frame.
 */
const {
  level = 0.35,
  seed = 0,
  drops = 2,
  energy = 1,
  active = false,
} = defineProps<{
  /** How full the cell is, 0–1. */
  level?: number
  /** Varies the rhythm, so cells side by side never move in step. */
  seed?: number
  /** Resting drops that take turns breaking off. */
  drops?: number
  /** Scales every motion; smaller cells want less. */
  energy?: number
  /** Tapped: rise to the brim, like a pointer resting on it. */
  active?: boolean
}>()

/** Room around the cell for drops to fly into. */
const M = 26
const N = 48
const uid = useId().replace(/[^\w-]/g, '')
const root = ref<SVGSVGElement | null>(null)
const skin = ref<SVGPathElement | null>(null)
const clip = ref<SVGPathElement | null>(null)
const wave1 = ref<SVGPathElement | null>(null)
const wave2 = ref<SVGPathElement | null>(null)
const wave3 = ref<SVGPathElement | null>(null)
const dropEls = ref<SVGCircleElement[]>([])
const ready = ref(false)
const BURST = 5

interface Drop {
  /** Index of the skin point it hangs from. */
  at: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
  /** Seconds until it is thrown again (resting drops only). */
  wait: number
  burst: boolean
  live: boolean
  /** Its own spring: how stiff and how damped, so no two drops move in step. */
  k: number
  c: number
  /** Seconds before a burst drop leaves (staggered, not all at once). */
  delay: number
  speed: number
}

let w = 100
let h = 100
let base: { x: number; y: number; nx: number; ny: number }[] = []
const s = new Float32Array(N)
const v = new Float32Array(N)
let ds: Drop[] = []
let t = seed * 3.7
let raf = 0
let last = 0
let visible = true
let still = false
let lvl = 0
let slosh = 0
let pointer: { x: number; y: number } | null = null
let hovered = false
/** This cell's own wave rhythm, from its seed. */
let W1 = { len: 0.9, speed: 1.2 }
let W2 = { len: 0.6, speed: -0.8 }
let W3 = { len: 0.4, speed: 0.5 }
let host: HTMLElement | null = null
let ro: ResizeObserver | null = null
let io: IntersectionObserver | null = null

/** A seeded random, so a cell's rhythm is its own but repeatable. */
let rs = (seed + 1) * 9301
const rnd = () => ((rs = (rs * 9301 + 49297) % 233280) / 233280)

/** Points evenly along a rounded rectangle, with outward normals. */
function layout() {
  const r = Math.min(w, h) * 0.24
  const x0 = M
  const y0 = M
  const sw = w - 2 * r
  const sh = h - 2 * r
  const arc = (Math.PI * r) / 2
  const segs = [sw, arc, sh, arc, sw, arc, sh, arc]
  const total = segs.reduce((a, b) => a + b, 0)
  base = []
  for (let i = 0; i < N; i++) {
    let d = (i / N) * total
    let k = 0
    while (d > segs[k]! && k < 7) d -= segs[k++]!
    const f = segs[k] ? d / segs[k]! : 0
    let p: { x: number; y: number; nx: number; ny: number }
    const corner = (cx: number, cy: number, a0: number) => {
      const a = a0 + f * (Math.PI / 2)
      return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }
    }
    switch (k) {
      case 0: p = { x: x0 + r + f * sw, y: y0, nx: 0, ny: -1 }; break
      case 1: p = corner(x0 + w - r, y0 + r, -Math.PI / 2); break
      case 2: p = { x: x0 + w, y: y0 + r + f * sh, nx: 1, ny: 0 }; break
      case 3: p = corner(x0 + w - r, y0 + h - r, 0); break
      case 4: p = { x: x0 + w - r - f * sw, y: y0 + h, nx: 0, ny: 1 }; break
      case 5: p = corner(x0 + r, y0 + h - r, Math.PI / 2); break
      case 6: p = { x: x0, y: y0 + h - r - f * sh, nx: -1, ny: 0 }; break
      default: p = corner(x0 + r, y0 + r, Math.PI)
    }
    base.push(p)
  }
  root.value?.setAttribute('viewBox', `0 0 ${w + 2 * M} ${h + 2 * M}`)
}

function makeDrops() {
  ds = []
  W1 = { len: 0.7 + rnd() * 0.5, speed: 0.6 + rnd() * 0.7 }
  W2 = { len: 0.45 + rnd() * 0.35, speed: -(0.35 + rnd() * 0.6) }
  W3 = { len: 0.3 + rnd() * 0.25, speed: 0.25 + rnd() * 0.4 }
  for (let i = 0; i < drops + BURST; i++) {
    const burst = i >= drops
    ds.push({
      at: Math.floor(rnd() * N),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: burst ? 0 : 5 + rnd() * 4,
      wait: 2 + rnd() * 7 + i * 3.1,
      burst,
      live: !burst,
      k: 4 + rnd() * 7,
      c: 0.6 + rnd() * 0.9,
      delay: 0,
      speed: 0.7 + rnd() * 0.6,
    })
  }
  for (const d of ds) {
    const p = anchor(d)
    d.x = p.x
    d.y = p.y
  }
}

/** Where a drop rests: just inside the skin at its point. */
function anchor(d: Drop) {
  const b = base[d.at]!
  const off = s[d.at]! - d.r * 0.9
  return { x: b.x + b.nx * off, y: b.y + b.ny * off }
}

/** Skin points this frame: rest shape + idle breathing + spring offsets. */
function points() {
  const A = 2.6 * energy
  const out: [number, number][] = []
  for (let i = 0; i < N; i++) {
    const b = base[i]!
    const idle =
      A * (Math.sin(t * 1.25 + i * 0.52 + seed) * 0.55 + Math.sin(t * 0.7 - i * 0.31 + seed * 2.1) * 0.45)
    const d = idle + s[i]!
    out.push([b.x + b.nx * d, b.y + b.ny * d])
  }
  return out
}

/** A smooth closed path through the points (Catmull-Rom as cubic Béziers). */
function smooth(p: [number, number][]) {
  const n = p.length
  let d = `M${p[0]![0].toFixed(1)},${p[0]![1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n]!
    const p1 = p[i]!
    const p2 = p[(i + 1) % n]!
    const p3 = p[(i + 2) % n]!
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

function wavePath(y: number, amp: number, len: number, speed: number, phase: number, tilt: number) {
  const x0 = 0
  const x1 = w + 2 * M
  let d = `M${x0},${h + 2 * M} L${x0},${y.toFixed(1)}`
  for (let x = x0; x <= x1; x += 8) {
    const yy =
      y +
      tilt * (x / x1 - 0.5) +
      amp * Math.sin((x / len) * Math.PI * 2 + t * speed + phase) +
      amp * 0.35 * Math.sin((x / (len * 0.43)) * Math.PI * 2 - t * speed * 1.7 + phase * 2)
    d += ` L${x},${yy.toFixed(1)}`
  }
  return d + ` L${x1},${h + 2 * M} Z`
}

function step(dt: number) {
  t += dt
  // Skin: springs back to rest, pulled by its neighbours (a wave travels round).
  const K = 70
  const C = 5.5
  const L = 140
  for (let i = 0; i < N; i++) {
    const nb = s[(i - 1 + N) % N]! + s[(i + 1) % N]! - 2 * s[i]!
    let f = -K * s[i]! - C * v[i]! + L * nb
    if (pointer) {
      const b = base[i]!
      const dist = Math.hypot(pointer.x - b.x, pointer.y - b.y)
      if (dist < 90) f += 260 * energy * (1 - dist / 90)
    }
    v[i] = v[i]! + f * dt
  }
  for (let i = 0; i < N; i++) s[i] = s[i]! + v[i]! * dt

  // Drops: underdamped springs to their anchor; thrown out now and then.
  for (const d of ds) {
    if (!d.live) continue
    const a = anchor(d)
    if (d.delay > 0) {
      // Waiting its turn: it swells at the skin, then leaves.
      d.x = a.x
      d.y = a.y
      if ((d.delay -= dt) <= 0) throwDrop(d, (45 + rnd() * 50) * d.speed * energy)
      continue
    }
    d.vx += (-d.k * (d.x - a.x) - d.c * d.vx) * dt
    d.vy += (-d.k * (d.y - a.y) - d.c * d.vy) * dt
    d.x += d.vx * dt
    d.y += d.vy * dt
    const settled = Math.hypot(d.x - a.x, d.y - a.y) < 0.6 && Math.hypot(d.vx, d.vy) < 4
    if (d.burst) {
      if (settled) {
        d.live = false
        d.r = 0
      }
    } else if ((d.wait -= dt) <= 0) {
      throwDrop(d, (40 + rnd() * 40) * d.speed * energy)
      d.wait = 5 + rnd() * 9
    }
  }

  const goal = hovered || active ? 0.95 : level
  lvl += (goal - lvl) * Math.min(1, dt * 0.8)
  slosh *= Math.exp(-dt * 0.9)
}

function throwDrop(d: Drop, speed: number) {
  const b = base[d.at]!
  // Mostly outward, a little sideways: each leaves at its own angle.
  const side = (rnd() - 0.5) * speed * 0.7
  d.vx = b.nx * speed - b.ny * side
  d.vy = b.ny * speed + b.nx * side
  // The skin is tugged where the drop leaves.
  v[d.at] = v[d.at]! + 60 * energy
}

function draw() {
  if (!skin.value) return
  const d = smooth(points())
  skin.value.setAttribute('d', d)
  clip.value?.setAttribute('d', d)
  const y = M + h * (1 - Math.max(0.12, Math.min(0.95, lvl)))
  // The surface breathes and tips slowly on its own clock, never level.
  const amp = (2.2 + 1.2 * Math.sin(t * 0.33 + seed * 1.9) + slosh * 8) * energy
  const tilt = h * 0.09 * Math.sin(t * 0.21 + seed * 2.7) + slosh * h * 0.12 * Math.sin(t * 2.1)
  wave1.value?.setAttribute('d', wavePath(y, amp, w * W1.len, W1.speed, seed, tilt))
  wave2.value?.setAttribute('d', wavePath(y + 5, amp * 0.8, w * W2.len, W2.speed, seed + 2, -tilt * 0.6))
  wave3.value?.setAttribute('d', wavePath(y + 11, amp * 0.6, w * W3.len, W3.speed, seed + 4, tilt * 0.3))
  ds.forEach((dr, i) => {
    const el = dropEls.value[i]
    if (!el) return
    el.setAttribute('cx', dr.x.toFixed(1))
    el.setAttribute('cy', dr.y.toFixed(1))
    el.setAttribute('r', dr.live ? dr.r.toFixed(1) : '0')
  })
}

/**
 * Behind an open sheet the page is `inert` (rei-kit inertOutside): its cells
 * stop, so the sheet's own tiles and the blurred scrim get the frames, and
 * look again now and then until the sheet has gone. A section still waiting
 * to fall in (lib/drop-in.ts) holds its cells the same way: they fill once
 * it is on screen.
 */
let nap = 0
function napped() {
  if (!host?.closest('[inert], [data-drop="wait"]')) return false
  raf = 0
  clearTimeout(nap)
  nap = window.setTimeout(() => (napped() ? undefined : run()), 400)
  return true
}
function frame(now: number) {
  if (napped()) return
  const dt = Math.min(0.033, (now - last) / 1000 || 0.016)
  last = now
  // Two half steps keep the stiff skin springs stable.
  step(dt / 2)
  step(dt / 2)
  draw()
  raf = visible && !still ? requestAnimationFrame(frame) : 0
}
function run() {
  if (!raf && visible && !still && ready.value) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
}

/**
 * A tap (or, gently, a pointer arriving): the skin shudders, drops leave one
 * by one at their own pace, and the liquid sloshes.
 */
function splash(at?: { x: number; y: number }, gentle = false) {
  if (still) return
  const force = gentle ? 0.45 : 1
  for (let i = 0; i < N; i++) v[i] = v[i]! + (rnd() - 0.5) * 200 * energy * force
  let near = Math.floor(rnd() * N)
  if (at) {
    let best = Infinity
    base.forEach((b, i) => {
      const dd = Math.hypot(b.x - at.x - M, b.y - at.y - M)
      if (dd < best) {
        best = dd
        near = i
      }
    })
  }
  v[near] = v[near]! + 240 * energy * force
  ds.forEach((d, i) => {
    if (gentle && d.burst && i % 2) return
    if (d.burst) {
      d.at = (near + Math.floor((rnd() - 0.5) * 18) + N) % N
      d.r = 3 + rnd() * 4
      d.live = true
      const a = anchor(d)
      d.x = a.x
      d.y = a.y
    }
    // Staggered: each leaves after its own pause, at its own speed.
    d.delay = rnd() * (gentle ? 1.6 : 0.9)
  })
  slosh = Math.max(slosh, force)
  run()
}
defineExpose({ splash })

function measure() {
  const el = root.value?.parentElement
  if (!el) return
  const nw = el.clientWidth
  const nh = el.clientHeight
  if (!nw || !nh) return
  const first = !base.length
  w = nw
  h = nh
  layout()
  if (first) makeDrops()
  draw()
}
function onMove(e: PointerEvent) {
  if (!host || e.pointerType !== 'mouse') return
  const r = host.getBoundingClientRect()
  pointer = { x: e.clientX - r.left + M, y: e.clientY - r.top + M }
}
function onEnter(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  hovered = true
  splash(undefined, true)
}
function onLeave(e?: PointerEvent) {
  if (e && e.pointerType !== 'mouse' && pressed) return
  pointer = null
  hovered = false
}
/**
 * A finger has no hover: pressing (and holding) a cell does what pointing at
 * it does with a mouse. The liquid rises under the finger, splashes from
 * where it landed and the cell deepens (`.is-pressed`) until it is let go.
 */
let pressed = false
function onDown(e: PointerEvent) {
  if (!host || e.pointerType === 'mouse') return
  const r = host.getBoundingClientRect()
  pointer = { x: e.clientX - r.left + M, y: e.clientY - r.top + M }
  pressed = true
  hovered = true
  host.classList.add('is-pressed')
  splash({ x: e.clientX - r.left, y: e.clientY - r.top }, true)
}
function onUp(e: PointerEvent) {
  if (!pressed || e.pointerType === 'mouse') return
  pressed = false
  pointer = null
  hovered = false
  host?.classList.remove('is-pressed')
}

onMounted(() => {
  host = root.value?.parentElement ?? null
  still = matchMedia('(prefers-reduced-motion: reduce)').matches
  measure()
  lvl = still ? level : 0.05
  draw()
  ready.value = true
  ro = new ResizeObserver(() => measure())
  if (host) {
    ro.observe(host)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerenter', onEnter)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting
      run()
    })
    io.observe(host)
  }
  if (still) {
    lvl = level
    draw()
  }
  run()
})
onBeforeUnmount(() => {
  clearTimeout(nap)
  cancelAnimationFrame(raf)
  raf = 0
  ro?.disconnect()
  io?.disconnect()
  host?.removeEventListener('pointermove', onMove)
  host?.removeEventListener('pointerenter', onEnter)
  host?.removeEventListener('pointerleave', onLeave)
  host?.removeEventListener('pointerdown', onDown)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
})
</script>

<template>
  <!-- Before mount: a plain rounded fill, so the tile is never empty. -->
  <span v-if="!ready" class="lc-fallback" aria-hidden="true" />
  <svg
    ref="root"
    class="lc-svg"
    :class="{ 'is-ready': ready }"
    :style="{ inset: `-${M}px` }"
    aria-hidden="true"
    focusable="false"
    preserveAspectRatio="none"
  >
    <defs>
      <filter :id="`lc-goo-${uid}`" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
        <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
      </filter>
      <clipPath :id="`lc-clip-${uid}`"><path ref="clip" /></clipPath>
    </defs>
    <g :filter="`url(#lc-goo-${uid})`">
      <path ref="skin" class="lc-skin" />
      <circle v-for="i in drops + BURST" :key="i" :ref="(el) => (dropEls[i - 1] = el as SVGCircleElement)" class="lc-skin" r="0" />
    </g>
    <g :clip-path="`url(#lc-clip-${uid})`">
      <path ref="wave3" class="lc-wave2" />
      <path ref="wave2" class="lc-wave2" />
      <path ref="wave1" class="lc-wave" />
    </g>
  </svg>
</template>
