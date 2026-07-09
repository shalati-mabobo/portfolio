# Shalati Mabobo — Portfolio

A cinematic, VR-inspired portfolio built with Next.js 16, TypeScript, Tailwind CSS v4,
React Three Fiber (Three.js), Framer Motion, GSAP and Lenis smooth scroll.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `next build`/`next dev` needs internet access once
to fetch Space Grotesk, Inter and JetBrains Mono from Google Fonts via `next/font/google`
— after that they're self-hosted from `.next` as usual.

## Structure

```
src/
  app/
    layout.tsx        Fonts, metadata, global providers
    page.tsx           Assembles the homepage
    globals.css        Design tokens (color, type, glass/glow utilities)
  components/
    canvas/PortalScene.tsx   The hero's Three.js "portal" — wireframe icosphere + particle field
    Nav.tsx
    Hero.tsx
    FeaturedProject.tsx      Marabastad VR — cinematic full-bleed panel
    Projects.tsx             Finance API / Banking Dashboard / AI Assistant — each a distinct layout
    Capabilities.tsx         Grouped skill clusters
    About.tsx                "System status" panel
    Contact.tsx
    CursorGlow.tsx
  data/content.ts       All copy and project data — edit this file to update content
  lib/SmoothScrollProvider.tsx
```

## Replacing placeholders

Two clearly marked placeholders are ready for real assets:

1. **Portrait** — in `src/components/Hero.tsx`, replace the placeholder `div` inside the
   `corner-frame` block with an `<Image>` (4:5 aspect ratio).
2. **Marabastad VR capture** — in `src/components/FeaturedProject.tsx`, replace the
   placeholder gradient block with a wide render or in-headset capture (16:8 aspect ratio).

Edit `src/data/content.ts` to update names, project copy, tags, and social links.

## Design system

- **Palette**: midnight void background with electric blue, deep cyan, royal purple,
  violet, soft gold and silver accents — defined as CSS variables in `globals.css`.
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (labels/data/eyebrows).
- **Signature element**: the hero's rotating wireframe "portal" — a layered icosphere with
  drifting particles that responds to cursor position, echoed subtly as a soft glow that
  follows the cursor across the rest of the page.
