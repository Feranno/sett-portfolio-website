import { useEffect, type RefObject } from 'react'

// Zoom and parallax depth: the hero stays pinned while its layers move at their own
// speeds, the code window grows until it fills the screen, and Work fades in behind it.
// Native scroll only. One passive scroll listener schedules one animation frame; every
// position is measured on load and resize, never inside a frame; a frame writes only
// translate, scale, rotate and opacity.

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
// The opening holds the scroll for this many screen heights, on every screen size.
const HOLD = 2 / 3
const DEPTH = 1

type Frame = { x?: number; y?: number; s?: number; r?: number; o?: number }
type Item = {
  el: HTMLElement
  a: number
  b: number
  f: (y: number) => Frame
  o?: string
  lf: number
  key: string
  wc: boolean
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
const out = (t: number) => 1 - Math.pow(1 - t, 3) // ease-out cubic for entrances
const io = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) // easeInOutQuad, Apple's default

function offsetWithin(el: HTMLElement | null, anc: HTMLElement | null): [number, number] {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== anc) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return [x, y]
}

function createDepthMotion(root: HTMLElement): () => void {
  const k = DEPTH
  let on = false
  let items: Item[] = []
  let raf = 0
  let mraf = 0
  let cur: number | null = null
  let last = 0
  let H = 0
  let maxY = 0
  let byEl = new Map<HTMLElement, Item>()
  let listeners: Array<[EventTarget, string, EventListener, AddEventListenerOptions | undefined]> = []
  let ro: ResizeObserver | null = null
  const mq = window.matchMedia(REDUCED_QUERY)

  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)
  const $$ = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const top = (el: HTMLElement | null) => offsetWithin(el, null)[1]
  const left = (el: HTMLElement | null) => offsetWithin(el, null)[0]

  // One element may carry several motions (an entrance and an exit): translations add, scales and opacities multiply.
  function add(el: HTMLElement | null, a: number, b: number, f: (y: number) => Frame, origin?: string | null, layerFrom?: number) {
    if (!el) return
    const lf = layerFrom == null ? -1e9 : layerFrom
    const it = byEl.get(el)
    if (!it) {
      const created: Item = { el, a, b, f, o: origin ?? undefined, lf, key: '', wc: false }
      byEl.set(el, created)
      items.push(created)
      return
    }
    const f0 = it.f
    it.f = (y) => {
      const u = f0(y)
      const v = f(y)
      return {
        x: (u.x ?? 0) + (v.x ?? 0),
        y: (u.y ?? 0) + (v.y ?? 0),
        s: (u.s ?? 1) * (v.s ?? 1),
        r: (u.r ?? 0) + (v.r ?? 0),
        o: (u.o ?? 1) * (v.o ?? 1),
      }
    }
    it.a = Math.min(it.a, a)
    it.b = Math.max(it.b, b)
    it.lf = Math.min(it.lf, lf)
    if (origin) it.o = origin
  }
  // An entrance runs while the element's top travels from `from` to `to` (fractions of the screen height).
  function enter(el: HTMLElement | null, from: number, to: number, f: (e: number) => Frame, lag = 0) {
    if (!el) return
    const t0 = top(el) + lag * H
    const b = Math.min(t0 - to * H, maxY)
    const a = Math.min(t0 - from * H, b - 1)
    add(el, a, b, (y) => f(out(seg(y, a, b))))
  }
  // A pass runs while the element crosses the whole screen; q goes from -0.5 to 0.5.
  function pass(el: HTMLElement | null, f: (q: number) => Frame) {
    if (!el) return
    const t0 = top(el)
    const a = t0 - H
    const b = t0 + el.offsetHeight
    add(el, a, b, (y) => f(seg(y, a, b) - 0.5))
  }
  function heading(sec: HTMLElement | null) {
    if (!sec) return
    enter(sec.querySelector<HTMLElement>('.section-heading'), 1, 0.5, (e) => ({ y: 70 * k * (1 - e), s: 1 - 0.08 * k * (1 - e), o: e }))
  }
  function recede(sec: HTMLElement | null) {
    if (!sec) return
    const b = top(sec) + sec.offsetHeight
    const a = b - 0.45 * H
    add(sec, a, b, (y) => {
      const x = seg(y, a, b)
      return { s: 1 - 0.04 * k * x, o: 1 - 0.55 * x }
    }, '50% 100%')
  }

  function clearStyles() {
    items.forEach((it) => {
      const st = it.el.style
      st.translate = st.scale = st.rotate = st.opacity = st.willChange = st.transformOrigin = ''
    })
    items = []
    byEl = new Map()
  }

  function measure() {
    mraf = 0
    if (!on) return
    // Re-measuring starts from the untouched layout: the code window's own CSS transform is read below.
    clearStyles()
    const hero = $('.hero-stage')
    const track = $('.hero-track')
    const work = $('#work')
    if (!hero || !track || !work) return
    const W = document.documentElement.clientWidth
    H = window.innerHeight
    const heroH = hero.offsetHeight
    const T = Math.min(0, H - heroH)
    const D = Math.max(1, Math.round(HOLD * H))
    const O = Math.round(Math.max(0, Math.min(D, heroH + T - 0.2 * H)))
    hero.style.top = T + 'px'
    track.style.height = heroH + D + 'px'
    work.style.marginTop = -O + 'px'
    maxY = document.documentElement.scrollHeight - H
    const s0 = top(track) - T
    const s1 = s0 + D
    const P = (y: number) => clamp((y - s0) / D)
    const layer = (sel: string, f: (p: number, d: number) => Frame) =>
      add($(sel), s0, s1, (y) => {
        const p = P(y)
        return f(p, p * D)
      })

    // The hero's layers separate at their own speeds while it is pinned.
    layer('.scroll-cue', (p) => ({ o: 1 - seg(p, 0, 0.12) }))
    layer('.ambient-one', (_p, d) => ({ y: -0.15 * k * d }))
    layer('.hero-copy', (p, d) => ({ y: -0.35 * k * d, s: 1 - 0.05 * k * seg(p, 0, 0.42), o: 1 - io(seg(p, 0.06, 0.42)) }))
    layer('.profile-photo-frame', (p, d) => {
      const u = seg(p, 0, 0.45)
      return { x: 0.12 * k * d, y: -0.9 * k * d, s: 1 + 0.22 * k * u, r: 4 * k * u, o: 1 - seg(p, 0.18, 0.42) }
    })
    layer('.visual-grid', (p, d) => ({ y: -0.08 * k * d, s: 1 + 0.35 * k * p, o: 1 - seg(p, 0.6, 0.95) }))
    layer('.orbit-outer', (p, d) => ({ y: -0.2 * k * d, s: 1 + 0.9 * k * io(seg(p, 0, 0.6)), o: 1 - seg(p, 0.25, 0.6) }))
    layer('.orbit-inner', (p, d) => {
      const u = io(seg(p, 0, 0.6))
      return { y: -0.2 * k * d, s: 1 + 1.4 * k * u, r: 18 * k * u, o: 1 - seg(p, 0.2, 0.55) }
    })
    $$('.orbit-node').forEach((n, i) =>
      add(n, s0, s1, (y) => {
        const p = P(y)
        return { y: -(0.45 + 0.15 * i) * k * p * D, o: 1 - seg(p, 0.15, 0.45) }
      }))

    // The code window comes forward, straightens, then zooms past the camera.
    const cw = $('.code-window')
    if (cw) {
      const m = (getComputedStyle(cw).transform.match(/matrix\(([^)]+)\)/)?.[1] ?? '1,0,0,1,0,0').split(',').map(Number)
      const th = Math.atan2(m[1], m[0])
      const ox = m[4]
      const oy = m[5]
      const w = cw.offsetWidth
      const h = cw.offsetHeight
      const r0 = offsetWithin(cw, hero)
      const dx = W / 2 - (left(hero) + r0[0] + w / 2)
      const dy = H / 2 - (T + r0[1] + h / 2)
      const sC = Math.max(W / w, H / h) * 1.12
      const sA = 1.3
      // Never its own compositing layer (layerFrom Infinity): the browser redraws the text at each scale, so the code stays sharp as it grows.
      add(cw, s0, s1, (y) => {
        const p = P(y)
        const u = io(seg(p, 0.08, 0.5))
        const z = io(seg(p, 0.4, 0.85))
        const s = (1 + (sA - 1) * u) * Math.pow(sC / sA, z)
        const r = -th * u
        const cx = ox + (dx - ox) * u
        const cy = oy + (dy - oy) * u
        const c = Math.cos(r)
        const sn = Math.sin(r)
        return { x: cx - s * (c * ox - sn * oy), y: cy - s * (sn * ox + c * oy), s, r: (r * 180) / Math.PI, o: 1 - io(seg(p, 0.72, 0.97)) }
      }, null, Infinity)
      ;['.window-top', '.code-lines', '.window-footer'].forEach((sel) =>
        add($(sel), s0, s1, (y) => ({ o: 1 - seg(P(y), 0.56, 0.8) }), null, Infinity))
    }

    // Once the window fills the screen, Work comes into focus behind it; cards come forward; artwork moves inside its frame.
    add(work, s0, s1, (y) => ({ o: io(seg(P(y), 0.74, 0.97)) }))
    add(work.querySelector<HTMLElement>('.section-heading'), s0, s1, (y) => {
      const e = out(seg(P(y), 0.74, 1))
      return { y: 40 * k * (1 - e), s: 1 - 0.1 * k * (1 - e) }
    })
    $$('.project-card').forEach((card, i, all) => {
      let col = 0
      for (let j = i - 1; j >= 0 && all[j].offsetTop === card.offsetTop; j--) col++
      enter(card, 1, 0.62, (e) => ({ y: 90 * k * (1 - e), s: 1 - 0.1 * k * (1 - e), o: e }), col * 0.06)
      const ah = card.querySelector<HTMLElement>('.project-art')?.offsetHeight ?? 0
      pass(card.querySelector<HTMLElement>('.project-screenshot'), (q) => ({ y: q * 0.09 * k * ah, s: 1.06 + 0.04 * k }))
      pass(card.querySelector<HTMLElement>('.art-icon'), (q) => ({ y: -q * 36 * k }))
      pass(card.querySelector<HTMLElement>('.art-grid'), (q) => ({ y: q * 14 * k }))
    })
    enter($('.project-note'), 1, 0.8, (e) => ({ y: 20 * k * (1 - e), o: e }))
    recede(work)

    // About zooms through its quote mark; the watermark drifts sideways.
    const about = $('#about')
    heading(about)
    const mark = $('.about-mark')
    enter(mark, 1, 0.5, (e) => ({ s: 1 + 3.5 * k * (1 - e), o: 0.7 * e }))
    if (mark) mark.style.transformOrigin = '14px 24px'
    enter($('.about-statement'), 1, 0.55, (e) => ({ y: 50 * k * (1 - e), o: e }))
    $$('.about-body').forEach((el, i) => enter(el, 1, 0.65, (e) => ({ y: 30 * k * (1 - e), o: e }), i * 0.04))
    enter($('.education-card'), 1, 0.55, (e) => ({ y: 60 * k * (1 - e), s: 1 - 0.08 * k * (1 - e), o: e }))
    pass($('.edu-watermark'), (q) => ({ x: -q * 90 * k }))
    recede(about)

    // The Skills panel comes forward; rows slide in one after another.
    const skills = $('#skills')
    heading(skills)
    enter($('.skills-layout'), 1, 0.62, (e) => ({ y: 50 * k * (1 - e), s: 1 - 0.06 * k * (1 - e), o: e }))
    enter($('.skills-icon'), 1, 0.6, (e) => ({ s: 0.6 + 0.4 * e, r: -25 * k * (1 - e) }))
    $$('.skill-row').forEach((el, i) => enter(el, 1, 0.7, (e) => ({ x: 50 * k * (1 - e), o: e }), i * 0.04))
    recede(skills)

    // Contact zooms in from a smaller card and is still by the time the page bottom is reached.
    enter($('.contact-card'), 1, 0.45, (e) => ({ y: 80 * k * (1 - e), s: 1 - 0.14 * k * (1 - e), o: 0.2 + 0.8 * e }))
    enter($('.contact-card h2'), 1, 0.4, (e) => ({ y: 40 * k * (1 - e) }))
    enter($('.contact-glow'), 1.3, 0.45, (e) => ({ s: 1 - 0.45 * k * (1 - e), y: 60 * k * (1 - e) }))

    items.forEach((it) => { if (it.o) it.el.style.transformOrigin = it.o })
    cur = null
    frame(0)
  }

  function paint(y: number) {
    for (const it of items) {
      const v = it.f(y)
      const st = it.el.style
      const tx = Math.round((v.x ?? 0) * 10) / 10
      const ty = Math.round((v.y ?? 0) * 10) / 10
      const s = v.s == null ? 1 : Math.round(v.s * 10000) / 10000
      const r = Math.round((v.r ?? 0) * 100) / 100
      const o = v.o == null ? 1 : Math.round(clamp(v.o) * 1000) / 1000
      const key = `${tx} ${ty} ${s} ${r} ${o}`
      if (key !== it.key) {
        it.key = key
        st.translate = tx || ty ? `${tx}px ${ty}px` : ''
        st.scale = s === 1 ? '' : String(s)
        st.rotate = r ? `${r}deg` : ''
        st.opacity = o === 1 ? '' : String(o)
      }
      // will-change only while the layer's range is within one screen.
      const near = y > it.a - H && y < it.b + H && y >= it.lf
      if (near !== it.wc) {
        it.wc = near
        st.willChange = near ? 'transform, opacity' : ''
      }
    }
  }

  // The rendered position eases toward the real scroll position (time constant 60 ms), as Apple's pages do.
  function frame(t: number) {
    raf = 0
    const Y = window.pageYOffset
    const dt = last ? Math.min(64, t - last) : 16
    last = t
    if (cur === null) cur = Y
    else cur += (Y - cur) * (1 - Math.exp(-dt / 60))
    if (Math.abs(Y - cur) < 0.5) cur = Y
    paint(cur)
    if (cur !== Y) raf = requestAnimationFrame(frame)
    else last = 0
  }
  const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(frame) }
  const remeasure = () => { if (on && !mraf) mraf = requestAnimationFrame(measure) }
  function listen(t: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) {
    t.addEventListener(ev, fn, o)
    listeners.push([t, ev, fn, o])
  }

  function enable() {
    if (on) return
    on = true
    root.classList.add('dp-on')
    listen(window, 'scroll', onScroll, { passive: true })
    listen(window, 'resize', remeasure)
    if (window.ResizeObserver) {
      ro = new ResizeObserver(remeasure)
      ro.observe(root)
    }
    document.fonts?.ready.then(remeasure)
    measure()
  }
  function disable() {
    if (!on) return
    on = false
    if (raf) cancelAnimationFrame(raf)
    if (mraf) cancelAnimationFrame(mraf)
    raf = mraf = 0
    listeners.forEach(([t, ev, fn, o]) => t.removeEventListener(ev, fn, o))
    listeners = []
    ro?.disconnect()
    ro = null
    clearStyles()
    const hero = $('.hero-stage')
    const track = $('.hero-track')
    const work = $('#work')
    if (hero) hero.style.top = ''
    if (track) track.style.height = ''
    if (work) work.style.marginTop = ''
    root.classList.remove('dp-on')
  }
  const sync = () => (mq.matches ? disable() : enable())
  mq.addEventListener('change', sync)
  sync()
  return () => {
    disable()
    mq.removeEventListener('change', sync)
  }
}

export function useDepthMotion(rootRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !window.matchMedia || !('requestAnimationFrame' in window)) return
    return createDepthMotion(root)
  }, [rootRef])
}
