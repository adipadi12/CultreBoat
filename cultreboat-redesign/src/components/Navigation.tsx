import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, Sailboat, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

// Update the wordmark, page links, and mobile menu here. Layout and breakpoints live in index.css.
export default function Navigation() {
  // Store the router entry key so navigating to a different location closes the mobile menu.
  const [menuLocation, setMenuLocation] = useState<string | null>(null)
  const location = useLocation()
  const menuButton = useRef<HTMLButtonElement>(null)
  const open = menuLocation === location.key

  return (
    <header className="site-header" onKeyDown={(event) => {
      // Restore keyboard focus to the menu button when Escape closes the menu.
      if (event.key === 'Escape' && open) {
        setMenuLocation(null)
        menuButton.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label="Cultre Boat home" onClick={() => setMenuLocation(null)}>
          <Sailboat aria-hidden="true" />
          cultre<span>boat</span>
        </Link>
        <nav id="site-navigation" className="site-nav" aria-label="Main navigation" data-open={open}>
          {/* NavLink supplies the current-page state. end restricts Home to the exact route. */}
          <NavLink to="/" end onClick={() => setMenuLocation(null)}>Home</NavLink>
          <NavLink to="/design" onClick={() => setMenuLocation(null)}>Design</NavLink>
          <Link to="/#studio" onClick={() => setMenuLocation(null)}>Studio</Link>
          <a href="#contact" className="mobile-contact" onClick={() => setMenuLocation(null)}>Let’s talk <ArrowUpRight size={16} /></a>
        </nav>
        <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={17} /></a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setMenuLocation(open ? null : location.key)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
