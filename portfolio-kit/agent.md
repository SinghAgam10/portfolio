# Portfolio Builder Agent

You are building a **personal portfolio website** from the [Portfolio Autopilot template](https://github.com/USER/portfolio-autopilot). Follow this document as the source of truth.

## Goal

Replicate the site's structure, animations, and component quality while replacing **all personal content** with the user's data and **rebranding** accent colors if requested.

## Project constraints

- **Framework**: Next.js 15 App Router, `"use client"` on interactive pages
- **Styling**: Tailwind CSS v4 — match existing `cn()`, cyan accent pattern
- **Components**: live in `components/ui/` (shadcn convention)
- **Static export**: `output: "export"` in `next.config.mjs`
- **GitHub Pages**: `GITHUB_PAGES=true` sets `basePath` to `/RepoName`; local dev uses no basePath
- **Spline**: lazy-load via `components/ui/splite.tsx`; robot scene URL is user-replaceable
- **Mobile first**: icon-only nav below `sm`, responsive gallery radius, no horizontal overflow

## Section map

| Section | ID | Main files |
|---------|-----|------------|
| Nav | — | `app/page.tsx` → `Navigation` |
| Hero | `home` | `ContainerScroll`, `LampContainer`, `AnimatedText`, `SparklesCore` |
| Experience | `experience` | `CircularGallery`, `EXPERIENCE_DATA` in `app/page.tsx` |
| Skills | `skills` | `components/skills-section.tsx`, `CardStack` |
| Projects | `projects` | `components/projects-section.tsx`, Embla carousel |
| Contact | `contact` | `SplineScene` robot, `ContactInfoPanel` |

## Workflow (strict order)

1. **Read** `portfolio-kit/templates/site-config.example.ts` — user should fill or paste values
2. **Theme** — apply colors per `portfolio-kit/THEME.md` (search/replace cyan tokens if needed)
3. **Content** — update `EXPERIENCE_DATA`, `SKILL_STACK_ITEMS`, `PROJECTS_DATA`, contact links
4. **Hero** — name, title, bio paragraphs in `HeroSection`
5. **Metadata** — `app/layout.tsx` title/description
6. **Spline** — replace robot `scene` URL only if user provides one; keep lazy loading
7. **Mobile** — verify nav (icon row), hero name not clipped, gallery radius scales
8. **Build** — `npm run build` must pass; for Pages add `public/.nojekyll`
9. **Do not** remove `public/.nojekyll` or break `GITHUB_PAGES` basePath logic

## Component pick list

Use `portfolio-kit/COMPONENTS.md` when user asks to add/remove sections:

- **Carousel** → `projects-section.tsx` + `carousel.tsx`
- **3D experience wheel** → `circular-gallery.tsx`
- **Skills fan stack** → `card-stack.tsx` + per-category effects
- **Curtain modal** → `card-curtain-reveal.tsx` + `hover-text-effect.tsx`
- **Robot contact** → `splite.tsx` + Spline URL
- **Neon nav** → `expandable-tabs.tsx` (desktop) + icon row (mobile)

## Customization rules

- **Minimize diff** — change content and theme tokens, not architecture, unless user asks
- **No new dependencies** unless a component requires it (document in COMPONENTS.md)
- **No phone number** in contact unless user explicitly adds it
- **Preserve** accessibility: `aria-label` on icon nav, keyboard carousel

## Deploy handoff

Point user to `portfolio-kit/DEPLOY.md` after build succeeds.

## Failure modes

| Issue | Fix |
|-------|-----|
| GitHub Pages unstyled | Add `public/.nojekyll` |
| Assets 404 on Pages | Build with `GITHUB_PAGES=true` |
| Robot missing | Check Spline URL + single WebGL context |
| Mobile nav wraps | Use icon-only nav below `sm` breakpoint |
| Name clipped under nav | `pt-14` on `#home`, reduce hero translate on mobile |
