import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Animate only elements in the supplied page. The data attributes below opt specific elements in.
export function usePageMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const page = root.current
    if (!page) return

    const motion = gsap.matchMedia(page)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      // Adjust the slide distance, timing, and stagger for the entrance animation here.
      gsap.from('[data-enter]', {
        y: 24, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out',
        clearProps: 'opacity,transform',
      })

      // Animate below-the-fold elements once as they enter the viewport. Content already visible stays in place.
      for (const el of page.querySelectorAll<HTMLElement>('[data-reveal]')) {
        if (el.getBoundingClientRect().top < window.innerHeight) continue
        gsap.from(el, {
          y: 22, duration: 0.7, ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      }

      // Reveal studio photographs from their cropped frames as they enter the viewport.
      for (const frame of page.querySelectorAll<HTMLElement>('[data-image-reveal]')) {
        gsap.fromTo(frame, { clipPath: 'inset(0% 0% 18% 0%)', y: 14 }, {
          clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 0.85, ease: 'power3.out',
          immediateRender: false, clearProps: 'clipPath,transform',
          scrollTrigger: { trigger: frame, start: 'top 91%', once: true },
        })
      }

      // Float the Home sailboat while it is in view. Edit y, rotation, or duration to change the motion.
      const boat = page.querySelector('[data-float]')
      if (boat) {
        gsap.to(boat, {
          y: -11, rotation: 2.25, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true,
          scrollTrigger: { trigger: boat, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
        })
      }
    })

    // Revert styles and remove ScrollTriggers when leaving the route or changing the motion preference.
    return () => motion.revert()
  }, [root])
}
