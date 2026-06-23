---
name: portfolio-builder
description: >-
  Build or customize an animated Next.js portfolio from the Portfolio Autopilot template repo.
  Use when replicating this site, swapping resume content, changing theme colors,
  adding/removing sections (carousel, Spline robot, skills stack, 3D gallery),
  fixing mobile layout, or deploying to GitHub Pages/Vercel.
---

# Portfolio Builder

## Read first

1. `portfolio-kit/agent.md` — workflow and constraints
2. `portfolio-kit/COMPONENTS.md` — component catalog
3. `portfolio-kit/THEME.md` — accent color rebranding
4. User config: `portfolio-kit/templates/site-config.example.ts`

## Stack

Next.js 15, React 19, Tailwind v4, shadcn/ui, Framer Motion, Spline (`@splinetool/react-spline`), Embla, GSAP, tsparticles.

## Content locations

| Data | File |
|------|------|
| Nav sections | `app/page.tsx` → `NAV_SECTIONS` |
| Hero | `app/page.tsx` → `HeroSection` |
| Experience | `app/page.tsx` → `EXPERIENCE_DATA` |
| Skills | `components/skills-section.tsx` → `SKILL_STACK_ITEMS` |
| Projects | `components/projects-section.tsx` → `PROJECTS_DATA` |
| Contact | `app/page.tsx` → `ContactSection` |
| SEO | `app/layout.tsx` |

## Theme

Default accent: cyan (`cyan-400`, `cyan-500`, `#22d3ee`). To rebrand, follow `portfolio-kit/THEME.md` — replace Tailwind `cyan-*` classes and gradient hex values consistently.

## Critical deploy rules

- `public/.nojekyll` must exist (GitHub Pages ignores `_next` without it)
- Production Pages build: `GITHUB_PAGES=true npm run build`
- `next.config.mjs` sets `basePath` only when `GITHUB_PAGES=true`

## Mobile rules

- Nav: icon-only row below `sm`; expandable tabs on `sm+`
- Hero: `pt-14` on `#home`; avoid clipping name under fixed nav
- Experience gallery: responsive `radius` (155–320px by viewport)
- Contact robot: one Spline instance; use `splite.tsx` lazy wrapper

## Do not

- Remove lazy Spline loading without reason
- Add phone to contact unless user asks
- Break static export (`output: "export"`)
- Commit `.env` secrets

## One-shot user prompt

Direct users to `portfolio-kit/prompts/one-shot.md`.
