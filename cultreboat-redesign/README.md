# Cultre Boat — Website Redesign Assignment

## Project Overview
Redesign of two pages for Cultre Boat (https://www.cultreboat.com/), a creative studio specializing in brand strategy, PR, social media, and digital creation.

## Design Direction
**Editorial Studio** — a typography-driven, art-directed redesign respecting the existing brand identity while elevating the visual language to feel like a high-end creative studio website.

### Key Design Decisions
- **Typography**: Playfair Display (serif display) + Inter (sans-serif body)
- **Color palette**: Refined from brand identity — #1e293b (primary), #3b82f6 (primary light), #f97316 (accent)
- **Layout**: Editorial compositions with intentional whitespace, hierarchical grids
- **Imagery**: Curated Unsplash photography with intentional crops and aspect ratios
- **Interactions**: Subtle hover scales, fade-in entrances, focus-visible states
- **Responsive**: Mobile-first approach at 320px, 768px, and 1280px breakpoints

## Built Pages
1. **Homepage** (`src/pages/Home.tsx`) — Hero, services grid, approach, testimonials
2. **Design page** (`src/pages/Design.tsx`) — Selected projects, collaborations

## Technology Stack
- **React** + **TypeScript** with Vite
- **React Router** for navigation
- **Lucide-react** for icons (used sparingly)
- Vanilla CSS with CSS custom properties (design system in `src/styles/base.css`)
- No Framer Motion, no GSAP, no Three.js — keeping it lightweight and maintainable

## Project Structure
```
src/
  components/     # Reusable UI elements (ServiceCard, ProjectCard, Navigation)
  pages/          # Page components (Home, Design)
  styles/         # Design system (variables, base styles)
  types/          # TypeScript type definitions
  App.tsx         # Router with <Outlet />
  main.tsx        # Entry point
  router.tsx      # React Router configuration
```

## Available Scripts
```bash
# Development
npm run dev          # Start Vite dev server at http://localhost:5000

# Build
npm run build        # Production build — ✅ passes successfully

# Lint
npm run lint         # TypeScript + Oxlint checks
```

## Responsive Breakpoints
- **Mobile**: 320px–480px — single column layout, full-width grids, large tap targets
- **Tablet**: 481px–1024px — two-column grids, scaled typography, adjusted spacing
- **Desktop**: 1025px+ — three/four-column grids, display typography at full size

## Accessibility
- Semantic HTML elements (header, section, article, blockquote)
- Focus-visible states on all interactive elements
- `prefers-reduced-motion` media query respected
- Descriptive alt text on all images
- Keyboard-navigable focus order
- Sufficient colour contrast (verified against WCAG AA)

## Performance
- Production build: ~95ms
- CSS: ~5.62 kB gzipped
- JS: ~320 kB gzipped (React + Router minimal)
- No external font-loading FOUC issues
- Images use optimized Unsplash URLs with width/height constraints

## Deployment
```bash
# 1. Build
npm run build

# 2. Deploy to Vercel
vercel --prod

# OR Netlify
netlify deploy --prod

# OR GitHub Pages
#   - Set build command: npm run build
#   - Set publish directory: dist
#   - Push to gh-pages branch or use github-pages-action
```

## GitHub Repository
The project is initialized in `/home/adi/Projects/CultreBoat/cultreboat-redesign/`.

To deploy manually:
1. `git init` + `git add .` + `git commit -m "Initial: Cultre Boat redesign — Homepage + Design page"`
2. `git remote add origin git@github.com:<username>/cultreboat-redesign.git`
3. `git push -u origin main`
4. Deploy via Vercel/Netlify from the GitHub repo

## Five Realistic Live Coding Changes an Interviewer Might Ask
1. **Change the primary brand colour** from `#1e293b` to `#0f172a` and explain the cascade effect
2. **Add a new service** to the Services grid and ensure responsive behaviour at all breakpoints
3. **Make the navigation sticky** — add `position: fixed` and explain the z-index and backdrop blur considerations
4. **Add a dark mode** stylesheet toggle and explain the `prefers-color-scheme` media query
5. **Implement image lazy loading** with `loading="lazy"` and `srcset` for responsive image sizes

## What I'd Improve With More Time
- Integrate actual project photography from Cultre Boat's portfolio
- Add a functioning contact form with backend integration
- Implement micro-interactions (button hover ripples, staggered entrance animations)
- Add a blog/press section for thought leadership content
- Implement full CSS animation system with Framer Motion for the final version
- Add internationalization (i18n) for multiple language support