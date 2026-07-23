# Alpaca Synapxe

**SynapseX — Neural-AI Interface.** A cinematic, motion-rich landing page for a fictional neural-interface product, built to explore modern frontend animation techniques.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055?logo=framer&logoColor=white)

## Overview

SynapseX is a single-page marketing site with a dark, sci-fi aesthetic. It features scroll-driven animations, video-backed hero and section backgrounds, text-scramble effects, and animated metrics — all composited with Framer Motion and styled with Tailwind CSS.

### Highlights

- 🎬 **Cinematic hero** — full-bleed looping video backgrounds with parallax scroll effects
- 🔤 **Text scramble effects** — custom `ScrambleIn` / `ScrambleText` components
- 🧭 **Animated navigation** — squash-and-stretch hamburger menu and glassy navbar
- 📊 **Live-feel metrics** — animated stat counters (synaptic latency, signal accuracy, neural parameters)
- 🧠 **Tech feature grid** — cortical mapping, signal isolation, and more

## Tech Stack

| Layer      | Tools                                          |
| ---------- | ---------------------------------------------- |
| Framework  | React 18 + TypeScript                          |
| Build      | Vite 6                                         |
| Styling    | Tailwind CSS 3 + PostCSS + Autoprefixer        |
| Animation  | Framer Motion 12                               |
| Icons      | Lucide React                                   |
| Linting    | Oxlint                                         |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install & Run

```bash
# Install dependencies
npm install

# Start the dev server (with HMR)
npm run dev

# Lint
npm run lint

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```
├── public/              # Static assets (favicon, icon sprite)
├── src/
│   ├── assets/          # Images (hero, logos)
│   ├── components/      # Navbar, ScrambleIn, ScrambleText,
│   │                    # SquashHamburger, SynapseXLogo
│   ├── App.tsx          # Main page composition & scroll animations
│   ├── main.tsx         # React entry point
│   └── index.css        # Tailwind directives & global styles
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── tsconfig*.json
```

## Notes

- Video assets are streamed from a CDN (CloudFront) and are not bundled with the repo.
- This is a design/front-end exploration project — there is no backend.

## License

MIT
