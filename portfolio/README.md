# Harish — Portfolio Website

A modern, responsive personal portfolio built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Framer Motion
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
portfolio/
├── app/
│   ├── layout.js            # Root layout, fonts, SEO metadata
│   ├── page.js               # Home page (Hero + previews)
│   ├── globals.css           # Design tokens & base styles
│   ├── about/page.js
│   ├── skills/page.js
│   ├── projects/page.js
│   ├── education/page.js
│   ├── certifications/page.js
│   └── contact/page.js
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── TerminalPanel.js      # Animated "code" hero panel
│   ├── NodeNetwork.js        # Ambient neural-network SVG motif
│   ├── ProjectCard.js
│   ├── SkillBar.js
│   ├── EducationTimeline.js
│   ├── CertificationCard.js
│   ├── ContactForm.js
│   ├── SectionHeading.js
│   └── Reveal.js             # Scroll-reveal animation wrapper
├── data/
│   ├── projects.js
│   ├── skills.js
│   ├── education.js
│   └── certifications.js
└── public/
    ├── images/                # Project preview SVG placeholders
    └── resume.pdf             # Placeholder — replace with your real resume
```

## Customize

1. **Personal info** — update copy in `app/about/page.js`, `components/Hero.js`, `components/Footer.js`, and `app/contact/page.js` (email, GitHub, LinkedIn links).
2. **Projects** — edit `data/projects.js`. Replace the SVG placeholders in `public/images/` with real screenshots (same filenames, or update the `image` path).
3. **Education / Certifications** — edit `data/education.js` and `data/certifications.js` with your actual institution names and dates.
4. **Resume** — replace `public/resume.pdf` with your real resume (same filename) so the "Download Resume" button serves your actual PDF.
5. **Contact form** — `components/ContactForm.js` currently simulates a submission. Wire it up to a real backend such as Formspree, EmailJS, or your own API route (e.g. `app/api/contact/route.js` calling a Django endpoint).
6. **Colors/fonts** — adjust design tokens in `tailwind.config.js` (`colors.accent`, `colors.base`) and fonts in `app/layout.js`.

## Build for Production

```bash
npm run build
npm start
```

## Deploy

This project deploys cleanly to [Vercel](https://vercel.com) (recommended for Next.js), Netlify, or any Node host.
