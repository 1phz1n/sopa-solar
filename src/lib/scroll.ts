import Lenis from 'lenis'

let lenis: Lenis | null = null

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Rolagem suave (Lenis), desligada para quem prefere menos movimento. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  let id = 0
  const raf = (time: number) => {
    lenis?.raf(time)
    id = requestAnimationFrame(raf)
  }
  id = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
  }
}

export function stopScroll(stop: boolean) {
  if (stop) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = stop ? 'hidden' : ''
}

/** Rola até uma seção pelo id, compensando o cabeçalho fixo. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const offset = id === 'inicio' ? 0 : -72
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.2 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  history.replaceState(null, '', `#${id}`)
}
