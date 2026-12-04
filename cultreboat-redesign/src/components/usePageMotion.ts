import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePageMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const page = root.current
    if (!page) return

    const motion = gsap.matchMedia(page)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-enter]', {
        y: 24, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out',
        clearProps: 'opacity,transform',
      })

      for (const el of page.querySelectorAll<HTMLElement>('[data-reveal]')) {
        if (el.getBoundingClientRect().top < window.innerHeight) continue
        gsap.from(el, {
          y: 22, duration: 0.7, ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      }

      const boat = page.querySelector('[data-float]')
      if (boat) {
        gsap.to(boat, {
          y: -11, rotation: 2.25, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true,
          scrollTrigger: { trigger: boat, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
        })
      }
    })

    return () => motion.revert()
  }, [root])
}
