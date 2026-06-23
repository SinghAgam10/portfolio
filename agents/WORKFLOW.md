# Portfolio Autopilot — Agent Workflow

**Trigger:** User says `start`, `run autopilot`, or `build my portfolio`.

Execute every step in order. Do not skip steps. Report progress after each phase.

---

## Phase 0 — Preflight

1. Confirm `.env` exists (copy from `.env.example` if missing — stop and ask user to fill secrets).
2. Confirm `resume/` contains at least one file: `resume.pdf`, `resume.docx`, `resume.md`, or `resume.txt`.
3. Confirm `npm install` has been run (`node_modules` exists).
4. Read `data/portfolio-data.example.json` for the target JSON schema.

**Stop** if `.env` or resume is missing — tell user exactly what to add.

---

## Phase 1 — Fetch GitHub data

```bash
node scripts/fetch-github.mjs
```

Read `data/github-profile.json`. Note: profile name, bio, email, projects, topLanguages.

---

## Phase 2 — Extract resume

Read the resume file in `resume/` (PDF/DOCX/MD/TXT). Extract:

- Full name → `name`
- Initials (2 chars) → `shortName`
- Current/target title → `title`
- 2 bio paragraphs (professional summary) → `bio[]`
- Email, LinkedIn URL → `contact`
- Work experience → `experience[]` (title, company, period, location, achievements[], technologies[], image from `defaultImages` in github-profile)
- Education → `skillHighlights[]` (4 stat cards: years exp, degree, etc.)
- Skills from resume → bucket into 4 categories matching schema in example

**Rules for experience bullets:**
- 1–4 bullets per role
- Prefer metrics and impact
- Use past tense for ended roles

**Rules for skills categories (always 4 cards):**
| id | effect | content |
|----|--------|---------|
| languages | macbook | programming languages |
| tools | loader | DevOps, cloud, databases |
| frameworks | marquee | frameworks & libraries |
| ai | artificial | ML/AI if any, else advanced tech |

---

## Phase 3 — Merge GitHub + resume

Write `data/portfolio-data.json`:

| Field | Priority |
|-------|----------|
| `name`, `title`, `bio`, `experience` | Resume (primary) |
| `projects` | GitHub repos (from github-profile), max 8 |
| `contact.github` | `https://github.com/{GITHUB_USERNAME}` |
| `contact.email` | Resume, else GitHub public email |
| `contact.linkedin` | Resume URL, else empty string (omit link if missing — use placeholder `#` only if needed) |
| `deploy.githubPagesRepoName` | from `.env` `PORTFOLIO_REPO_NAME` |
| `footer.text` | `© {year} {name}. Built with Portfolio Autopilot` |
| `theme` | Default cyan (see example) unless user set `ACCENT_THEME` in `.env` |
| `spline.robotScene` | Keep default from example |

For each GitHub project without good description, read repo README (first 2 paragraphs) if token allows.

Assign `experience[].image` rotating through `defaultImages` from github-profile.

Ensure `projects[].id` is 1, 2, 3… and `hoverText` is 2–12 char uppercase label.

---

## Phase 4 — Generate site config

```bash
node scripts/write-site-config.mjs
```

Verify `lib/site-config.ts` was written.

---

## Phase 5 — Build

```bash
set GITHUB_PAGES=true&& set PORTFOLIO_REPO_NAME=%PORTFOLIO_REPO_NAME%&& npm run build
```

On Unix:
```bash
GITHUB_PAGES=true PORTFOLIO_REPO_NAME=$(grep PORTFOLIO_REPO_NAME .env | cut -d= -f2) npm run build
```

Fix any TypeScript/build errors before continuing.

Confirm `out/.nojekyll` exists (workflow adds it; also `public/.nojekyll`).

---

## Phase 6 — Deploy

```bash
node scripts/deploy-github.mjs
```

Requires `gh` CLI authenticated.

If deploy script fails, manually:
1. `gh repo create PORTFOLIO_REPO_NAME --public`
2. Push to `main`
3. Build with `GITHUB_PAGES=true`
4. Push `out/` to `gh-pages` branch

---

## Phase 7 — Handoff

Tell the user:
- Live URL: `https://{GITHUB_USERNAME}.github.io/{PORTFOLIO_REPO_NAME}/`
- How to customize: edit `data/portfolio-data.json` + re-run write script
- GitHub Pages settings if site not live in 2 minutes

---

## Do not

- Commit `.env`, resume files, or `data/github-profile.json` with secrets
- Remove Spline robot unless user asks
- Add phone number unless resume includes one
- Change component architecture unless build fails
