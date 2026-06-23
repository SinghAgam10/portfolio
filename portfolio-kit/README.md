# Portfolio Kit

Open-source kit to **replicate this resume/portfolio** with your own content, theme, and sections — using Cursor, Claude, or any AI coding agent.

## What you get

| Piece | Purpose |
|-------|---------|
| [`agent.md`](./agent.md) | Master instructions for AI agents building a portfolio from this repo |
| [`skills.md`](./skills.md) | Human-readable skill overview + link to Cursor `SKILL.md` |
| [`.cursor-skill/SKILL.md`](./.cursor-skill/SKILL.md) | Drop-in Cursor Agent Skill (copy to `.cursor/skills/`) |
| [`COMPONENTS.md`](./COMPONENTS.md) | Every UI block, file path, deps, and when to use it |
| [`THEME.md`](./THEME.md) | Cyan/dark theme tokens and how to rebrand |
| [`DEPLOY.md`](./DEPLOY.md) | GitHub Pages + Vercel in one place |
| [`prompts/one-shot.md`](./prompts/one-shot.md) | **Single copy-paste prompt** — paste + your info → full site |
| [`templates/site-config.example.ts`](./templates/site-config.example.ts) | Starter config for name, colors, nav, content |

## Quick start (3 steps)

### 1. Fork or clone this repo

```bash
git clone https://github.com/USER/portfolio-autopilot.git my-portfolio
cd my-portfolio
npm install
npm run dev
```

### 2. Copy the agent skill (optional but recommended)

```bash
mkdir -p .cursor/skills
cp -r portfolio-kit/.cursor-skill .cursor/skills/portfolio-builder
```

In Cursor, the agent will auto-apply the skill when you ask to customize or replicate the portfolio.

### 3. Run the one-shot prompt

Open [`prompts/one-shot.md`](./prompts/one-shot.md), fill in the **YOUR INFO** block at the bottom, paste the whole prompt into Cursor, and send.

The agent should:
- Swap your name, bio, experience, skills, projects, contact
- Apply your accent color (default: cyan)
- Keep all animations/components working
- Leave deploy config intact

## Who is this for?

- Developers who want a **premium animated portfolio** without designing from scratch
- Contributors adding new sections or components to the kit
- Anyone learning **Next.js 15 + Tailwind v4 + shadcn + Framer Motion + Spline**

## Stack (this repo)

- **Next.js 15** (App Router, static export)
- **React 19**, **TypeScript**
- **Tailwind CSS v4**, **shadcn/ui**
- **Framer Motion**, **GSAP**, **Spline**, **Embla Carousel**, **tsparticles**

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md). Add components to `components/ui/`, document them in `COMPONENTS.md`, and update the one-shot prompt if behavior changes.

## License

MIT — use freely, attribution appreciated.
