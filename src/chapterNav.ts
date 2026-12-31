// Draft 6: Apple-style chapter nav.
// - Pill mode (iPhone 18 Pro local nav): the header scrolls away with the hero,
//   then slides back in as a frosted pill once the hero's buttons leave the screen.
// - Bar mode (Mac local nav): the header sticks as a compact frosted bar.
// - Both: the current chapter's tab is marked with aria-current and a capsule
//   slides to it. Cross-fades are pure CSS (animation-timeline: view()).
// No scroll listeners: three IntersectionObservers and one ResizeObserver.

const CHAPTERS = ['home', 'work', 'projects', 'games', 'about', 'skills', 'contact'] as const
type Chapter = (typeof CHAPTERS)[number]

export function initChapterNav(shell: HTMLElement, scroller: HTMLElement | null = null): () => void {
  const header = shell.querySelector<HTMLElement>('.topbar')
  const nav = header?.querySelector<HTMLElement>('.nav')
  const indicator = nav?.querySelector<HTMLElement>('.nav-indicator')
  const sentinel = shell.querySelector<HTMLElement>('.nav-sentinel')
  const heroActions = shell.querySelector<HTMLElement>('.hero-actions')
  const footer = shell.querySelector<HTMLElement>('.footer')
  if (!header || !nav || !indicator || !sentinel || !heroActions || !footer || !('IntersectionObserver' in window)) return () => {}

  const links = new Map<Chapter, HTMLAnchorElement>()
  nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => links.set(a.hash.slice(1) as Chapter, a))
  const sections = CHAPTERS.map((id) => shell.querySelector<HTMLElement>(`#${id}`)).filter(Boolean) as HTMLElement[]

  let current: Chapter | null = null
  let lockUntil = 0
  let lockTimer = 0
  let atFooter = false
  let pastHero = false
  const inBand = new Set<Chapter>()

  const rootTop = () => (scroller ? scroller.getBoundingClientRect().top : 0)

  function place(animate: boolean) {
    const a = current ? links.get(current) : undefined
    const tabbed = a && !a.classList.contains('nav-contact') && getComputedStyle(nav!).position !== 'absolute'
    if (!a || !tabbed) { indicator!.style.opacity = '0'; return }
    const wasHidden = indicator!.style.opacity !== '1'
    if (wasHidden || !animate) indicator!.style.transition = 'opacity .25s'
    indicator!.style.setProperty('--ind-x', `${a.offsetLeft - 12}px`)
    indicator!.style.setProperty('--ind-w', `${a.offsetWidth + 24}px`)
    if (wasHidden || !animate) { void indicator!.offsetWidth; indicator!.style.transition = '' }
    indicator!.style.opacity = '1'
  }

  function setCurrent(next: Chapter | null) {
    if (next === current) return
    current = next
    links.forEach((a, id) => (id === next ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
    place(true)
  }

  function decide() {
    if (performance.now() < lockUntil) return
    if (atFooter) return setCurrent('contact')
    const hit = [...CHAPTERS].reverse().find((id) => inBand.has(id))
    if (hit) setCurrent(hit === 'home' ? null : hit)
  }

  // 1. Which chapter crosses a line 40% down the screen.
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.id as Chapter) : inBand.delete(e.target.id as Chapter)))
    decide()
  }, { root: scroller, rootMargin: '-40% 0px -59% 0px' })
  sections.forEach((s) => spy.observe(s))

  // 2. The footer fully on screen means the reader reached Contact.
  const end = new IntersectionObserver(([e]) => { atFooter = e.intersectionRatio > 0.98; decide() }, { root: scroller, threshold: [0, 0.99] })
  end.observe(footer)

  // 3. Bar mode: the header has stuck. Pill mode: the hero's buttons are gone.
  const edges = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const above = !e.isIntersecting && e.boundingClientRect.bottom <= (e.rootBounds?.top ?? rootTop()) + 1
      if (e.target === sentinel) header!.classList.toggle('is-stuck', above)
      else { pastHero = above; header!.classList.toggle('is-revealed', above) }
    })
  }, { root: scroller })
  edges.observe(sentinel)
  edges.observe(heroActions)

  // Keyboard users reaching the hidden pill bring it back.
  const onFocusIn = () => { if (header!.getBoundingClientRect().bottom <= rootTop() + 1) header!.classList.add('is-revealed') }
  const onFocusOut = (e: FocusEvent) => { if (!header!.contains(e.relatedTarget as Node)) header!.classList.toggle('is-revealed', pastHero) }
  header.addEventListener('focusin', onFocusIn)
  header.addEventListener('focusout', onFocusOut)

  // A tapped chapter lights at once; the spy waits until the smooth scroll settles.
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    const id = a?.hash.slice(1) as Chapter | undefined
    if (!id || !CHAPTERS.includes(id)) return
    setCurrent(id === 'home' ? null : id)
    lockUntil = performance.now() + 1000
    clearTimeout(lockTimer)
    lockTimer = window.setTimeout(decide, 1050)
  }
  shell.addEventListener('click', onClick)

  const resize = new ResizeObserver(() => place(false))
  resize.observe(nav)

  return () => {
    spy.disconnect(); end.disconnect(); edges.disconnect(); resize.disconnect()
    header.removeEventListener('focusin', onFocusIn)
    header.removeEventListener('focusout', onFocusOut)
    shell.removeEventListener('click', onClick)
    clearTimeout(lockTimer)
    header.classList.remove('is-stuck', 'is-revealed')
  }
}
