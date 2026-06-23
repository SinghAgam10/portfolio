# One-Shot Portfolio Prompt

Copy everything below the line into Cursor (or any coding agent) **after filling in YOUR INFO**.

---

## PROMPT START

You are building my personal portfolio using the **Portfolio Autopilot template** in this repository.

Read these files first:
- `portfolio-kit/agent.md`
- `portfolio-kit/COMPONENTS.md`
- `portfolio-kit/THEME.md`

### YOUR INFO (fill this in)

```yaml
name: "Your Full Name"
short_name: "YN"                    # mobile nav initials
title: "Your Job Title"             # e.g. Software Engineer
bio_paragraph_1: "..."
bio_paragraph_2: "..."
accent_color: "cyan"                # or purple, emerald, rose, etc.

email: "you@email.com"
linkedin: "https://linkedin.com/in/you"
github: "https://github.com/you"    # optional

github_pages_repo_name: "portfolio"    # for basePath if using GitHub Pages
spline_robot_scene: "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"

experience:
  - company: "Company A"
    title: "Role Title"
    period: "Jan 2024 – Present"
    location: "City, ST"
    achievements:
      - "Bullet one with metrics"
      - "Bullet two"
    technologies: ["React", "Python", "AWS"]
    image: "https://images.unsplash.com/photo-..."  # optional

skills_categories:
  - id: languages
    title: "Programming Languages"
    tag: "Languages"
    description: "..."
    effect: macbook          # macbook | loader | marquee | artificial
    skills: ["Python", "TypeScript"]
  # ... more categories

projects:
  - title: "Project Name"
    hoverText: "SHORT"
    shortDescription: "One line"
    fullDescription: "Full paragraph"
    techStack: ["Next.js", "Python"]
    githubLink: "https://github.com/you/project"
```

### Tasks

1. Replace all placeholder content with **YOUR INFO** above
2. Rebrand theme to `accent_color` per `THEME.md`
3. Keep all sections: Hero, Experience (3D gallery), Skills (card stack), Projects (carousel + curtain modal), Contact (Spline robot)
4. Keep mobile fixes: icon-only nav on phone, hero name not clipped
5. Update `app/layout.tsx` metadata
6. Run `npm run build` and fix any errors
7. Confirm `public/.nojekyll` exists

Do not remove the robot. Do not add a phone number unless I listed one.

When done, summarize what you changed and give me the deploy command from `portfolio-kit/DEPLOY.md`.

## PROMPT END
