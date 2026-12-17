<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme/hero-light.svg">
    <img src="docs/assets/readme/hero-dark.svg" alt="Pradyumna Portfolio: Interactive WebGL2 Liquid Sculpture, 3D Scenes, and Front-End Architecture" width="100%">
  </picture>

  <br><br>

  <p align="center">
    <strong>Personal software-engineering portfolio featuring a ~100k-particle WebGL2 GPGPU liquid sculpture, single-canvas React Three Fiber 3D rooms, React Bits interactive motion primitives, sticky-stacking project case studies, and an independent Dark / Light theme engine.</strong>
  </p>

  <p align="center">
    <a href="https://parthparthu.github.io/me/"><img src="https://img.shields.io/badge/Live_Site-parthparthu.github.io%2Fme-FFC928?style=for-the-badge&labelColor=1C1D20&logo=vercel&logoColor=FFC928" alt="Live Demo"></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.5.1-22D3EE?style=for-the-badge&labelColor=1C1D20&logo=nextdotjs&logoColor=22D3EE" alt="Next.js 16.5.1"></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3.1-10B981?style=for-the-badge&labelColor=1C1D20&logo=react&logoColor=10B981" alt="React 19.3.1"></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7.2-38BDF8?style=for-the-badge&labelColor=1C1D20&logo=typescript&logoColor=38BDF8" alt="TypeScript 5.7.2"></a>
    <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.187.0-F97316?style=for-the-badge&labelColor=1C1D20&logo=threedotjs&logoColor=F97316" alt="Three.js 0.187.0"></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-FFC928?style=for-the-badge&labelColor=1C1D20&logo=tailwindcss&logoColor=FFC928" alt="Tailwind CSS 4.3.5"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F2F4F1?style=for-the-badge&labelColor=1C1D20" alt="MIT License"></a>
  </p>

  <p align="center">
    <a href="https://parthparthu.github.io/me/"><strong>Live Demo</strong></a> &bull;
    <a href="https://parthparthu.github.io/me/demos/"><strong>Component Demos</strong></a> &bull;
    <a href="#live-experience">Live Experience</a> &bull;
    <a href="#how-it-works">How It Works</a> &bull;
    <a href="#features">Features</a> &bull;
    <a href="#technology-stack">Tech Stack</a> &bull;
    <a href="#getting-started">Getting Started</a>
  </p>
</div>

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Table of Contents

- [Overview](#overview)
- [Live Experience](#live-experience)
- [How It Works](#how-it-works)
- [Features](#features)
- [Design System and Color Architecture](#design-system-and-color-architecture)
- [Verified Honours and Credentials](#verified-honours-and-credentials)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Accessibility and Performance](#accessibility-and-performance)
- [Roadmap](#roadmap)
- [Contributing and Security](#contributing-and-security)
- [License and Contact](#license-and-contact)

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Overview

This repository houses the complete source code for the portfolio of **Pradyumna Singh**, a first-year B.Tech Computer Science and Engineering (AI/ML) student at GL Bajaj Institute of Technology & Management, Greater Noida, and a **Bronze Medalist (Top Amateur)** at the 2023 IAM World Memory Championship.

Rather than a static template, this project brings together real-time GPU graphics, accessible interaction design, and static-export engineering:

- **WebGL2 GPGPU Liquid Sculpture Hero**: ~100,000 GPU-simulated particles sampled from custom sculpture imagery with curl-noise drift, corner auto-keying, pointer wake currents, and a zero-WebGL fallback (`components/ui/liquid-sculpture-hero.tsx`).
- **Single-Canvas React Three Fiber Scene**: Persistent background WebGL scene housing scroll-culled `WorkRoom`, `SkillsRoom`, `ContactRoom`, and `ParticleDust` with `detect-gpu` adaptive quality (`components/canvas/SceneCanvas.tsx`).
- **React Bits + MotionSites Craft**: Interactive `Magnet` spring buttons (`components/Magnet.tsx`), staggered `BlurText` headlines (`components/motion/BlurText.tsx`), scroll-scrubbed `ScrollRevealParagraph` narrative (`components/motion/ScrollRevealParagraph.tsx`), rounded sheet transitions (`app/page.tsx`), and a sticky-stacking featured project deck (`components/sections/SelectedWork.tsx`).
- **Deep Graphite, Cloud White & Sunshine Yellow Dual Themes**: Zero-FOUC blocking `<head>` theme resolver driving independent Dark (`#1C1D20`) and Light (`#F2F4F1`) token scales paired with `#FFC928` high-contrast CTAs (`app/globals.css`).
- **21 Statically Exported Pages**: Built with Next.js 16.5.1 (`output: 'export'`), Turbopack, and automated GitHub Pages CI/CD (`.github/workflows/deploy.yml`).

> [!NOTE]
> Every project case study, repository stat (`scripts/fetch-github-activity.mjs`), and competition credential in this codebase reflects real source repositories and verified documents in `public/certificates/`.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Live Experience

### Interactive WebGL2 Liquid Sculpture in Motion

Captured directly from the production static build (`out/`) via headless Chromium CDP automation. As the cursor sweeps across the hero, the WebGL2 flow shader liquefies the sculpture into trailing particle wake currents before elastic spring forces settle it back into shape.

<div align="center">
  <img src="docs/assets/readme/liquid-sculpture-demo.gif" alt="Looping capture of the WebGL2 Liquid Sculpture hero reacting to cursor movement in Dark Mode" width="100%">
  <p align="center"><em>Real-time WebGL2 GPGPU particle simulation (~100,000 particles) over the Deep Graphite (#1C1D20) and Sunshine Yellow (#FFC928) hero</em></p>
</div>

### Dual-Theme Showcase & Sticky Project Deck

| Deep Graphite Dark Mode (`#1C1D20`) | Soft Cloud White Light Mode (`#F2F4F1`) |
|:---:|:---:|
| <img src="docs/assets/readme/screenshot-hero-dark.png" alt="Desktop Dark Mode Hero with Liquid Sculpture and Sunshine Yellow CTA" width="100%"> | <img src="docs/assets/readme/screenshot-hero-light.png" alt="Desktop Light Mode Hero with Soft Cloud White canvas and Deep Graphite typography" width="100%"> |
| *Deep Graphite (`#1C1D20`) canvas, `#F2F4F1` display type, and `#FFC928` primary CTA* | *Soft Cloud White (`#F2F4F1`) canvas, `#1C1D20` ink, and `#946600` WCAG AA text accents* |

<div align="center">
  <img src="docs/assets/readme/screenshot-projects-dark.png" alt="Sticky-Stacking Featured Projects section showing Numora with interactive pipeline diagram" width="100%">
  <p align="center"><em>Sticky-stacking featured work cards with Problem/Solution breakdowns, interactive architecture pipelines, and case-study modals</em></p>
</div>

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## How It Works

<div align="center">
  <img src="docs/assets/readme/architecture.svg" alt="System Architecture Diagram showing Root Shell, WebGL2 & R3F Graphics, Motion Primitives, and Static Deployment Pipeline" width="100%">
</div>

### Step-by-Step Execution Flow

1. **Zero-FOUC Theme & Layout Boot (`app/layout.tsx`, `components/ui/ThemeProvider.tsx`)**
   - Before React hydrates, an inline `<head>` script reads `localStorage` (`portfolio-theme` / `portfolio-scene-store`) or falls back to `window.matchMedia('(prefers-color-scheme: light)')`, setting `data-theme="dark" | "light"` and `colorScheme` on `<html>` immediately so there is zero flash on load.
   - `ThemeProvider` wraps the app in Framer Motion's `<MotionConfig reducedMotion="user">`, syncs `<meta name="theme-color">` (`#1C1D20` / `#F2F4F1`), swaps the theme-matched SVG favicon, and listens for OS theme changes.

2. **Single Persistent 3D Canvas (`components/canvas/SceneCanvas.tsx`)**
   - `SceneCanvasContainer` mounts one fixed, pointer-transparent React Three Fiber `<Canvas>` behind the DOM (`z-0`).
   - `useGPUTier()` classifies device capabilities via `detect-gpu`, capping `dpr` at `1.5`, disabling post-processing on mobile/medium tiers, and pausing rendering (`frameloop="never"`) whenever the browser tab is hidden (`visibilitychange`).
   - `WorkRoom`, `SkillsRoom`, and `ContactRoom` toggle `group.visible` dynamically from scroll progress (`useScrollStore`) so offscreen 3D rooms cost zero draw calls.

3. **WebGL2 GPGPU Liquid Sculpture (`components/ui/liquid-sculpture-hero.tsx`)**
   - **Auto-Keying & Sampling**: Reads the corner pixels of `sculpture-dark.webp` / `sculpture-light.webp` (or mobile variants) to strip background tones and sample ~100,000 particle home anchors into float textures.
   - **3-Pass Shader Loop**: Each frame advances `FLOW_FS` (pointer velocity + decay wake map) -> `SIM_FS` (curl-noise ambient field + cursor repulsion + spring return) -> `IMAGE_FS` & `PART_FS` (feathered image crossfade + instanced capsule particles).
   - **Graceful Fallback**: If WebGL2 is unavailable or `prefers-reduced-motion` is enabled, it renders the static sculpture image with zero motion artifacts.

4. **Scroll Engine, Sheet Rhythm & Motion Primitives (`SmoothScrollProvider.tsx`, `app/page.tsx`)**
   - `SmoothScrollProvider` runs Lenis with real timestamps (never artificial delta clamping) on desktop and falls back to native scroll on touch devices. Section offsets are cached once and updated on resize to avoid scroll-tick layout reflows.
   - `app/page.tsx` structures lower sections into four alternating surface sheets (`rounded-t-[28px] md:rounded-t-[44px]`) over `overflow-x: clip`, allowing `StickyProjectSlot` cards in `SelectedWork.tsx` to stick and scale down cleanly on `md+` screens.
   - `BlurText`, `Magnet`, and `ScrollRevealParagraph` animate exclusively via compositor transforms and opacity (`translate3d`, `opacity`, `scale`).

5. **Build-Time Data & Static Export (`scripts/fetch-github-activity.mjs`, `next.config.ts`)**
   - Running `npm run build` first triggers `prebuild`, fetching live repository metadata for `Parthparthu` into `data/github-activity.json` so the Open Source section renders immediately offline (and revalidates client-side if online).
   - `next build` (`output: 'export'`) emits 21 static HTML routes into `out/` ready for GitHub Pages.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Features

| Feature | Source File | What It Does & Why It Matters |
|:---|:---|:---|
| **WebGL2 Liquid Sculpture** | [`liquid-sculpture-hero.tsx`](components/ui/liquid-sculpture-hero.tsx) | Dual-buffer GPGPU simulation (~100k particles) with curl-noise drift, corner auto-keying, perimeter feathering, and automatic static WebP fallback. |
| **Sticky-Stacking Work Deck** | [`SelectedWork.tsx`](components/sections/SelectedWork.tsx) | Desktop sticky card stack (`useScroll` + `useTransform` scale progression) with filter tabs, `ProjectArchitectureDiagram`, and accessible inspection modals. |
| **React Bits Motion Primitives** | [`Magnet.tsx`](components/Magnet.tsx) & [`BlurText.tsx`](components/motion/BlurText.tsx) | Zero-dependency rAF spring magnetic hover physics + staggered soft-focus display typography with `prefers-reduced-motion` support. |
| **Scroll-Scrubbed Bio Narrative** | [`ScrollRevealParagraph.tsx`](components/motion/ScrollRevealParagraph.tsx) | Word-level scroll-linked opacity reveal (`0.24` to `1.0`) in [`AboutSection.tsx`](components/sections/AboutSection.tsx) that preserves screen-reader continuity via `aria-label`. |
| **3D Euler Award Badges** | [`award-badge.tsx`](components/ui/award-badge.tsx) | Column-major 4x4 Euler perspective matrix (`matrix3d(...)`) synchronized via rAF with 10 layered holographic diffraction overlay slices. |
| **Single-Canvas R3F Backdrop** | [`SceneCanvas.tsx`](components/canvas/SceneCanvas.tsx) | Persistent Three.js scene with HDR `Lightformer` studio reflections, dynamic pointer light, `meshPhysicalMaterial` panels, and progress-based culling. |
| **Zero-FOUC Dual Theming** | [`ThemeProvider.tsx`](components/ui/ThemeProvider.tsx) | Blocking inline boot script + Zustand persistence synchronizing DOM `data-theme`, `<meta name="theme-color">`, SVG favicons, and 3D lighting. |
| **WAI-ARIA Command Palette** | [`CommandPalette.tsx`](components/ui/CommandPalette.tsx) | Keyboard-first `Cmd+K` / `Ctrl+K` quick launcher for section jumps, routes, projects, and theme switching with arrow-key navigation. |
| **Dedicated `/demos` Sandbox** | [`app/demos/page.tsx`](app/demos/page.tsx) | Isolated interactive showcase for the Liquid Sculpture Hero, GSAP Horizontal Timeline, Shiny CTA Button, Floating Nav, 3D Award Badges, and Vercel Tabs. |
| **Static-Safe Contact System** | [`ContactSection.tsx`](components/sections/ContactSection.tsx) | Client-side validation with honeypot spam guard, inline error focus management, Formspree/Web3Forms support, and `mailto:` fallback. |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Design System and Color Architecture

Built around a three-swatch editorial palette documented in [`DESIGN_NOTES.md`](DESIGN_NOTES.md) and enforced in [`app/globals.css`](app/globals.css):

| Swatch | Hex | Dark Mode Role | Light Mode Role |
|:---|:---|:---|:---|
| **Deep Graphite** | `#1C1D20` | Primary canvas (`--bg-primary`), paired with `#16171A` grouped & `#242529` card surfaces | Primary display & body ink (`--label-primary`) and CTA button text (`#1C1D20` on `#FFC928`) |
| **Soft Cloud White** | `#F2F4F1` | Primary display & body ink (`--label-primary`) with `#C6C9C4` secondary step | Primary canvas (`--bg-primary`), paired with `#E6E9E4` grouped & `#FFFFFF` card surfaces |
| **Sunshine Yellow** | `#FFC928` | Primary solid CTA fill (`--accent-vivid`), links, active borders, and 3D rim lighting | Primary solid CTA fill (`--accent-vivid`), active nav highlights, and 3D cluster accents |
| **Deep Ochre Gold** | `#946600` | Warm secondary highlight | WCAG AA text, icon, and `:focus-visible` ring accent (`4.8:1+` on `#F2F4F1`) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Verified Honours and Credentials

All credentials displayed in [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx) and [`data/achievements.ts`](data/achievements.ts) link to verifiable files inside [`public/certificates/`](public/certificates/):

| Honour / Credential | Organization & Year | Verification Summary | Source Asset |
|:---|:---|:---|:---|
| **Bronze Medal & Top Amateur** | International Association of Memory (IAM), 2023 | 2023 IAM World Memory Championship at CIDCO Exhibition Centre, Navi Mumbai (Nov 25-26, 2023). Arbiters: Charifa Souissi, Corinna Draschl, Amrut Jadhav. | [`wmc-2023-bronze-medal.jpg`](public/certificates/wmc-2023-bronze-medal.jpg) |
| **Certified App Developer** | WhiteHat Jr, 2020 | Core Programming, Design Thinking, and Mobile Application Development curriculum credential. | [`certified-app-developer-2020.pdf`](public/certificates/certified-app-developer-2020.pdf) |
| **Certified Game Developer** | WhiteHat Jr, 2020 | 2D physics, coordinate geometry, and event-driven game logic credential. | [`certified-game-developer-2020.pdf`](public/certificates/certified-game-developer-2020.pdf) |
| **Generative AI Mastermind** | Outskill, 2024 | Generative AI and LLM engineering workflows completion certificate. | [`generative-ai-outskill.pdf`](public/certificates/generative-ai-outskill.pdf) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Technology Stack

Verified directly against [`package.json`](package.json):

### Framework & Language

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Next.js** | `^16.5.1` | App Router, Turbopack dev server, static HTML export (`out/`) | [nextjs.org](https://nextjs.org/) |
| **React / React DOM** | `^19.3.1` | Concurrent UI composition & client hydration | [react.dev](https://react.dev/) |
| **TypeScript** | `^5.7.2` | Strict compile-time types (`tsc --noEmit`) | [typescriptlang.org](https://www.typescriptlang.org/) |

### 3D Graphics, WebGL & Motion

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Three.js** | `^0.187.0` | WebGL scene graph, lighting, materials, particle math | [threejs.org](https://threejs.org/) |
| **@react-three/fiber** | `^9.8.2` | Declarative React renderer for Three.js | [docs.pmnd.rs/react-three-fiber](https://docs.pmnd.rs/react-three-fiber) |
| **@react-three/drei** | `^10.7.9` | `Environment`, `Lightformer`, `RoundedBox`, `AdaptiveDpr` | [docs.pmnd.rs/drei](https://docs.pmnd.rs/drei) |
| **@react-three/postprocessing** | `^3.2.2` | High-tier desktop post-processing (`postprocessing ^6.39.6`) | [github.com/pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) |
| **detect-gpu** | `^5.0.70` | Hardware GPU benchmarking for quality tiering | [github.com/pmndrs/detect-gpu](https://github.com/pmndrs/detect-gpu) |
| **Framer Motion** | `^15.0.2` | Sticky scroll transforms, `BlurText`, layout transitions | [motion.dev](https://motion.dev/) |
| **GSAP & @gsap/react** | `^3.15.1` / `^2.1.2` | `ScrollTrigger` horizontal timeline in `/demos` and Journey | [gsap.com](https://gsap.com/) |
| **Lenis** | `^1.3.30` | Real-timestamp smooth scroll engine for desktop | [lenis.darkroom.engineering](https://lenis.darkroom.engineering/) |

### Styling, Validation & State

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Tailwind CSS** | `^4.3.5` | CSS-first `@theme` tokens via `@tailwindcss/postcss` | [tailwindcss.com](https://tailwindcss.com/) |
| **Radix UI Dialog** | `^1.3.4` | Accessible modal & focus-managed dialog primitives | [radix-ui.com](https://www.radix-ui.com/) |
| **Lucide React** | `^1.89.0` | Consistent vector iconography | [lucide.dev](https://lucide.dev/) |
| **React Hook Form + Zod** | `^7.93.0` / `^4.6.7` | Uncontrolled form handling and schema validation | [react-hook-form.com](https://react-hook-form.com/) |
| **Zustand** | `^5.1.0` | Lightweight scroll, theme, and GPU state stores | [zustand-demo.pmnd.rs](https://zustand-demo.pmnd.rs/) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Project Structure

```text
Portfolio/
├── app/                              # Next.js 16 App Router (21 static routes)
│   ├── layout.tsx                    # Zero-FOUC theme script, fonts, JSON-LD, Canvas shell
│   ├── page.tsx                      # Homepage composed into alternating tonal sheets
│   ├── globals.css                   # Dark (#1C1D20) & Light (#F2F4F1) + #FFC928 tokens
│   ├── demos/page.tsx                # Interactive component playground (/demos)
│   ├── resume/page.tsx               # Printable/structured resume route (/resume)
│   └── projects/                     # Project catalog & dynamic /projects/[slug] pages
├── components/
│   ├── Magnet.tsx                    # React Bits rAF spring magnetic wrapper
│   ├── canvas/                       # Persistent R3F canvas, lighting, rooms, ParticleDust
│   ├── common/                       # SmoothScrollProvider (Lenis) & ClientOverlays
│   ├── glass/                        # Layered elevation surface wrappers & GlassButton
│   ├── layout/                       # Floating Header, mobile bottom dock, Footer
│   ├── motion/                       # BlurText, ScrollRevealParagraph, MotionPrimitives
│   ├── parallax/                     # SectionCrossfade, SectionSpine, ParallaxCard
│   ├── sections/                     # Hero, SelectedWork, About, Skills, Journey, Contact
│   ├── ui/                           # liquid-sculpture-hero, award-badge, CommandPalette
│   └── visuals/                      # PictorialWidgets & ProjectArchitectureDiagram
├── data/                             # Typed portfolio data & prebuild GitHub snapshot
├── docs/assets/readme/               # README banners, architecture SVG, GIF & screenshots
├── public/                           # Certificates, project media, sculpture WebP assets
├── scripts/                          # Standards audit, GitHub fetch, CDP verification tools
├── .github/workflows/deploy.yml      # GitHub Actions CI/CD build & Pages deployment
└── next.config.ts                    # Static export (`output: 'export'`) & basePath config
```

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Getting Started

### Prerequisites

- **Node.js**: `20.x` or `22.x`+ (CI uses Node `22`)
- **npm**: `10.x`+
- **Browser**: Modern Chrome, Edge, Firefox, or Safari with WebGL2 support

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Parthparthu/me.git
cd me

# 2. Install dependencies
npm install

# 3. Optional: configure environment variables
cp .env.example .env.local

# 4. Start the local Next.js development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (`.env.example`)

| Variable | Default / Example | Purpose |
|:---|:---|:---|
| `NEXT_PUBLIC_SITE_URL` | `https://parthparthu.github.io/me` | Canonical URL for Open Graph, JSON-LD, and `sitemap.xml` |
| `NEXT_PUBLIC_BASE_PATH` | `""` (local) / `/me` (CI) | Subpath prefix for GitHub Pages project hosting |
| `NEXT_PUBLIC_FORMSPREE_ID` | `""` | Optional Formspree endpoint ID for static contact submissions |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | `""` | Optional Web3Forms access key (fallback to `mailto:` if unset) |
| `CONTACT_EMAIL` | `pradyumna05@outlook.in` | Direct email fallback target |

### Production Build & Verification

```bash
# Run strict TypeScript check
npm run typecheck

# Run ESLint checks
npm run lint

# Run codebase standards audit (colors, typography, accessibility tokens)
node scripts/verify-standards.cjs

# Run README link, anchor, SVG, and asset integrity check
node scripts/verify-readme.cjs

# Fetch build-time GitHub activity and generate static HTML export in ./out
npm run build
```

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Deployment

Production builds are automatically published to [parthparthu.github.io/me](https://parthparthu.github.io/me/) via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. **Trigger**: Pushes to `main` (or manual `workflow_dispatch`) launch the pipeline.
2. **Build & Check**: Installs with `npm ci` on Node 22, runs `npm run typecheck`, executes `npm run build` with `NEXT_PUBLIC_BASE_PATH=/me`, and writes `./out/.nojekyll`.
3. **Publish**: Uploads `./out` with `actions/upload-pages-artifact@v3` and deploys via `actions/deploy-pages@v4`.

Asset paths and internal routes use `getAssetPath()` and `getRouteUrl()` in [`lib/utils.ts`](lib/utils.ts) so local development (`/`) and subpath production (`/me/`) resolve cleanly.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Accessibility and Performance

- **Keyboard & ARIA Discipline**: Focus-trapped dialogs with `Escape` closure, `Cmd+K` / `Ctrl+K` command palette combobox, `min-h-[44px]` mobile touch targets, skip-to-content link, and visible `:focus-visible` outlines.
- **Reduced Motion Compliance**: `prefers-reduced-motion` suppresses GPGPU particle drift, disables 3D Euler tilt and sticky card scaling, and snaps transitions immediately.
- **Measured GPU & Scroll Optimization**: Documented in [`PERFORMANCE_REPORT.md`](PERFORMANCE_REPORT.md) (October 2026 audit): eliminated 62 redundant per-frame FBO render targets down to 6–26 (`meshPhysicalMaterial`), cached section offsets to cut scroll layout reflows by ~98%, removed SVG glass displacement filters, and removed Lenis delta clamping.
- **Automated Standards Gate**: [`scripts/verify-standards.cjs`](scripts/verify-standards.cjs) enforces zero banned color tokens, zero emojis, zero em dashes, and zero capsule/pill regressions across source files.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Roadmap

- [x] **WebGL2 GPGPU Liquid Sculpture Hero**: ~100k-particle centerpiece with corner auto-keying and static fallback.
- [x] **Graphite / Cloud / Sunshine Dual Theme**: `#1C1D20`, `#F2F4F1`, and `#FFC928` palette across DOM, sculpture, and 3D rooms.
- [x] **React Bits + MotionSites Architecture**: `Magnet`, `BlurText`, `ScrollRevealParagraph`, alternating sheets, and sticky-stacking projects.
- [x] **21-Route Static Export & GitHub Pages CI/CD**: Automated prebuild GitHub snapshot + static export pipeline.
- [ ] **Interactive Case Study Telemetry**: Add live benchmark visualizations inside `/projects/[slug]` pages.
- [ ] **CI Multi-Browser Visual Matrix**: Run headless responsive & dual-theme screenshot verification in GitHub Actions.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="12">

## Contributing and Security

Contributions and bug reports are welcome:

1. Fork the repository and create a branch (`git checkout -b feat/your-improvement`).
2. Keep changes aligned with [`AGENTS.md`](AGENTS.md) and [`DESIGN_NOTES.md`](DESIGN_NOTES.md).
3. Run `npm run typecheck && npm run lint && node scripts/verify-standards.cjs && npm run build` before opening a Pull Request.
4. For security or credential issues, please contact Pradyumna directly rather than filing a public issue with sensitive details.

## License and Contact

Licensed under the **MIT License** (see [`LICENSE`](LICENSE)).

- **Portfolio**: [parthparthu.github.io/me](https://parthparthu.github.io/me/)
- **GitHub**: [@Parthparthu](https://github.com/Parthparthu)
- **LinkedIn**: [linkedin.com/in/pradyumna05](https://www.linkedin.com/in/pradyumna05)
- **Email**: [pradyumna05@outlook.in](mailto:pradyumna05@outlook.in)

<p align="center">
  <a href="#table-of-contents"><strong>Back to top &uarr;</strong></a>
</p>
