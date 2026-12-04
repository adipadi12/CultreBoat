# Cultre Boat — Website Redesign Assignment

This React, TypeScript, and Vite site has two routes, Home (`/`) and Design (`/design`). Both pages share the navigation, footer, and interactive water background.

## Where to make changes

| Change | File | What to edit |
| --- | --- | --- |
| Homepage headline, services, or studio intro | [Home.tsx](src/pages/Home.tsx) | Edit the section markup or the `services` array. |
| Design page introduction | [Design.tsx](src/pages/Design.tsx) | Edit the heading and description. The page uses the shared gallery. |
| Portfolio projects, categories, and crops | [ProjectGallery.tsx](src/components/ProjectGallery.tsx) | Edit `projects`. The first four entries appear on Home. Categories become filter buttons on Design. |
| Wordmark and navigation links | [Navigation.tsx](src/components/Navigation.tsx) | Edit the header links and labels. The footer wordmark lives in `App.tsx`. |
| Contact details, social links, or water colors | [App.tsx](src/App.tsx) | Edit the shared footer and the `water` palette. |
| Typography, spacing, breakpoints, or cursor | [index.css](src/index.css) | Edit the font declarations, `:root` variables, component rules, or media queries. |
| Ripple strength, speed, or rain timing | [ripple-tank.tsx](src/components/ripple-tank.tsx) | Edit `DESKTOP_RIPPLE_CONFIG` or `MOBILE_RIPPLE_CONFIG`. |
| Page and sailboat animation | [usePageMotion.ts](src/components/usePageMotion.ts) | Change the GSAP duration, easing, or ScrollTrigger settings. |

## How the app fits together

[index.html](index.html) supplies the root element, metadata, and favicon. [main.tsx](src/main.tsx) mounts React, loads the live stylesheet, and starts [router.tsx](src/router.tsx). The router renders [App.tsx](src/App.tsx) around either page. The page changes inside its `Outlet`, so the background simulation can continue across navigation.

[App.css](src/App.css), [base.css](src/styles/base.css), and [variables.css](src/styles/variables.css) are retained styles from earlier versions. The live stylesheet is [index.css](src/index.css). The [demo entry point](src/components/demo.tsx) re-exports the current Ripple Tank. The SVGs in [public](public/) and the React and Vite logo SVGs in [assets](src/assets/) are starter assets.

### Images and fonts

- [boat.png](src/assets/boat.png) supplies the Home sailboat. [boat-cursor.png](src/assets/boat-cursor.png) is the resized boat used for the cursor and favicon. Update the cursor hotspot in `index.css` if you change its dimensions.
- [work](src/assets/work/) contains portfolio imagery and three behind-the-scenes photos for Home. `hero.png` is a retained starter image.
- [fonts](src/assets/fonts/) contains the self-hosted Bricolage Grotesque and Instrument Serif files and their OFL license texts. Their CSS declarations live at the top of `index.css`.

### Tooling

- [package.json](package.json) lists npm scripts and dependencies. [package-lock.json](package-lock.json) records the resolved dependency tree and is updated by npm.
- [vite.config.ts](vite.config.ts) controls the React plugin, asset base URL, and build output. [tsconfig.json](tsconfig.json) groups the browser and Node configs used by the build.
- [.oxlintrc.json](.oxlintrc.json) configures lint rules. [.gitignore](.gitignore) excludes local dependencies, build output, and editor files.

Run `npm run dev` to work locally, `npm run build` to type-check and bundle the site, and `npm run lint` to check code quality. Use `npm run preview` to serve the production build locally.

Start with the [interview walkthrough](INTERVIEW_PREP.md) for the current implementation and practice edits.

<details>
<summary>Original assignment notes from an earlier version</summary>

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

</details>
