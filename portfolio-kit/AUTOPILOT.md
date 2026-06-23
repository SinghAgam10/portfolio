# Portfolio Autopilot

**Fork → `.env` + resume → type `start` in Cursor → live portfolio on GitHub Pages.**

This is the automation layer for the animated portfolio template. Users do not edit components by hand — the Cursor agent runs the full pipeline.

## User flow

```
1. Fork github.com/you/portfolio-autopilot
2. git clone && cd portfolio-autopilot && npm install
3. cp .env.example .env   # GitHub username + token + repo name
4. Put resume.pdf in resume/
5. Open folder in Cursor → chat: "start"
6. → https://username.github.io/portfolio/
```

## Repo layout

```
├── START.md                 ← User reads this
├── agents/WORKFLOW.md       ← Agent executes this (step-by-step)
├── .cursor/skills/          ← Cursor skill (auto on "start")
├── .cursor/rules/           ← Rule triggers on "start"
├── .env.example
├── resume/                  ← User drops resume (gitignored)
├── data/
│   ├── portfolio-data.example.json   ← Schema
│   └── portfolio-data.json           ← Agent writes (gitignored)
├── scripts/
│   ├── fetch-github.mjs
│   ├── write-site-config.mjs
│   └── deploy-github.mjs
├── lib/site-config.ts       ← Generated site content
└── (Next.js portfolio app)
```

## Publishing as a new GitHub repo

1. Copy this entire repository to a new repo named e.g. `portfolio-autopilot`
2. Reset `lib/site-config.ts` from `data/portfolio-data.example.json` (or keep example data)
3. Remove personal resume from `resume/`
4. Update README badges and demo URL
5. Add topics: `portfolio-template`, `cursor`, `github-pages`, `nextjs`

Your personal deployed site can stay in a separate repo; this template is the **starter for everyone else**.

## npm scripts

```bash
npm run autopilot:github   # Fetch GitHub → data/github-profile.json
npm run autopilot:write    # portfolio-data.json → lib/site-config.ts
npm run autopilot:deploy   # Create repo + push + gh-pages
```

## Requirements

- Node 20+
- [GitHub CLI](https://cli.github.com/) (`gh auth login`)
- GitHub PAT with `repo` + `workflow` scopes
- Cursor IDE (for agent-driven `start` flow)

## Related

- `portfolio-kit/` — component docs, theme guide, manual prompts
- `START.md` — end-user instructions
