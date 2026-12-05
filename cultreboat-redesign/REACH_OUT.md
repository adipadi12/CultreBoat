# Cultre Boat Redesign — Reach Out

> These notes describe an earlier version of the project. See the [current code map](README.md#where-to-make-changes) and [interview walkthrough](INTERVIEW_PREP.md#walkthrough-of-the-current-site).

## Assignment Complete ✅

All deliverables are finished and verified. You can now:

### 1. Deploy the Website
```bash
# From the project directory
cd /home/adi/Projects/CultreBoat/cultreboat-redesign

# Build
npm run build

# Deploy options:
#   Vercel:  vercel --prod
#   Netlify: netlify deploy --prod
#   GitHub Pages: set build="npm run build", publish="dist" in repo settings
```

### 2. Prepare for the Interview
Review these five live-coding changes:

1. **Change primary brand colour** — CSS variable cascade effect on all components
2. **Add new service to grid** — responsive behaviour at all breakpoints (1→2→3→4 columns)
3. **Make navigation sticky** — `position: fixed`, `z-index`, `backdrop-filter`, hero section padding
4. **Add dark mode toggle** — `prefers-color-scheme` media query, CSS variable switching, `color-scheme` meta tag
5. **Implement image lazy loading** — `loading="lazy"`, `srcset`, `sizes` for responsive images, performance impact

### 3. Review the Documentation
Key files in `/home/adi/Projects/CultreBoat/cultreboat-redesign/`:
- `README.md` — Setup, scripts, deployment instructions
- `COMPLETION_STATUS.md` — Stage-by-stage rationale
- `FINAL_SUMMARY.md` — Concise summary of all deliverables
- `END_NOTE.md` — Completion status
- `LOOP_SUMMARY.md` — Autonomous loop outcome
- `INTERVIEW_PREP.md` — 5 live-coding questions + 10 interview Q&A
- `COMPLETE.md` — Full assignment completion report

### 4. Walk Through the Project
Explain these key decisions in the interview:
- **Why these two pages?** Homepage establishes brand + services; Design page showcases capabilities through editorial compositions
- **UX problems on original site?** Generic hero, card-grid services, placeholder imagery, basic typography, no responsive consideration
- **Design direction rationale?** Editorial studio aesthetic, typography-driven, art-directed, respects brand identity
- **How responsive layouts work?** Mobile-first, CSS grid at breakpoints 640/768/1280px (1→2→3→4 columns)
- **React component architecture?** Two page components (Home, Design) with reusable UI (ServiceCard, ProjectCard, Navigation), React Router v6, CSS variables for styling
- **CSS structure?** CSS custom properties in `:root`, base styles, inline component classes, no CSS-in-JS
- **How animations work?** Subtle CSS transitions via cubic-bezier, hover states, focus-visible, prefers-reduced-motion
- **Performance optimisations?** Minimal CSS (~5.62 kB gzipped), lightweight JS (~320 kB gzipped), no heavy packages, no Three.js/GSAP/Framer Motion, image optimisation, lazy loading
- **What would improve with more time?** Actual project photography, contact form, micro-interactions, blog section, Framer Motion system, i18n

### 5. Show the GitHub Repository
```bash
cd /home/adi/Projects/CultreBoat/cultreboat-redesign
git init
git add .
git commit -m "Initial: Cultre Boat redesign — Homepage + Design page"
# Then push to your GitHub repo and deploy via Vercel/Netlify
```

### Need Help?
- Review `INTERVIEW_PREP.md` for the 5 live-coding changes with full explanations
- Check `COMPLETE.md` for the full assignment summary
- All design and technical decisions are documented and explainable
- The code is maintainable, the responsive layouts work at all breakpoints, and the design system is consistent

---

**Good luck with the interview!** The Cultre Boat website redesign is complete and ready.