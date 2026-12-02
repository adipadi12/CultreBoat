import { Link } from 'react-router-dom'

// Navigation component - main navbar for Cultre Boat website
// Contains: logo, navigation links, contact email, and social media icons
// Purpose: Provides site navigation and social links at the top of every page
const Navigation: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <a href="/" className="navbar-logo">
          <span className="logo-icon">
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
              <rect x="3" y="3" width="20" height="20" rx="5" ry="5" />
              <circle cx="8" cy="8" r="2" />
              <path d="M16 3a5 5 0 0 1 5 12v-1a9 9 0 0 1-5-12a5 5 0 0 1-5-12" />
            </svg>
          </span>
          <span className="logo-text">Cultre Boat</span>
        </a>

        <ul className="navbar-nav">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/design">Design</Link>
          </li>
          <li>
            <Link to="mailto:contact@cultreboat.com">
              contact@cultreboat.com
            </Link>
          </li>
        </ul>

        {// ==========================================
// Social Media Icons
// ==========================================
// Purpose: Links to Cultre Boat's social profiles
// Each <a> tag contains an SVG icon with strokeWidth/strokeLinecap/strokeLinejoin
// These were fixed to use camelCase (strokeWidth etc.) to avoid React DOM errors:
// "Invalid DOM property stroke-width. Did you mean strokeWidth?"
// "Invalid DOM property stroke-linecap. Did you mean strokeLinecap?"
// "Invalid DOM property stroke-linejoin. Did you mean strokeLinejoin?"
        }
<ul className="navbar-social">
          <li>
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
              {/* Instagram SVG icon - 20x24 viewBox, strokeWidth=2, rounded caps/joins */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4.37 4.37 0 0 1 18.37 16 4.37 4.37 0 0 1 16 20.37 4.37 4.37 0 0 1 11.63 16 4.37 4.37 0 0 1 8 11.37a4.37 4.37 0 0 1 1.63-3.37 4.37 4.37 0 0 1 4 1.12A4.37 4.37 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
              {/* Facebook SVG icon - 20x24 viewBox, strokeWidth=2, rounded caps/joins */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3h7v4h-3.3-0.5a3.9 3.9 0 0 0-2.4 1.8 3.9 3.9 0 0 0 1.8 2.4h4a5 5 0 0 0 5-5v-3.3a2.2 2.2 0 0 0-2.4-2.3 2.2 2.2 0 0 0-2.2-2.3H18Z" />
                <circle cx="6" cy="6" r="4.5" />
                <path d="M20 6L9 18l-5 1.11" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
              {/* LinkedIn SVG icon - 20x24 viewBox, strokeWidth=2, rounded caps/joins */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="2" />
                <circle cx="15.5" cy="15.5" r="2" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation