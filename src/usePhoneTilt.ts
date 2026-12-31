import { useEffect, type RefObject } from 'react'

const TILT_QUERY = '(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const MAX_DEG = 6

// Writes --tilt-x / --tilt-y (degrees) on the phone from the pointer's position over the hero.
// Outside the query the properties stay unset and the phone is static.
export function usePhoneTilt(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const phone = ref.current
    const area = phone?.parentElement
    if (!phone || !area || !window.matchMedia) return
    const query = window.matchMedia(TILT_QUERY)
    let frame = 0
    let x = 0
    let y = 0

    const write = () => {
      frame = 0
      phone.style.setProperty('--tilt-x', `${x}deg`)
      phone.style.setProperty('--tilt-y', `${y}deg`)
    }
    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect()
      const nx = (event.clientX - box.left) / box.width - 0.5
      const ny = (event.clientY - box.top) / box.height - 0.5
      y = Math.max(-0.5, Math.min(0.5, nx)) * 2 * MAX_DEG
      x = -Math.max(-0.5, Math.min(0.5, ny)) * 2 * MAX_DEG
      if (!frame) frame = window.requestAnimationFrame(write)
    }
    const leave = () => {
      x = 0
      y = 0
      if (!frame) frame = window.requestAnimationFrame(write)
    }
    const clear = () => {
      window.cancelAnimationFrame(frame)
      frame = 0
      phone.style.removeProperty('--tilt-x')
      phone.style.removeProperty('--tilt-y')
    }
    const apply = () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
      clear()
      if (!query.matches) return
      area.addEventListener('pointermove', move)
      area.addEventListener('pointerleave', leave)
    }
    apply()
    query.addEventListener?.('change', apply)
    return () => {
      query.removeEventListener?.('change', apply)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
      clear()
    }
  }, [ref])
}
