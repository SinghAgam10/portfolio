# Component Catalog

Copy any component from `components/ui/` into another Next.js + shadcn + Tailwind project. Install listed dependencies first.

## Core layout & theme

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Button | `components/ui/button.tsx` | `@radix-ui/react-slot`, `cva` | CTAs |
| Card | `components/ui/card.tsx` | — | Project cards |
| Expandable tabs | `components/ui/expandable-tabs.tsx` | `framer-motion`, `usehooks-ts` | Desktop nav |
| Theme provider | `components/theme-provider.tsx` | `next-themes` | Optional dark mode |

## Hero section

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Container scroll | `components/ui/container-scroll-animation.tsx` | `framer-motion` | 3D scroll hero frame |
| Lamp | `components/ui/lamp.tsx` | `framer-motion` | Cyan glow behind hero |
| Animated text | `components/ui/animated-shiny-text.tsx` | `framer-motion` | Shimmer name |
| Sparkles | `components/ui/sparkles.tsx` | `@tsparticles/*` | Particle divider |

**Also copy:** `app/globals.css` tsparticles if using Sparkles.

## Experience section

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Circular gallery | `components/ui/circular-gallery.tsx` | — | 3D rotating job cards |
| Expanded card | inline in `app/page.tsx` | `framer-motion` | Click-to-expand detail |

**Props:** `items`, `radius` (responsive!), `rotation`, `onItemClick`, `animate`.

## Skills section

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Card stack | `components/ui/card-stack.tsx` | `framer-motion` | Fan carousel |
| MacBook 3D | `components/ui/animated-3d-mac-book-air.tsx` | — | Languages effect |
| Loader 3D | `components/ui/loader-3.tsx` | — | Tools effect |
| 3D marquee | `components/ui/3d-marquee.tsx` | — | Frameworks effect |
| AI orb | `components/ui/artificial-hero.tsx` | `gsap` | AI/ML effect |

**Also copy:** `app/loader-3.css`, MacBook keyframes in `app/globals.css`.

## Projects section

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Carousel | `components/ui/carousel.tsx` | `embla-carousel-react` | Vertical project list |
| Text hover effect | `components/ui/hover-text-effect.tsx` | `framer-motion` | SVG hover titles |
| Card curtain reveal | `components/ui/card-curtain-reveal.tsx` | `framer-motion` | Project detail modal |
| Projects section | `components/projects-section.tsx` | all above | Full section |

## Contact section

| Component | File | Dependencies | Use |
|-----------|------|--------------|-----|
| Spline scene | `components/ui/splite.tsx` | `@splinetool/react-spline` | Lazy 3D robot |
| Glass panels | `components/ui/3d-hero-section-boxes.tsx` | Spline (optional) | Panel wrappers |

**Default robot URL:** `https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode`

## Optional / unused in default site

| Component | File | Notes |
|-----------|------|-------|
| Aurora background | `components/ui/aurora-background.tsx` | Alt hero bg |
| Spotlight | `components/ui/spotlight.tsx` | Accent lighting |
| 3D hero boxes | `components/ui/3d-hero-section-boxes.tsx` | Keyboard bg (optional) |

## Section assembly (`app/page.tsx`)

```
Navigation → HeroSection → FullExperienceSection → SkillsSection → ProjectsSection → ContactSection
```

## Adding a new component to the kit

1. Place file in `components/ui/your-component.tsx`
2. Add row to this table
3. Export from a section file or document import path
4. Update `portfolio-kit/prompts/one-shot.md` if default site uses it

## npm packages (minimum for full site)

```bash
npm install framer-motion embla-carousel-react @splinetool/react-spline gsap \
  @tsparticles/react @tsparticles/slim @tsparticles/engine usehooks-ts lucide-react
```

Use `npm install` versions from root `package.json` for compatibility.
