import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
let lenis = null
export function scrollToId(id) {
  const el = document.getElementById(id); if (!el) return
  lenis ? lenis.scrollTo(el, { offset: -64 }) : el.scrollIntoView()
  history.replaceState(null, '', '#' + id)
}
export function startLenis() {
  lenis = new Lenis({ duration: 1.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = ms => lenis.raf(ms * 1000)
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}
