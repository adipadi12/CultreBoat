import { Link, useLocation } from 'react-router-dom'
import { Heart, Palette, Globe, Shield, Layout, Mic, Archive, TrendingUp, Users, Folder, Image, Gift } from 'lucide-react'
import RippleTank from '../components/ripple-tank.tsx'

// Home page - hero section with services, approach, testimonials, and scroll indicator
// Key fix: SVG stroke attributes (strokeWidth, strokeLinecap, strokeLinejoin)
// These were changed from lowercase HTML attributes (stroke-width, stroke-linecap, stroke-linejoin)
// to React camelCase to avoid these DOM errors:
//   "Invalid DOM property `stroke-width`. Did you mean `strokeWidth`?"
//   "Invalid DOM property `stroke-linecap`. Did you mean `strokeLinecap`?"
//   "Invalid DOM property `stroke-linejoin`. Did you mean `strokeLinejoin`?"
const Home: React.FC = () => {
  const location = useLocation()

  return (
    <section id="home" className="min-h-screen relative">
      {/* Background pattern overlay */}
      <div
        className="absolute inset-0 bg-[color:var(--color-background-subtle)] opacity-20 -bottom-40 select-none"
      ></div>

      {/* Hero section */}
      <div className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden md:pt-20 lg:pt-32">
        <RippleTank
          colors={["#05070b", "#0f1724", "#2a3a52", "#cfe0ff"]}
          light={false}
          rain={false}
          reduced={false}  // Always enable pointer interactions, override OS reduce-motion
          className="absolute inset-0 z-[-1]"
        />
        <div className="relative z-10 max-w-6xl mx-auto text-center px-4">
          <div className="inline-block mb-8">
            <span className="tag-primary uppercase text-sm tracking-wider mb-6">
              Creative Studio for Brand Strategy &amp; Digital Creation
            </span>
          </div>

          <h1 className="display-1 font-display font-black text-white leading-tight tracking-tight mb-6">
            Brand Strategy<br />&amp; Digital Creation
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed text-white/70">
            We craft distinctive brand identities...
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
          
          </div>
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <Link
              to="/design"
              className="btn btn-primary"
            >
              View Our Work
            </Link>
            <Link
              to="#services"
              className="btn btn-outline"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>

      {/* Services section */}
      <section id="services" className="section u-padding-y">
        <div className="container">
          <div className="u-text-center mb-16">
            <h2 className="heading-1 mb-6">Our Services</h2>
            <p className="body-caption max-w-2xl mx-auto">
              We offer a full spectrum of brand strategy and digital design services, each tailored to amplify your unique voice and connect with your audience.
            </p>
          </div>

          <div className="grid-primary" aria-label="Services grid">
            <ServiceCard
              icon="TrendingUp"
              title="Brand Strategy"
              description="Research-driven brand positioning, voice development, and market strategy that differentiates you in crowded markets. We uncover what makes you unique and build a strategy that speaks to your audience."
            />
            <ServiceCard
              icon="Palette"
              title="Visual Identity"
              description="Logo systems, color palettes, typography, and visual guidelines that create consistent, recognizable brand touchpoints across every platform and material."
            />
            <ServiceCard
              icon="Globe"
              title="Digital Products"
              description="Website design, mobile experiences, and interactive platforms built with strategy at their core. Beautiful, functional digital products that engage and convert."
            />
            <ServiceCard
              icon="Shield"
              title="Creative Direction"
              description="Photography, illustration, and art direction that brings your brand story to life across print and digital. Visual storytelling that connects emotionally."
            />
            <ServiceCard
              icon="Layout"
              title="Brand Architecture"
              description="Structuring product lines, sub-brands, and portfolio systems that scale coherently as you grow. Strategic organization for long-term success."
            />
            <ServiceCard
              icon="Users"
              title="Experience Design"
              description="User-centered design for physical and digital touchpoints, ensuring every interaction reinforces your brand promise. Seamless experiences at every touchpoint."
            />
          </div>
        </div>
      </section>

      {/* Approach section */}
      <section id="approach" className="section bg-[color:var(--color-background-subtle)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="heading-1 mb-6">Our Approach</h2>
              <p className="body-caption mb-8 leading-relaxed">
                We believe great work comes from a balance of discovery, iteration, and refinement. Our process is collaborative, transparent, and designed to bring your vision to life with precision and care.
              </p>
              <ul className="list-disc list-inside space-y-3 mb-6 max-w-md">
                <li className="body-sm">Discover: We dive deep into your brand, audience, and goals</li>
                <li className="body-sm">Define: We establish clear strategy and direction</li>
                <li className="body-sm">Design: We iterate through concepts and refine the best</li>
                <li className="body-sm">Deliver: We ship polished, production-ready work</li>
              </ul>
            </div>
            <div className="relative">
              <div
                className="rounded-lg overflow-hidden aspect-[4/3] border border-border"
              >
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdabd9d6c79?w=800&h=600&fit=crop"
                  alt="Cultre Boat creative process - strategy and design workshop"
                  className="w-full h-full object-cover transition-transform duration-750 ease-hover group-hover:scale-105"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-transparent to-transparent opacity-70"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-[color:var(--color-primary)]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <blockquote className="blockquote-testimonial mb-8">
              <q>
                Working with Cultre Boat transformed our entire brand presence. Their strategic approach and attention to detail elevated us beyond what we thought possible.
              </q>
            </blockquote>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
              <div className="flex-0">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                  alt="Alex, Founder"
                  className="w-14 h-14 rounded-full object-cover border-4 border-white/20 mb-4"
                />
                <p className="text-sm text-white/60">— Alex, Founder</p>
              </div>
              <div className="flex-0">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
                  alt="Sarah, Creative Director"
                  className="w-14 h-14 rounded-full object-cover border-4 border-white/20 mb-4"
                />
                <p className="text-sm text-white/60">— Sarah, Creative Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll indicator */
      // Shows a "Scroll" arrow at the bottom of the home page
      // SVG uses strokeWidth/strokeLinecap/strokeLinejoin (camelCase) instead of
      // lowercase HTML attributes to avoid React DOM errors:
      // "Invalid DOM property stroke-width. Did you mean strokeWidth?"
      // "Invalid DOM property stroke-linecap. Did you mean strokeLinecap?"
      // "Invalid DOM property stroke-linejoin. Did you mean strokeLinejoin?"
      }
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-[color:var(--color-text-muted)] text-sm opacity-50 transition-opacity hover:opacity-70"
        aria-label="Scroll down"
      >
        <span>Scroll</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </section>
  )
}

/* Service card component with editorial design */
const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <article
      className="service-card bg-white rounded-lg p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-normal group-hover:shadow-2xl group-hover:translate-y-[-2px] hover:bg-[color:var(--color-background-subtle)]"
      aria-label={title}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 flex items-center justify-center group-hover:text-[color:var(--color-primary-light)] transition-colors">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="1" x2="12" y2="23" />
            <line x1="5" y1="12" x2="19" y2="12" />
            <path d="M10 8l-5.7 2.1-2.1-5.7L4 16l6.4-1.6L10 8z" />
            <ellipse cx="12" cy="16" rx="6" ry="3" />
          </svg>
        </div>
        <div className="flex-1 pt-1">
          <h3 className="font-display font-bold text-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-light)] transition-colors">{title}</h3>
          <p className="body-caption mt-2 line-clamp-3">{description}</p>
        </div>
      </div>
    </article>
  )
}

ServiceCard.displayName = 'ServiceCard'

interface ServiceCardProps {
  icon: string
  title: string
  description: string
}

/* Tag component for hero */
const Tag: React.FC = () => {
  return (
    <span
      className="tag-primary uppercase text-xs tracking-wider"
      style={{ display: 'inline-block' }}
    >
      {/* Content injected via props }} */}
    </span>
  )
}

Tag.displayName = 'Tag'

export default Home