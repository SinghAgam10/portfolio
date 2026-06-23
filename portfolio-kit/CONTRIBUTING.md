# Contributing to Portfolio Kit

Thank you for helping others build portfolios faster.

## Ways to contribute

1. **New components** — Add to `components/ui/`, document in `portfolio-kit/COMPONENTS.md`
2. **Better prompts** — Improve `portfolio-kit/prompts/one-shot.md`
3. **Theme presets** — Add `portfolio-kit/themes/purple.md`, etc.
4. **Bug fixes** — Mobile, deploy, Spline loading
5. **Translations** — Prompt templates in other languages

## Pull request checklist

- [ ] `npm run build` passes
- [ ] `COMPONENTS.md` updated if UI added/changed
- [ ] `agent.md` / `.cursor-skill/SKILL.md` updated if workflow changed
- [ ] Mobile layout tested (375px width)
- [ ] No secrets in commits

## Project structure

```
portfolio-kit/
├── README.md           # Start here
├── agent.md            # Agent playbook
├── skills.md           # Skill install guide
├── COMPONENTS.md       # UI catalog
├── THEME.md            # Rebranding
├── DEPLOY.md           # GitHub Pages / Vercel
├── .cursor-skill/      # Cursor Agent Skill
├── prompts/            # Copy-paste prompts
└── templates/          # Config templates
```

## Code style

Match existing patterns: TypeScript, Tailwind, `"use client"` only where needed, minimal scope per PR.

## Questions

Open a GitHub issue with label `portfolio-kit`.
