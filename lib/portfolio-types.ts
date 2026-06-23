export type SkillEffect = "macbook" | "loader" | "marquee" | "artificial"

export type ExperienceItem = {
  title: string
  company: string
  period: string
  location: string
  achievements: string[]
  technologies: string[]
  image: string
}

export type ProjectItem = {
  id: number
  title: string
  hoverText: string
  shortDescription: string
  fullDescription: string
  techStack: string[]
  githubLink: string
}

export type SkillStackItem = {
  id: string
  title: string
  description: string
  tag: string
  effect: SkillEffect
  imageSrc: string
  skills: string[]
}

export type SkillHighlight = {
  value: string
  label: string
  variant?: "light" | "dark"
}

export type SiteConfig = {
  name: string
  shortName: string
  title: string
  bio: string[]
  theme: {
    accent: string
    gradientFrom: string
    gradientVia: string
    gradientTo: string
    particleColor: string
  }
  contact: {
    email: string
    linkedin: string
    github: string
  }
  spline: {
    robotScene: string
  }
  deploy: {
    githubPagesRepoName: string
  }
  footer: {
    text: string
  }
  experience: ExperienceItem[]
  skills: SkillStackItem[]
  skillHighlights: SkillHighlight[]
  projects: ProjectItem[]
}
