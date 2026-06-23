# Portfolio Autopilot — START

Fork this repo → open in **Cursor** → configure → type **`start`**.

## Before you type `start`

### 1. Copy environment file

```bash
cp .env.example .env
```

Edit `.env`:

| Variable | Example |
|----------|---------|
| `GITHUB_USERNAME` | `johndoe` |
| `GITHUB_TOKEN` | [PAT with `repo` + `workflow`](https://github.com/settings/tokens) |
| `PORTFOLIO_REPO_NAME` | `portfolio` (new repo name on your GitHub) |

### 2. Add your resume

Put **one** file in `resume/`:

- `resume.pdf`, `resume.docx`, `resume.md`, or `resume.txt`

### 3. Install dependencies

```bash
npm install
```

### 4. Install GitHub CLI (for deploy)

```bash
gh auth login
```

---

## Type `start` in Cursor

Open the Cursor chat and send:

```
start
```

The agent will follow `agents/WORKFLOW.md` and:

1. Validate `.env` and `resume/`
2. Fetch your GitHub profile + repos (`node scripts/fetch-github.mjs`)
3. Read your resume and merge data → `data/portfolio-data.json`
4. Generate `lib/site-config.ts` (`node scripts/write-site-config.mjs`)
5. Run `npm run build`
6. Create repo + deploy to GitHub Pages (`node scripts/deploy-github.mjs`)

**Live URL:** `https://YOUR_USERNAME.github.io/PORTFOLIO_REPO_NAME/`

---

## Customize later

- **Theme:** edit `data/portfolio-data.json` → run `node scripts/write-site-config.mjs` → rebuild  
- **Manual edits:** edit `lib/site-config.ts` directly  
- **Components:** see `portfolio-kit/COMPONENTS.md`

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| GitHub API 401 | Check `GITHUB_TOKEN` scopes |
| Site unstyled on Pages | Ensure `public/.nojekyll` exists |
| Wrong URL path | `PORTFOLIO_REPO_NAME` must match repo name |
| Robot missing | Keep default Spline URL in config |

---

## New repo for this project

Publish this as **`portfolio-autopilot`** on GitHub so users fork a clean template (not your personal resume). Copy this entire repo, reset `lib/site-config.ts` from `data/portfolio-data.example.json`, and push.
