# Portfolio Builder Skill (overview)

This file explains the **Portfolio Builder** skill for humans. The machine-readable version lives in [`.cursor-skill/SKILL.md`](./.cursor-skill/SKILL.md).

## Install in Cursor

```bash
# From repo root
mkdir -p .cursor/skills
cp -r portfolio-kit/.cursor-skill .cursor/skills/portfolio-builder
```

Or copy `portfolio-kit/.cursor-skill/SKILL.md` to `~/.cursor/skills/portfolio-builder/SKILL.md` for all projects.

## When the agent should use it

- "Build my portfolio like this repo"
- "Swap in my resume data"
- "Change theme to purple"
- "Add/remove a section"
- "Deploy to GitHub Pages"

## What the skill teaches the agent

1. Repo layout (`app/page.tsx` sections, `components/ui/*`)
2. Theme token locations (`THEME.md`)
3. Data shapes for experience, skills, projects
4. Spline + mobile pitfalls
5. Deploy requirements (`.nojekyll`, `GITHUB_PAGES`)

## Related files

| File | Role |
|------|------|
| `agent.md` | Full agent playbook |
| `COMPONENTS.md` | Component catalog |
| `prompts/one-shot.md` | Copy-paste user prompt |
| `templates/site-config.example.ts` | Config template |

## Extending the skill

When you add a new UI component:

1. Add it under `components/ui/`
2. Document in `COMPONENTS.md` (path, deps, props, example)
3. Add one line to `.cursor-skill/SKILL.md` component table
4. Update `prompts/one-shot.md` if it's part of the default site
