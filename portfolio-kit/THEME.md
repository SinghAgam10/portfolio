# Theme Customization

Default theme: **black background + cyan accent** (neon portfolio style).

## Quick rebrand (find & replace)

Search the repo for these and replace consistently:

| Token | Default | Example (purple) |
|-------|---------|------------------|
| Tailwind accent | `cyan-400`, `cyan-500`, `cyan-300` | `violet-400`, `violet-500`, `violet-300` |
| Gradient text | `from-cyan-300 via-white to-cyan-400` | `from-violet-300 via-white to-violet-400` |
| Hex in SVG/JS | `#22d3ee`, `#0891b2`, `rgba(34,211,238,...)` | `#a78bfa`, `#7c3aed`, `rgba(167,139,250,...)` |
| Sparkles | `particleColor="#22d3ee"` | `particleColor="#a78bfa"` |
| Animated text gradient | `#0891b2`, `#22d3ee` in `HeroSection` | your hex values |

## Key files to touch

1. `app/page.tsx` — nav, hero gradients, section headings, experience/contact accents
2. `components/skills-section.tsx` — skill tags, headings
3. `components/projects-section.tsx` — cards, carousel buttons
4. `components/ui/lamp.tsx` — hero glow (`from-cyan-500`, `to-cyan-500`)
5. `components/ui/hover-text-effect.tsx` — `variant="color"` gradient stops
6. `app/globals.css` — optional CSS variables under `:root` / `.dark`

## CSS variables (optional centralization)

For a cleaner kit v2, define in `app/globals.css`:

```css
.dark {
  --accent: #22d3ee;
  --accent-muted: rgba(34, 211, 238, 0.1);
  --accent-border: rgba(34, 211, 238, 0.25);
}
```

Then gradually replace hard-coded classes. Current template uses Tailwind `cyan-*` directly for simplicity.

## Typography

- Font: **Geist Sans** via `geist` package in `app/layout.tsx`
- Headings: `bg-clip-text text-transparent` gradient pattern
- Body: `text-neutral-300` / `text-zinc-400` on black

## Dark mode

Site is **dark-only** (`<html className="dark">`). Light mode not configured by default.

## Prompt snippet for AI

> Rebrand the portfolio from cyan to **[COLOR]**. Replace all `cyan-*` Tailwind classes, `#22d3ee` / `#0891b2` hex values, and `rgba(34,211,238,...)` shadows with **[COLOR]** equivalents. Keep contrast and readability on black background.
