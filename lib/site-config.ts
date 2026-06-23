import type { SiteConfig } from "./portfolio-types"

/** Template placeholder — replaced when users run Portfolio Autopilot (type "start" in Cursor) */
export const siteConfig = {
  "name": "Jane Doe",
  "shortName": "JD",
  "title": "Software Engineer",
  "bio": [
    "Full-stack engineer with a passion for building polished, performant web applications. I enjoy turning complex problems into simple, maintainable solutions.",
    "Currently focused on modern React ecosystems, developer tooling, and AI-assisted workflows that help teams ship faster."
  ],
  "theme": {
    "accent": "cyan",
    "gradientFrom": "#0891b2",
    "gradientVia": "#e2e8f0",
    "gradientTo": "#22d3ee",
    "particleColor": "#22d3ee"
  },
  "contact": {
    "email": "jane.doe@example.com",
    "linkedin": "https://linkedin.com/in/janedoe",
    "github": "https://github.com/janedoe"
  },
  "spline": {
    "robotScene": "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
  },
  "deploy": {
    "githubPagesRepoName": "portfolio"
  },
  "footer": {
    "text": "© 2025 Jane Doe. Built with Portfolio Autopilot"
  },
  "experience": [
    {
      "title": "Software Engineer",
      "company": "Acme Corp",
      "period": "Jan 2024 – Present",
      "location": "Remote",
      "achievements": [
        "Led migration of a legacy dashboard to Next.js, improving Lighthouse performance scores by 40%.",
        "Built internal design-system components adopted across three product teams."
      ],
      "technologies": [
        "TypeScript",
        "React",
        "Next.js",
        "PostgreSQL"
      ],
      "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=80"
    },
    {
      "title": "Engineering Intern",
      "company": "Example Inc.",
      "period": "Jun 2023 – Dec 2023",
      "location": "San Francisco, CA",
      "achievements": [
        "Shipped a customer-facing analytics feature used by 5,000+ monthly active users.",
        "Automated CI test pipelines, cutting release validation time from hours to minutes."
      ],
      "technologies": [
        "Python",
        "Docker",
        "AWS",
        "GitHub Actions"
      ],
      "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80"
    }
  ],
  "skills": [
    {
      "id": "languages",
      "title": "Programming Languages",
      "description": "Core languages for web and backend development",
      "tag": "Languages",
      "effect": "macbook",
      "imageSrc": "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=900&auto=format&fit=crop&q=80",
      "skills": [
        "TypeScript",
        "Python",
        "Go"
      ]
    },
    {
      "id": "tools",
      "title": "Tools & Platforms",
      "description": "Cloud, DevOps, and data infrastructure",
      "tag": "DevOps & Data",
      "effect": "loader",
      "imageSrc": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=80",
      "skills": [
        "Git",
        "Docker",
        "AWS",
        "PostgreSQL"
      ]
    },
    {
      "id": "frameworks",
      "title": "Frameworks & Libraries",
      "description": "Modern web frameworks and UI libraries",
      "tag": "Frameworks",
      "effect": "marquee",
      "imageSrc": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900&auto=format&fit=crop&q=80",
      "skills": [
        "React",
        "Next.js",
        "Node.js"
      ]
    },
    {
      "id": "ai",
      "title": "AI & Data Science",
      "description": "ML tooling and intelligent product features",
      "tag": "AI / ML",
      "effect": "artificial",
      "imageSrc": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80",
      "skills": [
        "OpenAI API",
        "RAG",
        "Pandas"
      ]
    }
  ],
  "skillHighlights": [
    {
      "value": "3+",
      "label": "Years Experience",
      "variant": "light"
    },
    {
      "value": "BS",
      "label": "Computer Science",
      "variant": "dark"
    },
    {
      "value": "Open",
      "label": "Source Contributor",
      "variant": "dark"
    },
    {
      "value": "Remote",
      "label": "Friendly",
      "variant": "light"
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "TaskFlow — Team Productivity App",
      "hoverText": "TaskFlow",
      "shortDescription": "Real-time kanban board with offline sync and collaborative editing.",
      "fullDescription": "Built a full-stack task management app with Next.js, Supabase, and WebSockets. Supports drag-and-drop boards, role-based access, and optimistic UI updates for a snappy experience.",
      "techStack": [
        "Next.js",
        "TypeScript",
        "Supabase"
      ],
      "githubLink": "https://github.com/janedoe/taskflow"
    },
    {
      "id": 2,
      "title": "WeatherLens — Data Viz Dashboard",
      "hoverText": "Weather",
      "shortDescription": "Interactive climate data explorer with animated charts and map overlays.",
      "fullDescription": "Aggregates public weather APIs into a responsive dashboard with D3 visualizations, geospatial filters, and exportable reports for research teams.",
      "techStack": [
        "React",
        "D3.js",
        "Python"
      ],
      "githubLink": "https://github.com/janedoe/weatherlens"
    }
  ]
} satisfies SiteConfig
