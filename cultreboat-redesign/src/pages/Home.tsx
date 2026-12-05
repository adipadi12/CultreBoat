import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import boat from '../assets/boat.png'
import studio from '../assets/work/studio.webp'
import studioStyling from '../assets/work/studio-styling.webp'
import studioLocation from '../assets/work/studio-location.webp'
import ProjectGallery from '../components/ProjectGallery'
import { usePageMotion } from '../components/usePageMotion'

// Edit the service cards here. An optional link makes the service title navigable.
const services = [
  { title: 'Design', description: 'Brand strategy, visual identity, art direction, print and digital design.', link: '/design' },
  { title: 'Social', description: 'Content strategy, photography, styling and social media management.' },
  { title: 'PR', description: 'Editorial strategy, media placements, talent sourcing and collaborations.' },
]

// Home assembles the hero, selected portfolio work, services, and studio introduction.
export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  usePageMotion(root)

  return (
    <div ref={root}>
      {/* Edit the main headline, CTA, and decorative sailboat here. The data attributes opt into GSAP. */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-top eyebrow"><span><i className="signal" /> Independent creative studio</span><span className="hero-location">New Delhi, India</span></div>
          <div className="hero-body">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span data-enter>Stories that</span>
                <em data-enter>make waves.</em>
              </h1>
              <p data-enter>Brand strategy and digital creation for brands with a story to tell.</p>
              <div data-enter><Link className="pill pill-pink" to="/design">Explore our work <ArrowUpRight size={20} /></Link></div>
            </div>
            <div className="hero-illustration" aria-hidden="true" data-enter>
              <div className="boat-orbit">
                <div className="orbit-middle" />
                <div className="orbit-inner" />
                <div className="boat-wake" />
                <img src={boat} alt="" width="525" height="350" fetchPriority="high" data-float />
              </div>
            </div>
          </div>
          <div className="hero-bottom eyebrow">
            <a href="#selected-work"><ArrowDown size={16} /> Selected work</a>
            <span className="ripple-hint">Move or tap to make ripples</span>
          </div>
        </div>
      </section>
      <section className="work-section section-pad light-water" id="selected-work">
        <div className="shell">
          <div className="section-heading">
            <div data-reveal><p className="eyebrow" data-reveal-text><span className="signal" /> The portfolio</p><h2 data-reveal-text>Selected <em>work.</em></h2></div>
            <Link className="pill pill-outline" to="/design">View all work <ArrowUpRight size={19} /></Link>
          </div>
          {/* Featured mode uses the first four projects from the shared gallery. */}
          <ProjectGallery featured />
        </div>
      </section>
      <section className="services-section section-pad" id="services">
        <div className="shell services-inner">
          <div data-reveal><p className="eyebrow" data-reveal-text><span className="signal" /> Our services</p><h2 data-reveal-text>What we <em>do.</em></h2></div>
          <div className="service-list">
            {services.map((service) => (
              <article key={service.title} className="service" data-reveal>
                <h3 data-reveal-text>{service.link ? <Link to={service.link}>{service.title} <ArrowUpRight size={20} /></Link> : service.title}</h3>
                <p data-reveal-text>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* Edit the studio photos and copy here. Keep the id in sync with the header link. */}
      <section className="section-pad light-water" id="studio">
        <div className="shell studio-inner">
          <div className="studio-photos">
            <div className="studio-photo studio-photo-wide" data-image-reveal>
              <img src={studio} alt="Cultre Boat team on set during a fashion shoot" loading="lazy" decoding="async" />
            </div>
            <div className="studio-photo" data-image-reveal>
              <img src={studioStyling} alt="A stylist adjusting a model’s outfit during a studio shoot" loading="lazy" decoding="async" />
            </div>
            <div className="studio-photo" data-image-reveal>
              <img src={studioLocation} alt="A crew member holding a light on an outdoor shoot" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="studio-copy" data-reveal>
            <p className="eyebrow" data-reveal-text><span className="signal" /> The studio</p>
            <h2 data-reveal-text>Good stories <em>start here.</em></h2>
            <p data-reveal-text>We’re a New Delhi team of strategists, designers, writers and makers. We work closely with our clients to find the heart of their story and bring it to life across design, content and campaigns.</p>
            <a className="pill pill-outline" href="#contact">Meet us <ArrowUpRight size={19} /></a>
          </div>
        </div>
      </section>
    </div>
  )
}
