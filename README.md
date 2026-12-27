# Prince Kumar — Automation Engineer Portfolio

A modern, responsive industrial automation portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing Assets

1. **Profile Photo**: Place your professional headshot at `public/profile.jpg`. The hero instrumentation frame automatically displays it and falls back cleanly to an engineered placeholder if the file is not present.
2. **CV Download**: Replace `public/Prince-Kumar-CV.pdf` with your latest original `Prince's CV.pdf` (keeping the filename `Prince-Kumar-CV.pdf`, or updating `PERSONAL_INFO.cvFile` in `src/data/portfolioData.js`).
3. **Portfolio Content**: All profile details, skills, experience, projects, education, and software tools live in a single source of truth: `src/data/portfolioData.js`.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── Prince-Kumar-CV.pdf
├── src/
│   ├── assets/
│   │   └── project-scara-hv-test.jpg
│   ├── components/
│   │   ├── ui/
│   │   │   ├── BackToTop.jsx
│   │   │   ├── GlassCard.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── visuals/
│   │   │   ├── LadderLogicBg.jsx
│   │   │   ├── ProjectIllustration.jsx
│   │   │   ├── RobotArmVisual.jsx
│   │   │   └── WorkflowDiagram.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SoftwareTools.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
# portfolio
