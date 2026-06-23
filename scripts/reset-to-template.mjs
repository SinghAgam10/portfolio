#!/usr/bin/env node
/**
 * Reset lib/site-config.ts to placeholder template data from portfolio-data.example.json.
 * Use when preparing the repo as a public forkable template.
 */
import { readFileSync, writeFileSync, existsSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, "..")
const examplePath = resolve(root, "data/portfolio-data.example.json")
const outPath = resolve(root, "lib/site-config.ts")

if (!existsSync(examplePath)) {
  console.error("Missing data/portfolio-data.example.json")
  process.exit(1)
}

const data = JSON.parse(readFileSync(examplePath, "utf8"))

const ts = `import type { SiteConfig } from "./portfolio-types"

/** Template placeholder — replaced when users run Portfolio Autopilot (type "start" in Cursor) */
export const siteConfig = ${JSON.stringify(data, null, 2)} satisfies SiteConfig
`

writeFileSync(outPath, ts)
console.log(`Reset lib/site-config.ts from ${examplePath}`)
