import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, Sailboat } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import RippleTank from './components/ripple-tank'
import { usePageMotion } from './components/usePageMotion'

// Shared contact address and water colors for both pages. The palette runs from deep water to highlight.
const email = 'sanya@cultreboat.com'
const water: [string, string, string, string] = ['#1528a0', '#233bc2', '#5d74ee', '#b7c7ff']

// The shared layout owns the navigation, persistent water canvas and contact footer.
export default function App() {
  const { pathname, hash } = useLocation()
  const footer = useRef<HTMLElement>(null)

  // Set the document title and handle deep links such as /#studio after the route renders.
  useLayoutEffect(() => {
    document.title = pathname === '/design' ? 'Design | Cultre Boat' : 'Cultre Boat — Creative Studio, New Delhi'
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  usePageMotion(footer, pathname)

  return (
    <div className="site-layout">
      {/* Keep the canvas outside the Outlet so the same simulation survives route changes. */}
      <RippleTank colors={water} className="site-water" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      {/* React Router renders Home or Design here. The skip link targets this element. */}
      <main id="main" tabIndex={-1}><Outlet /></main>
      {/* Update the contact copy and social URLs here. The header links to this section. */}
      <footer id="contact" className="site-footer" ref={footer}>
        <div className="shell">
          <div className="footer-main">
            <div data-reveal>
              <p className="eyebrow" data-reveal-text><span className="signal" /> Get in touch</p>
              <h2 data-reveal-text>Have a story <em>to tell?</em></h2>
            </div>
            <a className="pill pill-pink" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={20} /></a>
          </div>
          <div className="footer-bottom">
            <Link to="/" className="wordmark" aria-label="Cultre Boat home"><Sailboat aria-hidden="true" /> cultre<span>boat</span></Link>
            <span>New Delhi, India</span>
            <a href={`mailto:${email}`}>{email}</a>
            <div className="social-links">
              <a href="https://www.instagram.com/cultreboat/">Instagram <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/company/cultre-boat/">LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
