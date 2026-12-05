import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight, X } from 'lucide-react'
import kalki from '../assets/work/kalki-fashion.webp'
import gur from '../assets/work/gur-organics.webp'
import print from '../assets/work/print-and-digital.webp'
import identity from '../assets/work/identity.webp'
import fashion from '../assets/work/fashion-photography.webp'
import product from '../assets/work/product-photography.webp'
import exhibition from '../assets/work/exhibition-guidelines.webp'
import exhibitionDetails from '../assets/work/exhibition-details.webp'
import editorial from '../assets/work/editorial-layouts.webp'
import printDetails from '../assets/work/print-details.webp'

import { revealText } from './usePageMotion'

type Project = {
  title: string
  category: string
  image: string
  position: string
  alt: string
  description: string
  detail?: { image: string; alt: string }
}

// Add or reorder projects here. Each record supplies card copy, image crop, alt text, and preview copy.
const projects: Project[] = [
  {
    title: 'Kalki Fashion', category: 'Creative direction', image: kalki, position: '50% 42%',
    alt: 'Black-and-white fashion editorial for Kalki',
    description: 'An editorial look at Kalki Fashion, featured in the studio’s creative direction and brand positioning portfolio.',
  },
  {
    title: 'Gur Organics', category: 'Campaigns', image: gur, position: '50% 55%',
    alt: 'Two figures walking through a sunlit field',
    description: 'A campaign set against an open landscape, using warm, natural imagery to tell the Gur Organics story.',
  },
  {
    title: 'Fashion photography', category: 'Photography', image: fashion, position: '50% 37%',
    alt: 'Two models in embroidered outfits against a backdrop of palm shadows',
    description: 'A fashion editorial that uses warm light and shadow to frame the embroidery and silhouettes.',
  },
  {
    title: 'Visual vocabulary', category: 'Exhibition design', image: exhibition, position: '50% 56%',
    alt: 'A hand reaching for a gin bottle on a colorful tabletop',
    description: 'Images from the studio’s Visual Vocabulary portfolio, exploring how color, props and composition carry an identity across a series.',
    detail: { image: exhibitionDetails, alt: 'A bottle of amber spirits held against a sequined backdrop' },
  },
  {
    title: 'Fashion identity', category: 'Brand identity', image: identity, position: '50% 45%',
    alt: 'Fashion imagery from the studio’s brand identity portfolio',
    description: 'An example of how photography, visual identity and tone of voice can work together in fashion branding.',
  },
  {
    title: 'Print & digital', category: 'Collaterals', image: print, position: '50% 38%',
    alt: 'Fashion editorial with a pink patterned outfit and a colorful table setting',
    description: 'An editorial image from the studio’s print and digital design portfolio.',
    detail: { image: printDetails, alt: 'Pink and orange packages arranged on a coral backdrop' },
  },
  {
    title: 'Product photography', category: 'Photography', image: product, position: '50% 56%',
    alt: 'A small embellished handbag against a red embroidered outfit',
    description: 'A product photograph that frames a fashion accessory against the textures and detail of an embroidered garment.',
  },
  {
    title: 'Editorial layouts', category: 'Collaterals', image: editorial, position: '50% 20%',
    alt: 'An editorial layout featuring fashion photography, text, and product images',
    description: 'A layout from the studio’s mailer portfolio that brings campaign imagery and product selections together in one composition.',
  },
]

// Derive filter labels from the project categories so new categories appear automatically.
const filters = ['All', ...new Set(projects.map(({ category }) => category))]
const featuredCount = 4

export default function ProjectGallery({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [project, setProject] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  // Home displays the first four records. Design displays the selected category or the whole list.
  const selection = featured ? projects.slice(0, featuredCount) : projects.filter(({ category }) => filter === 'All' || category === filter)

  // Stagger visible cards after a filter change and animate other cards when they scroll into view.
  useLayoutEffect(() => {
    const gallery = grid.current
    if (!gallery) return
    const motion = gsap.matchMedia(gallery)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const visible: HTMLElement[] = []
      const start = { y: 22, opacity: 0.6 }
      const finish = { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' }
      for (const card of gallery.querySelectorAll<HTMLElement>('.project-card')) {
        const { top, bottom } = card.getBoundingClientRect()
        if (bottom <= 0) continue
        if (top < window.innerHeight) {
          visible.push(card)
          continue
        }
        gsap.fromTo(card, start, {
          ...finish, immediateRender: false,
          scrollTrigger: { trigger: card, start: 'top 94%', once: true },
        })
      }
      for (const caption of gallery.querySelectorAll<HTMLElement>('.project-caption')) {
        if (caption.getBoundingClientRect().top >= window.innerHeight) {
          revealText(caption, '.project-title, .project-category')
        }
      }
      if (visible.length) gsap.fromTo(visible, start, { ...finish, stagger: 0.08 })
    })

    return () => motion.revert()
  }, [filter, featured])

  // Open the native modal after React has rendered the selected project.
  useLayoutEffect(() => {
    const modal = dialog.current
    if (!project || !modal) return
    if (!modal.open) modal.showModal()
    const motion = gsap.matchMedia(modal)
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.project-detail', { y: 16, opacity: 0.65, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' })
    })
    return () => motion.revert()
  }, [project])

  return (
    <>
      {!featured && (
        <div className="filter-list" role="group" aria-label="Filter projects">
          {filters.map((category) => (
            <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
      )}
      <div className="project-grid" ref={grid}>
        {selection.map((item, index) => (
          <article className="project-card" key={item.title}>
            <h3>
              <button type="button" className="project-button" aria-label={`View ${item.title} — ${item.category}`} aria-haspopup="dialog" onClick={(event) => {
                opener.current = event.currentTarget
                setProject(item)
              }}>
                <span className="project-image">
                  <img src={item.image} alt={item.alt} style={{ objectPosition: item.position }} loading={index < 2 ? 'eager' : 'lazy'} fetchPriority="low" decoding="async" />
                </span>
                <span className="project-caption">
                  <span><span className="project-title">{item.title}</span><span className="project-category">{item.category}</span></span>
                  <span className="project-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
                </span>
              </button>
            </h3>
          </article>
        ))}
      </div>
      {/* The native dialog handles modal focus and Escape. On close, return focus to the opening card. */}
      <dialog ref={dialog} aria-labelledby="project-dialog-title" onClose={() => {
        setProject(null)
        opener.current?.focus({ preventScroll: true })
      }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        {project && (
          <div className="project-detail">
            <button type="button" className="detail-close" aria-label="Close project" onClick={() => dialog.current?.close()} autoFocus><X /></button>
            <img src={project.image} alt={project.alt} />
            <div className="project-detail-copy">
              <p className="eyebrow">{project.category}</p>
              <h2 id="project-dialog-title">{project.title}</h2>
              <p>{project.description}</p>
            </div>
            {project.detail && <img className="project-detail-secondary" src={project.detail.image} alt={project.detail.alt} />}
          </div>
        )}
      </dialog>
    </>
  )
}
