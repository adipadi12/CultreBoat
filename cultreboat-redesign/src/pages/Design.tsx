import { Link, useLocation } from 'react-router-dom'
import { Filter, Landmark, Map, Download, Palette, Globe, Layout, Users, Gift, Image, TrendingUp, Shield } from 'lucide-react'

const Design: React.FC = () => {
  const location = useLocation()

  return (
    <section id="design" className="min-h-screen relative">
      {/* Fixed navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[color:rgba(30,41,59,0.8)] backdrop-blur-md border-b border-border transition-all duration-300">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="font-display font-bold text-xl text-white">Cultre Boat</a>
            <ul className="hidden md:flex items-center gap-8">
              <li><Link to="/" className="text-[color:rgba(255,255,255,0.6)] hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/design" className="text-[color:rgba(255,255,255,0.6)] hover:text-white transition-colors" aria-current="page">Design</Link></li>
              <li><Link to="/about" className="text-[color:rgba(255,255,255,0.6)] hover:text-white transition-colors">About</Link></li>
            </ul>
            <button className="md:hidden text-white" aria-label="Open menu">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <div className="relative pt-20 md:pt-32">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-[color:var(--color-primary)] mb-4">
                Selected Projects
              </h1>
              <p className="text-[color:var(--color-text-muted)] text-lg max-w-2xl mx-auto">
                A curated selection of brand strategy and digital creation work
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ProjectCard
                image="https://images.unsplash.com/photo-1511554058104-7d04c0039d3d?w=800&h=600&fit=crop"
                imageAlt="Visual identity work for a lifestyle brand"
                title="Visual Identity"
                subtitle="Lifestyle Brand Refresh"
                badge="Brand Strategy"
                description="Comprehensive visual identity system including logo, color palette, typography, and brand guidelines developed for a sustainable lifestyle brand targeting urban millennials."
              />
              <ProjectCard
                image="https://images.unsplash.com/photo-1460925895917-afdabd9d6c79?w=800&h=600&fit=crop"
                imageAlt="Digital platform interface"
                title="Digital Platform"
                subtitle="Creative Studio Website"
                badge="Web Design"
                description="A bold, interactive website for a creative studio featuring custom animations, editorial layouts, and a curated portfolio showcase."
              />
              <ProjectCard
                image="https://images.unsplash.com/photo-1558655146-9f40e98d665b?w=800&h=600&fit=crop"
                imageAlt="Print campaign materials"
                title="Print Campaign"
                subtitle="Annual Report"
                badge="Print Design"
                description="Award-winning annual report design with editorial layouts, custom typography, and sustainable print specifications for a non-profit arts organization."
              />
              <ProjectCard
                image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop"
                imageAlt="Brand strategy work"
                title="Brand Strategy"
                subtitle="Corporate Rebrand"
                badge="Strategy"
                description="Full brand strategy including market research, positioning, voice development, and visual identity for a tech company undergoing corporate rebranding."
              />
              <ProjectCard
                image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=600&fit=crop"
                imageAlt="Voice tone materials"
                title="Voice Tone"
                subtitle="Brand Voice"
                badge="Strategy"
                description="Developed brand voice and tone guidelines including personality framework, messaging architecture, and tone examples across multiple customer touchpoints."
              />
              <ProjectCard
                image="https://images.unsplash.com/photo-1519383526530-9686d10aa5bc?w=800&h=600&fit=crop"
                imageAlt="Visual vocabulary exhibition"
                title="Visual Vocabulary"
                subtitle="Exhibition Materials"
                badge="Design"
                description="Exhibition design and collateral for a visual vocabulary showcase, including posters, signage, digital displays, and interactive elements exploring the building blocks of visual language."
              />
            </div>

            <div className="mt-16 pt-12 border-t bg-[color:var(--color-background-subtle)]">
              <div className="container">
                <h2 className="font-display font-bold text-2xl md:text-3xl mb-8 text-[color:var(--color-primary)] text-center">
                  Selected Collaborations
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].flatMap((n) => [1, 2, 3]).map((_, i) => (
                    <div key={i} className="flex justify-center">
                      <img
                        src={`https://via.placeholder.com/200x200/1e293b/ffffff?text=${((i % 14) + 1)}`}
                        alt={`Collaboration ${i + 1}`}
                        className="opacity-80 hover:opacity-100 transition-opacity duration-300 group:hover:shadow-outline w-20 h-20 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface ProjectCardProps {
  image: string
  imageAlt: string
  title: string
  subtitle: string
  badge: string
  description: string
}

/* Project card component with editorial design */
const ProjectCard: React.FC<ProjectCardProps> = ({ image, imageAlt, title, subtitle, badge, description }) => {
  return (
    <article
      className="project-card rounded-lg overflow-hidden border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group-hover:shadow-2xl group-hover:-translate-y-1"
      aria-label={title}
    >
      <div className="relative">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-48 object-cover transition-transform duration-750 ease-hover group-hover:scale-105"
        />
        <span
          className="absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded capitalize"
          style={{ backgroundColor: '#1e293b', color: '#ffffff' }}
        >
          {badge}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-[color:var(--color-primary)] mb-1">{title}</h3>
        <p className="text-sm text-[color:var(--color-text-muted)] line-clamp-2">{subtitle}</p>
        <p className="text-xs text-[color:var(--color-text-muted)] mt-2 line-clamp-2">{description}</p>
      </div>
    </article>
  )
}

ProjectCard.displayName = 'ProjectCard'

export default Design