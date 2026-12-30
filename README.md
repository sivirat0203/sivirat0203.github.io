# K. Siva Ganesh — Personal Engineering Portfolio

Personal portfolio website for **K. Siva Ganesh**, First-Year Chemical Engineering student at **KPR Institute of Engineering and Technology, Coimbatore**.

Live site: [https://sivirat0203.github.io/](https://sivirat0203.github.io/)

## Highlights

- **Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons, `pdf-lib`
- **Palette:** Strict dark red, crimson, rich black, charcoal, deep navy, electric blue, white, and soft grey visual system
- **Sections:** Hero, About Me, Education Timeline, Skills, Projects & Innovation, Live GitHub Repositories (`@sivirat0203`), Certifications & Workshops, Achievements, Resume PDF Preview & Download, and Contact
- **Automated Deployment:** Built and deployed automatically to GitHub Pages via GitHub Actions on every push to `main`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & PDF Resume Generation

```bash
npm run build
```

This regenerates `public/assets/resume/K_Siva_Ganesh_Resume.pdf`, runs TypeScript type-checking (`tsc -b`), builds the Vite bundle into `dist/`, and prepares `.nojekyll` and `404.html` for GitHub Pages.
