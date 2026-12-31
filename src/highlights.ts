/*
 * Highlights gallery: a horizontal, snap-scrolling project carousel modelled on the
 * "Get the highlights" gallery on Apple's iPhone pages.
 *
 * Framework-free on purpose: React only renders the markup and calls mountHighlights()
 * from a layout effect. The returned function undoes every class, inline style,
 * listener, observer and pending frame, so React Strict Mode remounts are safe.
 *
 * Markup contract (all hooks are data attributes):
 *   [data-hl-root]      wrapper; receives state classes
 *   [data-hl-scroller]  overflow-x scroller with CSS scroll-snap
 *   [data-hl-item]      one per slide, in order
 *   [data-hl-copy]      elements inside a slide that get the caption parallax
 *   [data-hl-dot]       one button per slide; holds a [data-hl-fill] progress bar
 *   [data-hl-play]      play / pause / replay button
 */

export type HighlightsOptions = {
  /** How long each slide stays before autoplay moves on. */
  slideMs?: number
  /** Duration of a programmatic move between slides (Apple: 1s). */
  moveMs?: number
  /** Start autoplay the first time the gallery is mostly on screen. */
  autoplay?: boolean
  /** Where the play/pause pill sits: floating on wide screens only, floating everywhere, or below the gallery. */
  pill?: 'desktop-only' | 'always' | 'under'
}

const CAPTION_SHIFT = 120 * 0.45 * 3 // Apple: caption offset 120px x multiplier .45 x ease factor 3
const DOT = 8
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function mountHighlights(root: HTMLElement, options: HighlightsOptions = {}): () => void {
  const slideMs = options.slideMs ?? 7000
  const moveMs = options.moveMs ?? 1000
  const scroller = root.querySelector<HTMLElement>('[data-hl-scroller]')
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-hl-item]'))
  const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-hl-dot]'))
  const fills = dots.map((dot) => dot.querySelector<HTMLElement>('[data-hl-fill]'))
  const playButton = root.querySelector<HTMLButtonElement>('[data-hl-play]')
  if (!scroller || items.length < 2) return () => {}

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const reduced = () => motionQuery.matches
  const cleanups: Array<() => void> = []
  const listen = <K extends keyof HTMLElementEventMap>(
    target: HTMLElement | Document | MediaQueryList,
    type: K | string,
    handler: (event: any) => void,
    opts?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, handler, opts)
    cleanups.push(() => target.removeEventListener(type, handler, opts))
  }

  // ---- geometry (measured on resize, never per scroll frame) ----
  let pad = 0
  let step = 1
  let activeWidth = 48
  function measure() {
    const shell = root.closest<HTMLElement>('.site-shell') ?? document.documentElement
    const column = root.parentElement as HTMLElement
    const shellBox = shell.getBoundingClientRect()
    const columnBox = column.getBoundingClientRect()
    pad = Math.max(0, Math.round(columnBox.left - shellBox.left))
    root.style.setProperty('--hl-pad', `${pad}px`)
    const tile = items[0].getBoundingClientRect().width
    root.style.setProperty('--hl-end', `${Math.max(pad, scroller!.clientWidth - pad - tile)}px`)
    step = items[1].offsetLeft - items[0].offsetLeft || 1
    activeWidth = scroller!.clientWidth <= 620 ? 32 : 48 // Apple: 48px track, 32px on phones
    render()
  }

  // ---- state ----
  let progress = 0 // fractional slide index from scroll position
  let current = 0
  let playing = false
  let ended = false
  let elapsed = 0
  let inView = false
  let hovered = false
  let focusedInside = false
  let introDone = false
  let moveFrame = 0
  let tickFrame = 0
  let scrollFrame = 0
  let lastTick = 0
  let moving = false

  function render() {
    progress = Math.min(items.length - 1, Math.max(0, scroller!.scrollLeft / step))
    const calm = reduced()
    items.forEach((item, i) => {
      const offset = progress - i
      const near = Math.max(0, 1 - Math.abs(offset))
      if (calm) {
        item.style.removeProperty('--hl-copy-x')
        item.style.removeProperty('--hl-copy-o')
      } else {
        const clamped = Math.max(-1, Math.min(1, offset))
        item.style.setProperty('--hl-copy-x', `${(-clamped * CAPTION_SHIFT).toFixed(1)}px`)
        item.style.setProperty('--hl-copy-o', Math.pow(near, 3).toFixed(3))
      }
      const dot = dots[i]
      if (dot) dot.style.setProperty('--hl-dot-w', `${(DOT + (activeWidth - DOT) * (calm ? (Math.round(progress) === i ? 1 : 0) : near)).toFixed(2)}px`)
    })
    const nearest = Math.round(progress)
    if (nearest !== current) setCurrent(nearest, false)
  }

  function setCurrent(index: number, resetTimer = true) {
    if (index !== current || resetTimer) elapsed = 0
    current = index
    items.forEach((item, i) => item.classList.toggle('is-current', i === index))
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-current', i === index)
      dot.setAttribute('aria-current', i === index ? 'true' : 'false')
    })
    paintFill()
  }

  function paintFill() {
    fills.forEach((fill, i) => {
      if (!fill) return
      // The current dot reads as a full bar unless the autoplay clock is running or paused part-way.
      const amount = i !== current ? 0 : playing || ended || elapsed > 0 ? Math.min(1, elapsed / slideMs) : 1
      fill.style.transform = `scaleX(${amount.toFixed(4)})`
    })
  }

  function syncButton() {
    root.classList.toggle('is-playing', playing)
    root.classList.toggle('is-ended', ended)
    if (playButton) playButton.setAttribute('aria-label', ended ? 'Replay' : playing ? 'Pause' : 'Play')
  }

  // ---- moving between slides ----
  function stopMove() {
    if (!moveFrame) return
    cancelAnimationFrame(moveFrame)
    moveFrame = 0
    moving = false
    scroller!.style.removeProperty('scroll-snap-type')
    root.classList.remove('is-moving')
  }

  function goTo(requested: number) {
    const index = Math.max(0, Math.min(items.length - 1, requested))
    const target = index * step
    stopMove()
    setCurrent(index)
    if (reduced()) {
      scroller!.scrollTo({ left: target, behavior: 'auto' })
      return
    }
    const from = scroller!.scrollLeft
    if (Math.abs(target - from) < 1) return
    const start = performance.now()
    moving = true
    root.classList.add('is-moving')
    scroller!.style.scrollSnapType = 'none' // snap would fight the per-frame scrollLeft writes
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / moveMs)
      scroller!.scrollLeft = from + (target - from) * easeInOutCubic(t)
      if (t < 1) moveFrame = requestAnimationFrame(frame)
      else {
        moveFrame = 0
        moving = false
        scroller!.style.removeProperty('scroll-snap-type')
        root.classList.remove('is-moving')
        wake()
      }
    }
    moveFrame = requestAnimationFrame(frame)
  }

  // ---- autoplay clock: one rAF loop, only while it can make progress ----
  function canTick() {
    return playing && inView && !hovered && !focusedInside && !moving && !document.hidden
  }

  function tick(now: number) {
    tickFrame = 0
    if (!canTick()) return
    elapsed += Math.min(250, now - lastTick)
    lastTick = now
    if (elapsed >= slideMs) {
      if (current < items.length - 1) {
        goTo(current + 1)
      } else {
        elapsed = slideMs
        playing = false
        ended = true
        syncButton()
      }
    }
    paintFill()
    wake()
  }

  function wake() {
    if (tickFrame || !canTick()) return
    lastTick = performance.now()
    tickFrame = requestAnimationFrame(tick)
  }

  function setPlaying(next: boolean) {
    playing = next
    if (next) ended = false
    syncButton()
    wake()
  }

  // ---- listeners ----
  listen(scroller, 'scroll', () => {
    if (scrollFrame) return
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0
      render()
      if (!moving) wake()
    })
  }, { passive: true })

  const userTakesOver = () => {
    stopMove()
    if (playing) setPlaying(false)
  }
  listen(scroller, 'pointerdown', (event: PointerEvent) => { if (event.pointerType !== 'mouse') userTakesOver() }, { passive: true })
  listen(scroller, 'wheel', (event: WheelEvent) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) userTakesOver() }, { passive: true })
  listen(scroller, 'keydown', (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      userTakesOver()
      goTo(current + (event.key === 'ArrowRight' ? 1 : -1))
    }
  })

  // A click on a slide that is only peeking brings it forward instead of acting on it.
  listen(scroller, 'click', (event: MouseEvent) => {
    const item = (event.target as HTMLElement).closest<HTMLElement>('[data-hl-item]')
    if (!item) return
    const index = items.indexOf(item)
    if (index === current) return
    event.preventDefault()
    event.stopPropagation()
    goTo(index)
  }, { capture: true })

  listen(scroller, 'pointerenter', (event: PointerEvent) => { if (event.pointerType === 'mouse') { hovered = true } })
  listen(scroller, 'pointerleave', () => { hovered = false; wake() })
  // Keyboard focus inside a slide holds the clock; a mouse click that focuses the scroller does not.
  listen(root, 'focusin', (event: FocusEvent) => {
    const target = event.target as HTMLElement
    focusedInside = scroller.contains(target) && target.matches(':focus-visible')
  })
  listen(root, 'focusout', () => { focusedInside = false; wake() })
  listen(document, 'visibilitychange', () => wake())

  dots.forEach((dot, i) => {
    listen(dot, 'click', () => {
      if (ended) { ended = false; syncButton() }
      goTo(i)
    })
  })

  if (playButton) {
    listen(playButton, 'click', () => {
      if (ended) {
        ended = false
        setPlaying(true)
        goTo(0)
      } else {
        setPlaying(!playing)
      }
    })
  }

  listen(motionQuery, 'change', () => {
    if (reduced()) { stopMove(); setPlaying(false) }
    render()
  })

  // ---- visibility: intro of the control bar and autoplay start ----
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      inView = entry.intersectionRatio >= 0.55
      root.classList.toggle('is-in-view', entry.intersectionRatio > 0.15)
      if (inView && !introDone) {
        introDone = true
        root.classList.add('is-activated')
        if (options.autoplay !== false && !reduced()) setPlaying(true)
      }
      wake()
    }
  }, { threshold: [0, 0.15, 0.55, 1] })
  observer.observe(scroller)
  cleanups.push(() => observer.disconnect())

  const resizeObserver = new ResizeObserver(() => measure())
  resizeObserver.observe(scroller)
  cleanups.push(() => resizeObserver.disconnect())

  root.classList.toggle('hl-pill-always', options.pill === 'always')
  root.classList.toggle('hl-pill-under', options.pill === 'under')
  root.classList.add('is-ready')
  measure()
  setCurrent(0)
  syncButton()

  return () => {
    stopMove()
    cancelAnimationFrame(tickFrame)
    cancelAnimationFrame(scrollFrame)
    cleanups.forEach((undo) => undo())
    root.classList.remove('is-ready', 'hl-pill-always', 'hl-pill-under', 'is-playing', 'is-ended', 'is-moving', 'is-in-view', 'is-activated')
    root.style.removeProperty('--hl-pad')
    root.style.removeProperty('--hl-end')
    items.forEach((item) => {
      item.classList.remove('is-current')
      item.style.removeProperty('--hl-copy-x')
      item.style.removeProperty('--hl-copy-o')
    })
    dots.forEach((dot) => { dot.classList.remove('is-current'); dot.style.removeProperty('--hl-dot-w'); dot.removeAttribute('aria-current') })
    fills.forEach((fill) => fill?.style.removeProperty('transform'))
  }
}
