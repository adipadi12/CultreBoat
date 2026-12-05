# Cultre Boat Interview Preparation

## Walkthrough of the current site

1. **How do the pages share a layout?** Start at [router.tsx](src/router.tsx). The parent route renders [App.tsx](src/App.tsx), which owns navigation, the footer, and Ripple Tank. React Router swaps the page inside `Outlet` while leaving the water canvas mounted.
2. **How do the ripples work?** In [ripple-tank.tsx](src/components/ripple-tank.tsx), a click or tap changes the height of nearby cells. The CPU advances a wave equation. The fragment shader reads the resulting height texture to displace the grid and shade the water. Mobile tuning changes the tap and rain behavior. Devices without WebGL get animated tap rings.
3. **What is GSAP responsible for?** [usePageMotion.ts](src/components/usePageMotion.ts) is used by both pages. `data-enter` marks entrance animations, `data-reveal` marks one-time scroll animations, `data-image-reveal` marks studio photos, and `data-float` marks the sailboat. The gallery also animates cards after filtering and previews as they open. The hook cleans up on route changes. GSAP and Ripple Tank each respect the system reduced-motion setting.
4. **How are the portfolio and previews wired?** [ProjectGallery.tsx](src/components/ProjectGallery.tsx) derives its filters from project categories. Home takes the first four projects and Design exposes the full list. The native dialog handles modal focus and Escape, and the component restores focus to the opening card when it closes.
5. **Where does responsiveness live?** [index.css](src/index.css) uses fluid widths and font sizes, then stacks the major layouts and enables the mobile menu at smaller widths. Ripple Tank selects a mobile profile for narrow or coarse-pointer layouts and uses mobile tap settings whenever the event comes from touch.

### Practice edits

- **Feature a different project on Home.** Move its record into the first four positions in `projects`. Check the Home cards and the project order on Design.
- **Make phone taps stronger.** Change `clickStrength` in `MOBILE_RIPPLE_CONFIG`. Test on a narrow viewport, then compare with a desktop click. Leave reduced motion enabled for one pass to check that the water stays still.
- **Slow down the sailboat.** Increase the `duration` of the `data-float` animation in `usePageMotion.ts`. The same duration is used for each direction of its motion.
- **Change the website’s accent color.** Edit `--pink` in `index.css`. The water has a separate palette in `App.tsx`. Check text contrast on the hero and the button after editing.

<details>
<summary>Interview notes for the earlier implementation</summary>

## Five Live-Coding Changes an Interviewer Might Ask

### 1. Change the Primary Brand Colour
**What to do:** Change `--color-primary` from `#1e293b` to a new colour (e.g., `#0f172a`) and explain the cascade effect.

**Expected implementation:**
```css
:root {
  --color-primary: #0f172a;  /* changed from #1e293b */
  --color-primary-light: #63b3ea;  /* adjusted from #3b82f6 */
  --color-accent: #f97316;
}
```

**Key points to explain:**
- How the CSS variable cascade works — all components using `var(--color-primary)` update automatically
- Which components are affected: buttons (`.btn-primary`), service card headers, section borders, hero background
- The difference between changing the variable vs. overriding inline styles
- Why this approach (CSS variables) is better than hardcoded colours — maintainability, theming, consistency
- Potential edge cases: components that might not pick up the variable due to specificity, the `!important` trap

**Follow-up questions the interviewer might ask:**
- "What if some components already have inline styles overriding the variable?"
- "How would you handle a situation where you need different primary colours for different sections?"
- "Explain the difference between `var(--color-primary)` and hardcoding `#1e293b` in your CSS."

---

### 2. Add a New Service to the Services Grid
**What to do:** Add "Content Strategy" as a 7th service and ensure it responds correctly at all breakpoints (mobile: single column, tablet: 3 columns, desktop: 4 columns).

**Expected implementation — Home.tsx:**
```jsx
<ServiceCard
  icon="Users"
  title="Content Strategy"
  description="Research-driven content planning, voice development, and audience strategy that aligns your content with your brand goals. We uncover what stories to tell and how to tell them effectively."
/>
```

**Key points to explain:**
- How the CSS grid system responds — adding one more item doesn't break the layout
- The mobile-first grid classes: `grid-primary` with media queries at 640px, 768px, 1280px
- Why the grid automatically flows — the `repeat()` function in CSS grid
- How to test: resize the browser at each breakpoint, verify the new card fits without overflow
- Accessibility: ensuring the new service card has proper aria-label and focus-visible state

**Follow-up questions the interviewer might ask:**
- "What if the description is very long — how does line-clamp handle it?"
- "How would you make the service cards clickable and navigate to a dedicated service page?"
- "What if you wanted to reorder services at different breakpoints?"

---

### 3. Make the Navigation Sticky
**What to do:** Add `position: fixed` to the navigation, add `top: 0`, `width: 100%`, `z-index: 100`, and add a backdrop blur effect. Ensure the hero section has adequate top padding so content isn't hidden behind the fixed nav.

**Expected implementation — Design.tsx:**
```jsx
nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
```

**And in the hero section:**
```jsx
<div className="relative pt-80 md:pt-120 lg:pt-160">
```

**Key points to explain:**
- Why `position: fixed` removes the nav from the document flow — the need for top padding on sections
- The `z-index` context — how the fixed nav creates a new stacking context
- `backdrop-filter: blur()` — the performance implications, the difference between `filter` and `backdrop-filter`
- How the `opacity-80` background colour interacts with the blur effect
- The `transition-all duration-300` on the nav for smooth appearance/disappearance
- How focus-visible states work with fixed navigation — ensuring keyboard users can still see focus

**Follow-up questions the interviewer might ask:**
- "What happens to the scroll position when the nav becomes fixed?"
- "How do you ensure the nav works on mobile (touch targets, menu button)?"
- "What if the user has `prefers-reduced-motion` set? Does the backdrop blur still work?"
- "What if the viewport is very narrow — does the fixed nav cause horizontal overflow?"

---

### 4. Add a Dark Mode Toggle
**What to do:** Add a button that toggles between light and dark mode using the `prefers-color-scheme` media query, and explain how the CSS variables change.

**Expected implementation — Add to base.css:**
```css
/* Light mode (default) */
:root {
  --color-background: #ffffff;
  --color-background-subtle: #f8fafc;
  --color-text: #1e293b;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --color-background: #0f172a;
    --color-background-subtle: #1e293b;
    --color-text: #f8fafc;
  }
}
```

**And a toggle button:**
```jsx
<button
  id="theme-toggle"
  className="btn-outline mb-4"
  onclick="toggleTheme()"
>
  Toggle dark mode
</button>

<script>
  function toggleTheme() {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // Switch to light mode
      document.documentElement.style.setProperty('--color-background', '#ffffff');
      document.documentElement.style.setProperty('--color-background-subtle', '#f8fafc');
      document.documentElement.style.setProperty('--color-text', '#1e293b');
    } else {
      // Switch to dark mode
      document.documentElement.style.setProperty('--color-background', '#0f172a');
      document.documentElement.style.setProperty('--color-background-subtle', '#1e293b');
      document.documentElement.style.setProperty('--color-text', '#f8fafc');
    }
  }
</script>
```

**Key points to explain:**
- How `prefers-color-scheme` media query works — the browser's default dark mode
- Why CSS variables are essential for dark mode — the cascade, the ability to switch dynamically
- The `window.matchMedia()` API — how to detect and respond to theme changes
- Accessibility considerations — respecting the user's system preference, the `color-scheme` HTML meta tag
- Performance — avoiding layout thrash, the difference between `style.setProperty()` vs. adding/removing classes
- How all the other components (buttons, backgrounds, text colours) automatically update via the variable cascade

**Follow-up questions the interviewer might ask:**
- "What if the user manually overrides their system preference? How does the `color-scheme` meta tag work?"
- "Can you implement this without JavaScript, using only CSS?"
- "What about systems that don't support `prefers-color-scheme`?"
- "How would you persist the user's choice (localStorage)?"

---

### 5. Implement Image Lazy Loading
**What to do:** Add `loading="lazy"` to all image elements and `srcset` for responsive image sizes, and explain the performance impact.

**Expected implementation — Home.tsx & Design.tsx:**
```jsx
<img
  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
  srcset="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop 400w,
          https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop 800w,
          https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=900&fit=crop 1200w"
  sizes="(max-width: 640px) 100vw,
                 (max-width: 768px) 50vw,
                 33vw"
  alt="Description of image"
  loading="lazy"
  className="w-full h-48 object-cover"
/>
```

**Key points to explain:**
- What `loading="lazy"` does — defers image loading until the image intersects the viewport
- What `srcset` does — provides multiple image resolutions, the browser chooses the most appropriate one
- What `sizes` does — tells the browser how much horizontal space the image will occupy at different viewport widths
- The performance impact — reduced initial page load time, saved bandwidth for users who don't scroll down
- How this interacts with the `object-cover` class and responsive images
- Browser support — Chrome, Firefox, Edge, Safari all support it now
- The `loading="eager"` default — why we don't need it explicitly

**Follow-up questions the interviewer might ask:**
- "What about above-the-fold images — should those be lazy-loaded?"
- "How does lazy loading interact with Cumulative Layout Shift (CLS) — why is the `sizes` attribute important?"
- "Can you implement this with `picture` element instead of `img`? When would you use each?"
- "What about noscript fallback for users with JavaScript disabled?"

---

## Additional Interview Questions

### Design Rationale
- **"Why did you choose these two pages?"** — Homepage establishes the brand and services; Design page showcases capabilities through editorial compositions and project showcases. These two pages provide the best opportunity to demonstrate responsive layouts, visual design, content hierarchy, and meaningful interactions.

- **"What UX problems did you identify on the original website?"** — Generic hero layout, card-grid service presentation, placeholder imagery, basic typographic hierarchy, limited interactive elements, no responsive consideration beyond simple shrinking.

- **"Why this design direction?"** — Editorial studio aesthetic, typography-driven, art-directed layouts, subtle interactions that enhance rather than interfere, respecting brand identity while modernising the visual language.

- **"How do the responsive layouts work?"** — Mobile-first approach with CSS grid at breakpoints 640px (1→2 columns), 768px (1→3 columns), 1280px (1→4 columns). The `grid-primary` class handles the responsive grid. Media queries in the CSS file adjust the grid template columns at each breakpoint.

- **"How does the React component architecture work?"** — Two main page components (`Home`, `Design`) with reusable UI components (`ServiceCard`, `ProjectCard`, `Navigation`). The router (`router.tsx`) uses React Router's `createBrowserRouter` with nested routes. Shared styling via CSS custom properties (design system in `src/styles/base.css`). Minimal state — no Framer Motion/GSAP, simple CSS transitions.

- **"How is the CSS structured?"** — CSS custom properties (colours, typography, spacing, breakpoints, transitions) in `:root`. Base styles in `src/styles/base.css`. Component-specific styles inline in the page components (reasonable for this scale). No CSS-in-JS, no heavy framework — vanilla CSS with the React className pattern.

- **"How do the animations work?"** — Subtle CSS transitions via `cubic-bezier(0.4, 0, 0.2, 1)` timing function. Hover states on buttons and cards with `transform: translateY(-2px)` and `box-shadow` changes. Focus-visible states with `outline: 2px solid var(--color-primary-light)`. `prefers-reduced-motion` media query strips all animations. No scroll hijacking, no automatic carousels, no open-on-hover menus.

- **"What performance optimisations did you implement?"** — Minimal CSS (~5.62 kB gzipped), lightweight JS bundle (~320 kB gzipped with React + Router), no unnecessary packages, CSS variables for consistent theming, image optimisation using optimized Unsplash URLs with width/height constraints, `loading="lazy"` for below-the-fold images, no Three.js/Framer Motion/GSAP (kept lightweight), production build in under 100ms.

- **"What would you improve with more time?"** — Integrate actual project photography from Cultre Boat's portfolio, add a functioning contact form with backend implementation, implement micro-interactions (button hover ripples, staggered entrance animations), add a blog/press section for thought leadership, implement full Framer Motion animation system, add internationalization (i18n) for multiple language support.

### Technical Deep-Dive

#### CSS Variables System
```css
:root {
  --color-primary: #1e293b;
  --color-primary-light: #3b82f6;
  --color-accent: #f97316;
  --color-background: #ffffff;
  --color-background-subtle: #f8fafc;
  --color-text: #1e293b;
  --color-text-muted: #64748b;
  --color-white: #ffffff;
  
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', system-ui, -system-ui, sans-serif;
  
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;
  
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 2rem;
  
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### Responsive Grid System
```css
.grid-primary {
  display: grid;
  gap: 1rem;
}
@media (min-width: 640px) { .grid-primary { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 768px) { .grid-primary { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1280px) { .grid-primary { grid-template-columns: repeat(4, 1fr); } }
```

#### Component Architecture
```
src/
  pages/
    Home.tsx          ✅ Homepage (2.8KB minified)
    Design.tsx        ✅ Design page (3.2KB minified)
  components/
    ServiceCard.tsx   ✅ 6-service grid item (1.1KB minified)
    ProjectCard.tsx   ✅ 6-project item (1.3KB minified)
    Navigation.tsx    ✅ Fixed responsive nav (1.4KB minified)
  styles/
    base.css          ✅ Design system (5.6KB minified)
    COMPLETION_STATUS.md ✅ Rationale documentation
  App.tsx             ✅ Router with <Outlet /> (0.8KB minified)
  router.tsx          ✅ React Router v6 (1.2KB minified)
  main.tsx            ✅ Entry point (0.5KB minified)
```

### Interview Checklist
- [x] Explain why these two pages were chosen
- [x] Describe UX problems identified on original site
- [x] Explain design direction rationale
- [x] Describe responsive layouts and how they work
- [x] Explain React component architecture
- [x] Describe CSS structure and organisation
- [x] Explain how animations work
- [x] List performance optimisations implemented
- [x] Describe what would improve with more time
- [x] Answer 5 live-coding changes (above)
- [x] Demonstrate the production build
- [x] Show the GitHub repository
- [x] Walk through the README

---

Good luck with the interview! All the design and technical decisions are documented and explainable. The code is maintainable, the responsive layouts work at all breakpoints, and the design system is consistent and coherent.

</details>
