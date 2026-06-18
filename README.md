# Sambhav Vanigota — Portfolio

A premium, responsive portfolio built from Sambhav's resume with Next.js, TypeScript, Tailwind CSS, Framer Motion, and reusable shadcn-style UI primitives.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The project is configured as a static export. Deploy the generated `out/` directory to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host. On Vercel, importing the repository and keeping the defaults also works.

## Project structure

```text
app/
  globals.css          Global theme, grid, grain, responsive styles
  layout.tsx           Metadata and root layout
  page.tsx             Portfolio sections and resume content
components/
  ui/button.tsx        Reusable shadcn-style button primitive
  particle-wave-background.tsx  Animated responsive 3D dot surface
  custom-cursor-particles.tsx   Magnetic cursor and repelling dots
  hanging-lamp.tsx              Dim/active lamp, light cone, floor glow
  section-wrapper.tsx           Intersection-aware section lighting
  tilt-card.tsx                 Reusable spring-based 3D card tilt
  github-projects.tsx  Dynamic GitHub search, filters, and states
  hero.tsx             Animated hero
  navbar.tsx           Sticky responsive navigation
  project-card.tsx     3D tilt project card
  section-shell.tsx    Scroll reveal and active hanging bulbs
  theme-toggle.tsx     Theme control
  footer.tsx           Footer
data/portfolio.ts      Skills, projects, and navigation data
lib/utils.ts           Class-name utility
public/resume.pdf      Resume view/download asset
```

## Dynamic data

GitHub repositories are loaded client-side from the public GitHub API and sorted by most recently updated. The UI includes loading skeletons, language filters, search, empty states, and a resilient error fallback.

## Effect integration

The global canvas layers are mounted once near the top of `app/page.tsx`:

```tsx
<main className="relative overflow-hidden">
  <ParticleWaveBackground />
  <CustomCursorParticles />
  <Navbar />
  <Hero />
</main>
```

Every illuminated section uses the reusable wrapper. It activates its lamp when the section occupies the center band of the viewport:

```tsx
<SectionWrapper id="projects" eyebrow="03 / Selected Work" title="Systems with a pulse." mood="lime">
  {/* section content */}
</SectionWrapper>
```

Use `<TiltCard>` around any new card that should receive pointer-driven spring perspective. All canvas effects honor reduced-motion preferences, and particle density is reduced on touch/mobile devices.
