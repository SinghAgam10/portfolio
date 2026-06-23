---
name: portfolio-autopilot
description: >-
  Run the full Portfolio Autopilot pipeline when the user says "start", "run autopilot",
  or "build my portfolio". Fork-based flow: read .env + resume/, fetch GitHub, merge data,
  generate lib/site-config.ts, build, and deploy to GitHub Pages.
---

# Portfolio Autopilot

## Trigger words

`start`, `run autopilot`, `build my portfolio`, `deploy my portfolio`

## On trigger

1. Read **`START.md`** (user-facing overview)
2. Execute **`agents/WORKFLOW.md`** step by step — this is mandatory
3. Run shell commands yourself; do not only tell the user to run them

## Key files

| File | Role |
|------|------|
| `.env` | `GITHUB_USERNAME`, `GITHUB_TOKEN`, `PORTFOLIO_REPO_NAME` |
| `resume/*` | User's resume (gitignored) |
| `data/portfolio-data.json` | Merged output you write |
| `data/portfolio-data.example.json` | JSON schema reference |
| `lib/site-config.ts` | Generated site content |
| `scripts/fetch-github.mjs` | GitHub API → `data/github-profile.json` |
| `scripts/write-site-config.mjs` | JSON → TypeScript config |
| `scripts/deploy-github.mjs` | Create repo + push + gh-pages |

## Data merge rules

- Resume = experience, bio, contact, education highlights
- GitHub = projects, languages, profile name fallback
- Default theme = cyan (`portfolio-data.example.json`)
- Keep Spline robot URL unless user provides alternative

## After success

Give live URL: `https://{username}.github.io/{repo}/`

Point to `portfolio-kit/COMPONENTS.md` for optional customization.
