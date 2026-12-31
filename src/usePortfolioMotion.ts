import { useEffect, type RefObject } from 'react'

const WIDE_QUERY = '(min-width: 901px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
const ENTRANCE_TARGETS = '.project-art, .education-card, .skills-icon'
const STAGGER_MS = 60

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

// Everything here is optional: if an API is missing or the visitor asks for
// reduced motion, the hook does nothing and the page stays in its static layout.
function enable(root: HTMLElement, wide: MediaQueryList): () => void {
  const track = root.querySelector<HTMLElement>('.hero-track')
  const stage = root.querySelector<HTMLElement>('.hero-stage')
  // The highlights gallery owns the motion of its own cards.
  const items = Array.from(root.querySelectorAll<HTMLElement>(ENTRANCE_TARGETS)).filter((el) => !el.closest('.highlights'))
  const cleanups: Array<() => void> = []

  let trackTop = 0
  let distance = 1
  let parallax = false
  let target = 0
  let written = 0
  let frame = 0
  let measureFrame = 0

  const writeProgress = () => {
    frame = 0
    written = target
    track?.style.setProperty('--hero-p', String(written))
  }

  const schedule = () => {
    if (!frame && target !== written) frame = window.requestAnimationFrame(writeProgress)
  }

  const onScroll = () => {
    if (!parallax) return
    target = clamp01((window.scrollY - trackTop) / distance)
    schedule()
  }

  // Layout reads happen only here (after layout, on resize), never per scroll frame.
  const measure = () => {
    measureFrame = 0
    if (!track || !stage) return
    // Sticky needs a non-scrolling clip on the shell; older engines keep the free-flow motion.
    const canStick = typeof CSS !== 'undefined' && CSS.supports('overflow', 'clip')
    parallax = wide.matches
    const hold = parallax && canStick && stage.offsetHeight <= document.documentElement.clientHeight
    track.toggleAttribute('data-parallax', parallax)
    track.toggleAttribute('data-hold', hold)
    trackTop = track.getBoundingClientRect().top + window.scrollY
    distance = hold ? Math.max(1, track.offsetHeight - stage.offsetHeight) : Math.max(1, window.innerHeight / 3)
    if (parallax) {
      onScroll()
    } else {
      target = 0
      schedule()
    }
  }

  const scheduleMeasure = () => {
    if (!measureFrame) measureFrame = window.requestAnimationFrame(measure)
  }

  if (track && stage) {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', scheduleMeasure)
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleMeasure)
    })
    if ('ResizeObserver' in window) {
      const resizeObserver = new ResizeObserver(scheduleMeasure)
      resizeObserver.observe(stage)
      cleanups.push(() => resizeObserver.disconnect())
    }
    measure()
  }

  const delayFor = (el: HTMLElement) => {
    const card = el.closest<HTMLElement>('.project-card')
    const grid = card?.parentElement
    if (!card || !grid) return 0
    const styles = getComputedStyle(card)
    if (styles.gridColumnStart.startsWith('span')) return 0
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length
    const index = Array.from(grid.children).indexOf(card)
    return (index % columns) * STAGGER_MS
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target as HTMLElement
      observer.unobserve(el)
      el.style.setProperty('--motion-delay', `${delayFor(el)}ms`)
      el.classList.add('motion-in')
    }
  }, { threshold: 0.15 })
  items.forEach((el) => observer.observe(el))

  // A visitor who jumps straight to a section meets it already at rest.
  const settleHashTarget = () => {
    let id = window.location.hash.slice(1)
    try {
      id = decodeURIComponent(id)
    } catch {
      return // a malformed fragment such as #% names no section
    }
    const section = id ? document.getElementById(id) : null
    if (section) items.filter((el) => section.contains(el)).forEach((el) => observer.unobserve(el))
  }
  settleHashTarget()
  window.addEventListener('hashchange', settleHashTarget)

  cleanups.push(() => {
    observer.disconnect()
    window.removeEventListener('hashchange', settleHashTarget)
    window.cancelAnimationFrame(frame)
    window.cancelAnimationFrame(measureFrame)
    items.forEach((el) => {
      el.classList.remove('motion-in')
      el.style.removeProperty('--motion-delay')
    })
    track?.removeAttribute('data-parallax')
    track?.removeAttribute('data-hold')
    track?.style.removeProperty('--hero-p')
    root.removeAttribute('data-motion')
  })

  root.setAttribute('data-motion', 'on')
  return () => cleanups.forEach((fn) => fn())
}

export function usePortfolioMotion(rootRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (!('IntersectionObserver' in window) || !('requestAnimationFrame' in window) || !window.matchMedia) return

    const reduced = window.matchMedia(REDUCED_QUERY)
    const wide = window.matchMedia(WIDE_QUERY)
    let teardown: (() => void) | null = null

    const apply = () => {
      teardown?.()
      teardown = reduced.matches ? null : enable(root, wide)
    }
    apply()
    reduced.addEventListener?.('change', apply)

    return () => {
      reduced.removeEventListener?.('change', apply)
      teardown?.()
      teardown = null
    }
  }, [rootRef])
}
