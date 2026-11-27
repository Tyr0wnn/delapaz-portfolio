# Tyrone Valdez Dela Paz | Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, and React Router.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project structure

```
src/
  components/   Reusable UI (Header, Footer, ProjectCard, ContactForm, SectionHeading)
  pages/        One file per route (Home, About, Projects, Contact, NotFound)
  data/         All profile, skill, and project content in one place
  hooks/        Shared hooks (usePageTitle)
public/
  images/projects/   Project screenshots
  favicon.svg
```

To update content, edit `src/data/portfolio.js` only.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, click **Add New > Project** and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. `vercel.json` handles SPA routing, so `/about` and `/projects` work on refresh.

## Git workflow (feature branch merged into main)

```bash
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main

git checkout -b feature/final-portfolio
# ... make changes ...
git add .
git commit -m "Finish portfolio pages and projects"
git push -u origin feature/final-portfolio
# Open a Pull Request on GitHub, then merge into main
```
