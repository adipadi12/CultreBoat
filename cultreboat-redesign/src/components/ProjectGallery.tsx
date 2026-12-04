import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import kalki from '../assets/work/kalki-fashion.webp'
import gur from '../assets/work/gur-organics.webp'
import print from '../assets/work/print-and-digital.webp'
import identity from '../assets/work/identity.webp'

const projects = [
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
    title: 'Fashion identity', category: 'Brand identity', image: identity, position: '50% 45%',
    alt: 'Fashion imagery from the studio’s brand identity portfolio',
    description: 'An example of how photography, visual identity and tone of voice can work together in fashion branding.',
  },
  {
    title: 'Print & digital', category: 'Collaterals', image: print, position: '50% 38%',
    alt: 'Fashion editorial with a pink patterned outfit and a colorful table setting',
    description: 'An editorial image from the studio’s print and digital design portfolio.',
  },
] as const

const filters = ['All', ...new Set(projects.map(({ category }) => category))]
type Project = (typeof projects)[number]

export default function ProjectGallery({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [project, setProject] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const selection = featured ? projects.slice(0, 2) : projects.filter(({ category }) => filter === 'All' || category === filter)

  useEffect(() => {
    if (project && !dialog.current?.open) dialog.current?.showModal()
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
      <div className="project-grid">
        {selection.map((item) => (
          <article className="project-card" key={item.title}>
            <h3>
              <button type="button" className="project-button" aria-label={`View ${item.title} — ${item.category}`} aria-haspopup="dialog" onClick={(event) => {
                opener.current = event.currentTarget
                setProject(item)
              }}>
                <span className="project-image">
                  <img src={item.image} alt={item.alt} style={{ objectPosition: item.position }} fetchPriority="low" decoding="async" />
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
          </div>
        )}
      </dialog>
    </>
  )
}
