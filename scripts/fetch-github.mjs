#!/usr/bin/env node
/**
 * Fetch GitHub profile + repos → data/github-profile.json
 * Requires .env: GITHUB_USERNAME, GITHUB_TOKEN (optional for public data)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, "..")

function loadEnv() {
  const envPath = resolve(root, ".env")
  if (!existsSync(envPath)) {
    console.error("Missing .env — copy .env.example to .env and fill in GITHUB_USERNAME")
    process.exit(1)
  }
  const env = {}
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([^#=]+)=(.*)$/)
    if (m) env[m[1].trim()] = m[2].trim()
  }
  return env
}

const env = loadEnv()
const username = env.GITHUB_USERNAME
if (!username) {
  console.error("GITHUB_USERNAME is required in .env")
  process.exit(1)
}

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-autopilot",
  ...(env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
}

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`GitHub API ${path}: ${res.status} ${await res.text()}`)
  return res.json()
}

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=80",
]

function hoverTextFromName(name) {
  const words = name.replace(/[-_]/g, " ").split(/\s+/).filter(Boolean)
  if (words.length === 1) return words[0].slice(0, 12).toUpperCase()
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
}

try {
  const [user, repos] = await Promise.all([
    gh(`/users/${username}`),
    gh(`/users/${username}/repos?sort=updated&per_page=30`),
  ])

  const filtered = repos
    .filter((r) => !r.fork && !r.archived)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.updated_at.localeCompare(a.updated_at))

  const languageCounts = {}
  for (const repo of filtered.slice(0, 15)) {
    try {
      const langs = await gh(`/repos/${username}/${repo.name}/languages`)
      for (const [lang, bytes] of Object.entries(langs)) {
        languageCounts[lang] = (languageCounts[lang] || 0) + bytes
      }
    } catch {
      /* skip private repos without token */
    }
  }

  const topLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([lang]) => lang)

  const projects = filtered.slice(0, 8).map((repo, i) => ({
    id: i + 1,
    title: repo.name.replace(/-/g, " "),
    hoverText: hoverTextFromName(repo.name),
    shortDescription: repo.description || `Open-source project: ${repo.name}`,
    fullDescription:
      repo.description ||
      `${repo.name} — explore the codebase on GitHub. Built with ${(repo.language || "various technologies")}.`,
    techStack: [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 6),
    githubLink: repo.html_url,
  }))

  const output = {
    profile: {
      username: user.login,
      name: user.name || user.login,
      bio: user.bio || "",
      avatar: user.avatar_url,
      blog: user.blog || "",
      location: user.location || "",
      company: user.company || "",
      html_url: user.html_url,
      public_email: user.email || null,
    },
    topLanguages,
    projects,
    defaultImages: DEFAULT_IMAGES,
    fetchedAt: new Date().toISOString(),
  }

  mkdirSync(resolve(root, "data"), { recursive: true })
  const outPath = resolve(root, "data/github-profile.json")
  writeFileSync(outPath, JSON.stringify(output, null, 2))
  console.log(`Wrote ${outPath} (${projects.length} projects, ${topLanguages.length} languages)`)
} catch (err) {
  console.error(err.message)
  process.exit(1)
}
