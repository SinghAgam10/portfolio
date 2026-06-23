# Deploy Guide

## GitHub Pages (recommended for this repo)

**Live example:** `https://YOUR_USERNAME.github.io/portfolio/` (after you deploy your fork)

### One-time GitHub settings

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from branch**
3. Branch: `gh-pages` / `/ (root)`

### Automatic deploy (CI)

Push to `main` triggers `.github/workflows/deploy.yml`:

- `npm ci` → `npm run build` with `GITHUB_PAGES=true` → publishes `out/` to `gh-pages`

### Manual deploy

```bash
GITHUB_PAGES=true npm run build
# Ensure public/.nojekyll exists in out/
# Push out/ contents to gh-pages branch
```

### Critical: `.nojekyll`

Without `public/.nojekyll`, GitHub Pages **ignores the `_next` folder** and the site loads with no CSS/JS.

### basePath

`next.config.mjs` sets `basePath: /portfolio` when `GITHUB_PAGES=true` (default repo name). Change `PORTFOLIO_REPO_NAME` if your repo name differs.

---

## Vercel

1. Import repo at [vercel.com/new](https://vercel.com/new)
2. Framework: **Next.js**
3. **Do not** set `GITHUB_PAGES` env var on Vercel (site runs at root `/`)
4. Deploy

`vercel.json` in repo root is optional.

---

## Local dev

```bash
npm install
npm run dev
# http://localhost:3000 — no basePath
```

---

## Checklist before sharing your fork

- [ ] `app/layout.tsx` title/description updated
- [ ] Contact email/LinkedIn correct
- [ ] Spline robot URL works (or replace scene)
- [ ] `npm run build` passes
- [ ] GitHub Pages: hard refresh after deploy
- [ ] Mobile: nav icons + hero name visible
