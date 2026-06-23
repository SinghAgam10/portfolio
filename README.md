# Portfolio Autopilot

Fork → add `.env` + resume → type **`start`** in Cursor → live portfolio on GitHub Pages.

Animated portfolio template built with **Next.js 15**, **React 19**, **Tailwind v4**, **Framer Motion**, **Spline**, and more.

## Quick start

```bash
git clone https://github.com/USER/portfolio-autopilot.git my-portfolio
cd my-portfolio
cp .env.example .env   # add GitHub username + token
# drop resume.pdf in resume/
npm install
```

Open in **Cursor** and type **`start`**. See **[`START.md`](./START.md)** for the full flow.

## What Autopilot does

1. Fetches your GitHub profile and repos
2. Reads your resume from `resume/`
3. Writes `data/portfolio-data.json` and generates `lib/site-config.ts`
4. Builds and deploys to `https://YOUR_USERNAME.github.io/PORTFOLIO_REPO_NAME/`

Agent workflow: [`agents/WORKFLOW.md`](./agents/WORKFLOW.md) · Skill: [`.cursor/skills/portfolio-autopilot/SKILL.md`](./.cursor/skills/portfolio-autopilot/SKILL.md)

## Manual customization (Portfolio Kit)

| Resource | What it does |
|----------|----------------|
| [`portfolio-kit/README.md`](./portfolio-kit/README.md) | Kit overview |
| [`prompts/one-shot.md`](./portfolio-kit/prompts/one-shot.md) | Copy-paste prompt for AI agents |
| [`agent.md`](./portfolio-kit/agent.md) | Agent instructions |
| [`COMPONENTS.md`](./portfolio-kit/COMPONENTS.md) | Carousel, robot, skills stack, theme |
| [`THEME.md`](./portfolio-kit/THEME.md) | Rebrand from cyan to your colors |
| [`DEPLOY.md`](./portfolio-kit/DEPLOY.md) | GitHub Pages & Vercel |

```bash
npm run dev   # http://localhost:3000
```

Reset template placeholders:

```bash
node scripts/reset-to-template.mjs
```

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion · GSAP · Spline · Embla Carousel · tsparticles

## Contributing

See [`portfolio-kit/CONTRIBUTING.md`](./portfolio-kit/CONTRIBUTING.md).

## License

MIT
