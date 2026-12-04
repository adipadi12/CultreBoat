import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import ProjectGallery from '../components/ProjectGallery'
import { usePageMotion } from '../components/usePageMotion'

// Design owns the portfolio introduction. ProjectGallery owns the filters, card data, and previews.
export default function Design() {
  const root = useRef<HTMLDivElement>(null)
  usePageMotion(root)

  return (
    <div ref={root}>
      <section className="design-hero">
        <div className="shell design-hero-inner">
          <div>
            <p className="eyebrow" data-enter><span className="signal" /> Cultre Boat portfolio</p>
            <h1 data-enter>Stories <em>by design.</em></h1>
          </div>
          <div data-enter>
            <p>From the first idea to the finishing detail, we build visual worlds for brands to grow into.</p>
            <a className="text-link" href="#design-work">Browse projects <ArrowDown size={18} /></a>
          </div>
        </div>
      </section>
      {/* The intro CTA jumps here. ProjectGallery renders its full list when featured is omitted. */}
      <section className="design-work section-pad light-water" id="design-work" aria-labelledby="design-work-title">
        <div className="shell">
          <h2 className="visually-hidden" id="design-work-title">Design projects</h2>
          <ProjectGallery />
        </div>
      </section>
    </div>
  )
}
