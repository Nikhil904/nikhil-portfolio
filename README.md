# Nikhil Jain — Frontend Developer Portfolio

A premium dark portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
app/
  icon.svg                 # NJ browser favicon
  globals.css              # Global styles, responsive layout and motion styling
  layout.tsx               # Metadata and root layout
  page.tsx                 # Home route
components/
  portfolio.tsx             # Page composition only
  sections/                 # Header, hero, about, skills, projects, experience, contact, footer, background
  ui/                       # Shared reveal and section-heading primitives
data/
  portfolio.ts              # Editable profile, links, skills, projects and work history
public/
  resume/                   # Put Nikhil-Jain-Resume.pdf here
```

## Before publishing

1. Add your PDF at `public/resume/Nikhil-Jain-Resume.pdf` (the hero download button points to this path).
2. Update `email`, `linkedin` and `github` in `data/portfolio.ts`.
3. Replace the experience `period` placeholders with verified month/year dates from your resume.
4. Verify company names, job titles, project descriptions and technology stacks.

The contact links stay hidden until real values are added, so placeholder URLs are never exposed to recruiters. Employment dates are deliberately not guessed.
