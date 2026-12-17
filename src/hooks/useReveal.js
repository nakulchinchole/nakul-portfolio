import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export function useReveal(reduced) {
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach(el =>
        gsap.from(el, { y: 32, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }))
      gsap.utils.toArray('[data-frame]').forEach(el =>
        gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
      gsap.from('[data-line]', { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: '#education', start: 'top 60%', end: 'center 50%', scrub: true } })
    })
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [reduced])
}
