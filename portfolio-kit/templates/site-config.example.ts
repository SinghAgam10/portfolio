/**
 * Portfolio site configuration template
 * Copy to lib/site-config.ts and import in page.tsx / section components
 * Or paste this block into portfolio-kit/prompts/one-shot.md for AI agents
 */

export const siteConfig = {
  name: "Jane Doe",
  shortName: "JD",
  title: "Software Engineer",
  bio: [
    "Full-stack engineer with a passion for building polished, performant web applications.",
    "Currently focused on modern React ecosystems and developer tooling.",
  ],
  theme: {
    accent: "cyan", // Tailwind color name: cyan | violet | emerald | rose
    gradientFrom: "#0891b2",
    gradientVia: "#e2e8f0",
    gradientTo: "#22d3ee",
    particleColor: "#22d3ee",
  },
  contact: {
    email: "jane.doe@example.com",
    linkedin: "https://linkedin.com/in/janedoe",
    github: "https://github.com/janedoe",
  },
  spline: {
    robotScene: "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode",
  },
  nav: [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],
  deploy: {
    githubPagesRepoName: "portfolio",
  },
  footer: {
    text: "© 2025 Jane Doe. Built with Portfolio Autopilot",
  },
} as const

export type SiteConfig = typeof siteConfig
