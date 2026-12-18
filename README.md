<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme/hero-light.svg">
    <img src="docs/assets/readme/hero-dark.svg" alt="Pradyumna Portfolio Hero Banner: Live WebGL2 Liquid Sculpture Background, WMC 2023 Bronze Medal, Midnight Black (#08090B), Pure White (#F5F3EF), Golden Yellow (#FFC900)" width="100%">
  </picture>

  <br><br>

  <p align="center">
    <strong>Engineering portfolio of Pradyumna Singh: built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, GSAP, React Bits primitives, and an interactive WebGL2 GPGPU liquid-particle sculpture running live in the hero and dedicated <code>/demos</code> lab.</strong>
  </p>

  <p align="center">
    <a href="https://parthparthu.github.io/me/"><img src="https://img.shields.io/badge/Live_Site-parthparthu.github.io%2Fme-FFC900?style=for-the-badge&labelColor=08090B&logo=googlechrome&logoColor=FFC900" alt="Live Site"></a>
    <a href="https://parthparthu.github.io/me/demos/"><img src="https://img.shields.io/badge/WebGL2_Lab-%2Fdemos-22D3EE?style=for-the-badge&labelColor=08090B&logo=webgl&logoColor=22D3EE" alt="WebGL2 Demos Lab"></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.5.1-38BDF8?style=for-the-badge&labelColor=08090B&logo=nextdotjs&logoColor=38BDF8" alt="Next.js 16.5.1"></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3.1-10B981?style=for-the-badge&labelColor=08090B&logo=react&logoColor=10B981" alt="React 19.3.1"></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7.2-38BDF8?style=for-the-badge&labelColor=08090B&logo=typescript&logoColor=38BDF8" alt="TypeScript 5.7.2"></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-FFC900?style=for-the-badge&labelColor=08090B&logo=tailwindcss&logoColor=FFC900" alt="Tailwind CSS 4.3.5"></a>
    <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.187.0-F97316?style=for-the-badge&labelColor=08090B&logo=threedotjs&logoColor=F97316" alt="Three.js 0.187.0"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F5F3EF?style=for-the-badge&labelColor=08090B" alt="MIT License"></a>
  </p>

  <p align="center">
    <a href="https://parthparthu.github.io/me/"><strong>Live Website</strong></a> &bull;
    <a href="https://parthparthu.github.io/me/demos/"><strong>Interactive /demos Lab</strong></a> &bull;
    <a href="#live-experience">Live Experience</a> &bull;
    <a href="#how-it-works">How It Works</a> &bull;
    <a href="#features">All Features</a> &bull;
    <a href="#technology-stack">Tech Stack</a> &bull;
    <a href="#getting-started">Getting Started</a>
  </p>
</div>

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Table of Contents

- [Overview](#overview)
- [Color Palette and Dual Theme System](#color-palette-and-dual-theme-system)
- [Live Experience](#live-experience)
- [How It Works](#how-it-works)
- [Features](#features)
- [Projects Portfolio](#projects-portfolio)
- [Verified Honours and Credentials](#verified-honours-and-credentials)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Accessibility and Performance](#accessibility-and-performance)
- [Roadmap](#roadmap)
- [Contributing and Security](#contributing-and-security)
- [License and Contact](#license-and-contact)

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Overview

This repository houses the source code and static export pipeline for the portfolio of **Pradyumna Singh**, a first-year B.Tech Computer Science and Engineering (AI/ML) undergraduate at GL Bajaj Institute of Technology & Management, Greater Noida (2026-2030), and **Bronze Medalist (Top Amateur)** at the 2023 IAM World Memory Championship.

Rather than serving a static resume card, the application pairs high-contrast editorial typography with real GPU simulation, scroll choreography, and verifiable project architectures:

- **WebGL2 Liquid Sculpture Hero + Authentic Bronze Medal Showcase**: [`HeroSection`](components/sections/HeroSection.tsx) embeds the interactive GPGPU [`SculptureHero`](components/ui/liquid-sculpture-hero.tsx) in `visualOnly` mode behind a directional contrast scrim, paired with a pointer-tilting `DoubleBezel` frame showcasing the actual 2023 IAM World Memory Championship Bronze Medal.
- **Vibrant Dual-Theme Token Architecture**: Driven by a zero-FOUC inline `<head>` script in [`app/layout.tsx`](app/layout.tsx) and CSS custom properties in [`app/globals.css`](app/globals.css), switching cleanly between Midnight Black (`#08090B`) and Pure White (`#F5F3EF`) with Golden Yellow (`#FFC900`) and WCAG AA Deep Ochre (`#8A6500`) accents, plus theme-matched avatar favicons.
- **Choreographed Motion & Scroll Storytelling**: Combines React Bits primitives ([`SplitText`](components/SplitText.tsx), [`ShinyText`](components/ShinyText.tsx), [`GlareHover`](components/GlareHover.tsx), [`Magnet`](components/Magnet.tsx), [`CountUp`](components/CountUp.tsx)), an opposing dual-row [`WorkReelSection`](components/sections/WorkReelSection.tsx), sticky-stacking [`SelectedWork`](components/sections/SelectedWork.tsx) cards, and a scroll-scrubbed manifesto alongside personal portrait media in [`AboutSection`](components/sections/AboutSection.tsx).
- **10 Documented Engineering Projects & Interactive Architecture Diagrams**: Every repository in [`data/projects.ts`](data/projects.ts) compiles into a dedicated `/projects/[slug]` case study with real screenshots or system schematics and clickable pipeline stages via [`ProjectArchitectureDiagram`](components/visuals/ProjectArchitectureDiagram.tsx).
- **Isolated `/demos` Interactive Lab**: Dedicated playground in [`app/demos/page.tsx`](app/demos/page.tsx) featuring the full standalone WebGL2 GPGPU particle simulation, React Bits motion controls, and a 4x4 Euler `matrix3d` [`AwardBadge`](components/ui/award-badge.tsx).

> [!NOTE]
> Every project record in [`data/projects.ts`](data/projects.ts), GitHub activity snapshot in [`data/github-activity.json`](data/github-activity.json), and competition credential in [`data/achievements.ts`](data/achievements.ts) maps to live deployments, source repositories, or archival scans stored in [`public/certificates/`](public/certificates/).

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Color Palette and Dual Theme System

Every surface, hairline border, focus ring, status indicator, and CTA is governed by the token system in [`app/globals.css`](app/globals.css) and synced across dark and light modes:

<div align="center">
  <img src="docs/assets/readme/palette-strip.svg" alt="Seven-swatch color strip: Midnight Black #08090B, Pure White #F5F3EF, Golden Yellow #FFC900, Deep Ochre #8A6500, Electric Cyan #22D3EE, Signal Emerald #10B981, Bronze Coral #F97316" width="100%">
</div>

| Swatch | Hex | Dark Mode (`#08090B`) Role | Light Mode (`#F5F3EF`) Role |
|:---|:---|:---|:---|
| **Midnight Black** | `#08090B` | Primary canvas (`--bg-primary`), paired with `#0E1014` grouped & `#121419` card surfaces | Primary display/body ink (`--label-primary`) and button text on `#FFC900` |
| **Pure White** | `#F5F3EF` | Primary display ink (`--label-primary`) and `#CBC8C1` supporting copy | Primary canvas (`--bg-primary`), paired with `#ECE9E2` grouped & `#FFFFFF` surfaces |
| **Golden Yellow** | `#FFC900` | Primary solid CTA fill (`--accent-vivid`), tabular indices, hover glares, focus rings | Primary solid CTA fill (`--accent-vivid`) and active filter pills |
| **Deep Ochre** | `#8A6500` | Warm secondary metallic highlight | WCAG AA links, headline keyword accents, icons, and focus rings on `#F5F3EF` |
| **Electric Cyan** | `#22D3EE` | WebGL2 `/demos` shader highlights, data telemetry, and architecture diagrams | High-contrast schematic and technical accent coding |
| **Signal Emerald** | `#10B981` | Live internship availability pulse (`--success`) and verified check states | Verified status indicators (`#059669` light token) |
| **Bronze Coral** | `#F97316` | WMC 2023 Bronze Medal rim highlights and CI/CD pipeline visualization | Warm contrast emphasis in diagrams and badges |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Live Experience

### Full Portfolio Walkthrough Animation

Captured directly from the production static build (`./out`), showing pointer interaction over the Hero WebGL2 liquid sculpture, the dual-row project reel, sticky Numora flagship deck, portrait biography, numbered capabilities, and Light Mode toggle:

<div align="center">
  <img src="docs/assets/readme/portfolio-showcase.gif" alt="Animated walkthrough of the Pradyumna portfolio across WebGL2 Hero with WMC 2023 Bronze Medal, dual-row Work Reel, Sticky Project Deck, About Portrait, Capabilities, and Light Mode" width="100%">
  <p align="center"><em>29-frame looping walkthrough (1.96 MB) captured from the live static production export</em></p>
</div>

### Dual-Theme Hero Comparison (Dark & Light Modes)

| Midnight Black Dark Mode (`#08090B`) | Pure White Light Mode (`#F5F3EF`) |
|:---:|:---:|
| <img src="docs/assets/readme/screenshot-hero-dark.png" alt="Dark Mode Hero with live WebGL2 liquid sculpture background, Kanit gradient headline, Golden Yellow CTA, and WMC 2023 Bronze Medal in DoubleBezel frame" width="100%"> | <img src="docs/assets/readme/screenshot-hero-light.png" alt="Light Mode Hero with Pure White canvas, liquid sculpture backdrop, Deep Ochre accent, and WMC 2023 Bronze Medal" width="100%"> |
| *`#08090B` canvas, `Kanit` metallic gradient type, `#FFC900` magnetic CTA, and WMC 2023 Bronze Medal* | *`#F5F3EF` canvas, `#08090B` crisp ink, `#8A6500` WCAG AA highlight, and theme-synced WebGL2 sculpture* |

### Section & Interactive Showcase Grid

| Dual-Row Scroll Work Reel | Sticky Case Study Deck (`01`-`03`) | Portrait Bio & Academic Frame | Numbered Capabilities (`01`-`04`) |
|:---:|:---:|:---:|:---:|
| <img src="docs/assets/readme/screenshot-work-reel.png" alt="Opposing horizontal dual-row project showreel displaying live screenshots and schematics across all 10 projects" width="100%"> | <img src="docs/assets/readme/screenshot-projects-dark.png" alt="Sticky-stacking Numora 01 flagship card with live analyzed PWA screenshot and action pills" width="100%"> | <img src="docs/assets/readme/screenshot-about-dark.png" alt="About Me section pairing scroll-scrubbed manifesto typography with Pradyumna standing portrait and GL Bajaj ITM card" width="100%"> | <img src="docs/assets/readme/screenshot-capabilities-dark.png" alt="Numbered engineering capabilities sheet with Golden Yellow tabular indices and tech badges" width="100%"> |
| *Opposing `translate3d` tracks synced to vertical scroll via `rAF`* | *Sticky scale deck with modal inspector & live Numora preview* | *Scroll-scrubbed word opacity paired with standing portrait* | *Midnight Black surface with `#FFC900` tabular indices* |

### Interactive WebGL2 Liquid Sculpture (`/demos` Sandbox)

The full standalone ~100,000-particle WebGL2 GPGPU liquid sculpture simulation is also isolated inside [`/demos`](https://parthparthu.github.io/me/demos/) (`app/demos/page.tsx`) alongside React Bits motion demos and the 4x4 Euler `matrix3d` [`AwardBadge`](components/ui/award-badge.tsx):

<div align="center">
  <img src="docs/assets/readme/liquid-sculpture-demo.gif" alt="Looping capture of the interactive ~100k-particle WebGL2 Liquid Sculpture running inside the /demos showcase" width="100%">
  <p align="center"><em>3-pass GPGPU WebGL2 particle simulation available at <a href="https://parthparthu.github.io/me/demos/">parthparthu.github.io/me/demos/</a></em></p>
</div>

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## How It Works

<div align="center">
  <img src="docs/assets/readme/architecture.svg" alt="Three-layer portfolio system architecture showing Zero-FOUC Root Shell, Homepage Motion and /demos WebGL2 Lab, Verified Data and Contact, and GitHub Actions Static Export Pipeline" width="100%">
</div>

### 5-Stage Execution Guide

1. **Zero-FOUC Theme Boot, Fonts & Avatar Favicons ([`app/layout.tsx`](app/layout.tsx), [`components/ui/ThemeProvider.tsx`](components/ui/ThemeProvider.tsx))**
   - Before React hydrates, an inline blocking script in `<head>` reads `localStorage` (`portfolio-theme` / `portfolio-scene-store`) and immediately sets `data-theme="dark" | "light"` and `colorScheme` on `<html>`, preventing white-flash on initial paint.
   - `ThemeProvider` wraps the tree in `<MotionConfig reducedMotion="user">`, syncs `<meta name="theme-color">` (`#08090B` / `#F5F3EF`), swaps the SVG avatar favicon (`favicon.svg` / `favicon-light.svg`) via `getAssetPath()`, and pairs `Kanit`, `Geist`, and `Geist_Mono` loaded through `next/font/google`.

2. **WebGL2 Liquid Sculpture Hero & Medal Showcase ([`HeroSection.tsx`](components/sections/HeroSection.tsx), [`liquid-sculpture-hero.tsx`](components/ui/liquid-sculpture-hero.tsx))**
   - `HeroSection` attaches a section ref to [`SculptureHero`](components/ui/liquid-sculpture-hero.tsx) in `visualOnly` mode (`eventTargetRef={sectionRef}`), allowing cursor movement anywhere over the hero to drive the fluid simulation without blocking link or button clicks.
   - Inside `LiquidEngine`, a 3-pass WebGL2 pipeline samples pixels from the theme-matched sculpture WebP into float textures (`RGBA32F` / `RGBA16F`), advects cursor wake velocity in `FLOW_FS`, integrates curl-noise + spring return forces in `SIM_FS`, and draws stretched velocity-aligned capsule particles in `PART_FS` while fading out smoothly under directional and radial edge scrims.
   - Beside the headline (`SplitText` + `ShinyText` + magnetic `ActionPill` CTAs), a spring-damped `DoubleBezel` + `GlareHover` frame tilts gently on desktop pointer movement to display the transparent 2023 WMC Bronze Medal (`wmc-2023-bronze-medal.png`).

3. **Opposing Scroll Reel & Sticky Flagship Deck ([`WorkReelSection.tsx`](components/sections/WorkReelSection.tsx), [`SelectedWork.tsx`](components/sections/SelectedWork.tsx))**
   - `WorkReelSection` renders two tripled tracks of all 10 project previews anchored at `-33.333%`. A passive scroll listener scheduled via `requestAnimationFrame` translates Row 1 right and Row 2 left (`translate3d`), freezing cleanly when `prefers-reduced-motion` is enabled.
   - `SelectedWork` pins flagship cards `01`-`03` (`Numora`, `Oweo`, `InsiderTracker`) using `useScroll` + `useTransform` progressive scaling, pairs each with an interactive [`ProjectArchitectureDiagram`](components/visuals/ProjectArchitectureDiagram.tsx) and quick-inspect dialog, and displays preview thumbnails for secondary systems (`BilingSystem`, `StockScreener`, `CodeClash AI`).

4. **Portrait Bio, Capabilities, Credentials & `/demos` Lab ([`AboutSection.tsx`](components/sections/AboutSection.tsx), [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx), [`app/demos/page.tsx`](app/demos/page.tsx))**
   - `AboutSection` links vertical scroll progress (`useScroll` + `useTransform`) to word-by-word opacity (`0.22 -> 1.0`) across the manifesto while displaying Pradyumna's standing portrait (`pradyumna-portrait.jpg`) above the GL Bajaj CSE (AI/ML) credential and the numbered `01`-`04` Capabilities band.
   - `JourneySection` and `AchievementsSection` present chronological milestones (`2019-2030`) alongside category-filtered, modal-inspectable scans of all 7 credentials.
   - `NowAndGitHubSection` hydrates build-time repository counts (`CountUp`) and refreshes live from the GitHub REST API, leading into the Zod-validated `ContactSection` featuring Pradyumna's circular avatar (`pradyumna-avatar.png`).

5. **Build-Time GitHub Snapshot & Static Export ([`scripts/fetch-github-activity.mjs`](scripts/fetch-github-activity.mjs), [`next.config.ts`](next.config.ts))**
   - `npm run build` runs `prebuild` (`fetch-github-activity.mjs`) to update [`data/github-activity.json`](data/github-activity.json), then Next.js (`output: 'export'`, `trailingSlash: true`) compiles 21 static HTML pages into `./out` with subpath-safe asset resolution via [`lib/utils.ts`](lib/utils.ts).

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Features

Every capability listed below is implemented and verified in the current repository:

| Feature | Implementation File | Technical Capability |
|:---|:---|:---|
| **WebGL2 Liquid Hero & Medal Frame** | [`HeroSection.tsx`](components/sections/HeroSection.tsx) | `SculptureHero` GPGPU background (`visualOnly` + directional/radial scrims), `SplitText`, `ShinyText`, magnetic CTAs, and pointer-tilting WMC 2023 Bronze Medal bezel. |
| **Dual-Row Scroll Showreel** | [`WorkReelSection.tsx`](components/sections/WorkReelSection.tsx) | Tripled horizontal tile strips showcasing all 10 real project previews moving in opposing `translate3d` directions via passive scroll + `rAF`. |
| **Sticky-Stacking Case Studies** | [`SelectedWork.tsx`](components/sections/SelectedWork.tsx) | Sticky desktop flagship deck (`01`-`03`) with scroll-linked scale transforms, secondary bento cards with live previews, and focus-managed inspect dialog. |
| **Interactive Pipeline Diagrams** | [`ProjectArchitectureDiagram.tsx`](components/visuals/ProjectArchitectureDiagram.tsx) | Clickable system architecture stages letting visitors inspect data flow across each project's stack. |
| **Portrait Manifesto & Capabilities** | [`AboutSection.tsx`](components/sections/AboutSection.tsx) | Scroll-scrubbed word reveal paired with `pradyumna-portrait.jpg`, GL Bajaj card, and numbered `01`-`04` capabilities sheet. |
| **Skills & Engineering Journey** | [`SkillsSection.tsx`](components/sections/SkillsSection.tsx) & [`JourneySection.tsx`](components/sections/JourneySection.tsx) | Categorized technical stack matrices and chronological timeline (`2019-2030`) using custom timeline primitives. |
| **Verified Credentials Gallery** | [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx) | WMC 2023 Bronze Medal spotlight plus category filter (`All`, `Competition`, `Certification`, `Academic`) and high-res certificate viewer modal. |
| **Live GitHub & Active Builds** | [`NowAndGitHubSection.tsx`](components/sections/NowAndGitHubSection.tsx) | Current engineering tracks paired with `prebuild` + live-synced GitHub metrics animated via `CountUp`. |
| **Zero-FOUC Theme & Avatar Icons** | [`ThemeProvider.tsx`](components/ui/ThemeProvider.tsx) & [`app/globals.css`](app/globals.css) | Inline `<head>` theme lock, Zustand store sync, dynamic `getAssetPath` SVG avatar favicon switching, and `#08090B` / `#F5F3EF` palette tokens. |
| **Isolated `/demos` WebGL2 Lab** | [`app/demos/page.tsx`](app/demos/page.tsx) & [`liquid-sculpture-hero.tsx`](components/ui/liquid-sculpture-hero.tsx) | Standalone GPGPU particle sandbox, React Bits motion controls (`SplitText`, `Magnet`, `CountUp`), and 4x4 Euler `matrix3d` [`AwardBadge`](components/ui/award-badge.tsx). |
| **WAI-ARIA Command Palette** | [`CommandPalette.tsx`](components/ui/CommandPalette.tsx) | `Cmd+K` / `Ctrl+K` keyboard combobox for instant navigation across sections, routes, all 10 projects, and theme toggles. |
| **Validated Contact & Avatar Card** | [`ContactSection.tsx`](components/sections/ContactSection.tsx) | React Hook Form + Zod schema validation, honeypot spam guard, inline error focus management, circular avatar availability card, and Formspree/Web3Forms/`mailto:` delivery. |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Projects Portfolio

All 10 projects configured in [`data/projects.ts`](data/projects.ts) and statically generated as `/projects/[slug]` case-study routes (and browseable on [`/projects`](app/projects/page.tsx)):

| # | Project | Category | Status | Summary | Preview Asset |
|:---:|:---|:---|:---|:---|:---|
| `01` | [**Numora**](https://parthparthu.github.io/Numora/) | Web / PWA | Live (`Featured`) | Mobile-number utility PWA with pure TypeScript recursive digit reduction and Three.js spatial visuals | [`numora.png`](public/projects/numora.png) |
| `02` | [**Oweo**](https://parthparthu.github.io/Oweo/) | Web / PWA | Live (`Featured`) | Offline-first expense & group split PWA with IndexedDB persistence and Firestore sync | [`oweo.png`](public/projects/oweo.png) |
| `03` | [**InsiderTracker**](https://github.com/Parthparthu/InsiderTracker) | Real-Time / Financial | Completed (`Featured`) | SEC EDGAR Form 4 XML insider transaction parser, FastAPI backend, and Recharts dashboard | [`insidertracker.svg`](public/projects/insidertracker.svg) |
| `04` | [**BilingSystem**](https://github.com/Parthparthu/BilingSystem) | Software / Tools | Completed (`Featured`) | Python/Tkinter desktop billing utility with SQLite persistence, 18% GST math, and loyalty rewards | [`bilingsystem.svg`](public/projects/bilingsystem.svg) |
| `05` | [**StockScreener**](https://github.com/Parthparthu/StockScreener) | Real-Time / Financial | Active Development | WebSocket financial screening engine with Python/FastAPI stream and live React table | [`stockscreener.svg`](public/projects/stockscreener.svg) |
| `06` | [**CodeClash AI**](https://github.com/Parthparthu/MVP) | Full-Stack / Systems | Product Concept | 1v1 Python algorithmic battle platform architecture with Monaco editor and isolated runner | [`codeclash-ai.svg`](public/projects/codeclash-ai.svg) |
| `07` | [**AURA E-Commerce**](https://github.com/Parthparthu/e-commerce) | Full-Stack / Systems | Completed | Next.js 15 App Router storefront using React Server Components and SQLite catalog | [`aura-ecommerce.svg`](public/projects/aura-ecommerce.svg) |
| `08` | [**BreakoutScanner**](https://github.com/Parthparthu/BreakoutScanner) | Real-Time / Financial | Completed | Interactive 3D Three.js stock breakout visualization mapping price, volume, and time | [`breakoutscanner.svg`](public/projects/breakoutscanner.svg) |
| `09` | [**Dentist Clinic Web Portal**](https://parthparthu.github.io/dentist/) | Web / PWA | Live | Responsive Apex Dental Clinic web portal with service catalog and validated booking form | [`dentist.svg`](public/projects/dentist.svg) |
| `10` | [**Countdown Utility**](https://parthparthu.github.io/countdown/) | Software / Tools | Live | Client-side event countdown timer and birthday dictionary backed by LocalStorage | [`countdown.png`](public/projects/countdown.png) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Verified Honours and Credentials

Every credential rendered by [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx) and [`data/achievements.ts`](data/achievements.ts) maps directly to archival scans stored in [`public/certificates/`](public/certificates/):

| Honour / Credential | Issuer & Year | Verification Notes | Source Asset |
|:---|:---|:---|:---|
| **Bronze Medal (Top Amateur)** | International Association of Memory (IAM) & Brain Infinite, 2023 | 2023 IAM World Memory Championship, CIDCO Exhibition Centre, Navi Mumbai (Nov 25-26, 2023). Signed by Arbiters Charifa Souissi, Corinna Draschl, and Amrut Jadhav. | [`wmc-2023-bronze-medal.jpg`](public/certificates/wmc-2023-bronze-medal.jpg) |
| **Generative AI Mastermind** | Outskill, 2024 | Applied LLM workflows and generative AI engineering completion credential. | [`generative-ai-outskill.pdf`](public/certificates/generative-ai-outskill.pdf) |
| **Certified Android and iOS App Developer** | WhiteHat Jr, 2020 | Core Programming, Design Thinking, and Mobile Application Development credential. | [`certified-app-developer-2020.pdf`](public/certificates/certified-app-developer-2020.pdf) |
| **Certified Game Developer** | WhiteHat Jr, 2020 | 2D game physics, coordinate systems, and event-driven logic credential. | [`certified-game-developer-2020.pdf`](public/certificates/certified-game-developer-2020.pdf) |
| **Kids Logic & Coding Championship** | WhiteHat Jr, 2020 | Competitive algorithmic logic and coding challenge credential. | [`logic-coding-championship-2020.pdf`](public/certificates/logic-coding-championship-2020.pdf) |
| **Introduction to Coding: Learn2Code** | RoboGarden & Eupheus Learning, 2020 | Structured programming fundamentals and block-to-syntax bridge certificate. | [`intro-coding-eupheus.pdf`](public/certificates/intro-coding-eupheus.pdf) |
| **SOF National Science Olympiad (NSO)** | Science Olympiad Foundation, 2019 | National Science Olympiad participation and aptitude credential. | [`nso-science-olympiad-2019.pdf`](public/certificates/nso-science-olympiad-2019.pdf) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Technology Stack

Versions below match [`package.json`](package.json) directly:

### Core Framework & Language

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Next.js** | `^16.5.1` | App Router, Turbopack dev server, static HTML export (`./out`) | [nextjs.org](https://nextjs.org/) |
| **React / React DOM** | `^19.3.1` | Concurrent client interactivity and custom hooks | [react.dev](https://react.dev/) |
| **TypeScript** | `^5.7.2` | Strict compile-time safety across components and typed data modules | [typescriptlang.org](https://www.typescriptlang.org/) |

### Animation, Scrolling & Graphics

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Motion / Framer Motion** | `^12.43.0` / `^15.0.2` | Sticky scroll transforms, spring tilt physics, `MotionConfig` reduced-motion sync | [motion.dev](https://motion.dev/) |
| **GSAP & @gsap/react** | `^3.15.1` / `^2.1.2` | `SplitText` character entrance choreography | [gsap.com](https://gsap.com/) |
| **Lenis** | `^1.3.30` | Smooth desktop wheel scrolling (`SmoothScrollProvider`) with native touch fallback | [lenis.darkroom.engineering](https://lenis.darkroom.engineering/) |
| **WebGL2 / Three.js / R3F / Drei** | Custom GLSL300 + `^0.187.0` / `^9.8.2` / `^10.7.9` | 3-pass GPGPU `SculptureHero` engine (`liquid-sculpture-hero.tsx`) + optional R3F/postprocessing modules (`detect-gpu ^5.0.70`) | [threejs.org](https://threejs.org/) |

### Styling, Iconography, Validation & State

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Tailwind CSS** | `^4.3.5` | CSS-first `@theme` tokens via `@tailwindcss/postcss` and typography plugin | [tailwindcss.com](https://tailwindcss.com/) |
| **Phosphor Icons & Lucide** | `^2.1.10` / `^1.89.0` | Consistent vector iconography across navigation, modals, and cards | [phosphoricons.com](https://phosphoricons.com/) |
| **Radix UI Dialog** | `^1.3.4` | Focus-trapped modal and accessible overlay primitives | [radix-ui.com](https://www.radix-ui.com/) |
| **React Hook Form + Zod** | `^7.93.0` / `^4.6.7` | Uncontrolled form performance with runtime validation | [react-hook-form.com](https://react-hook-form.com/) |
| **Zustand** | `^5.1.0` | Persisted theme and active scroll-room stores | [zustand-demo.pmnd.rs](https://zustand-demo.pmnd.rs/) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Project Structure

```text
Portfolio/
├── app/                              # Next.js 16 App Router (21 static routes)
│   ├── layout.tsx                    # Zero-FOUC theme script, Kanit/Geist fonts, JSON-LD, icons
│   ├── icon.svg                      # Avatar-badged SVG app icon
│   ├── page.tsx                      # Homepage (9 ordered editorial & motion sections)
│   ├── globals.css                   # Midnight Black (#08090B), Pure White (#F5F3EF), #FFC900 tokens
│   ├── demos/page.tsx                # /demos lab: WebGL2 Liquid Sculpture, AwardBadge, CountUp
│   ├── projects/                     # All-projects archive & /projects/[slug] static case studies
│   ├── resume/page.tsx               # Printable/structured resume route (/resume)
│   └── privacy/ & terms/             # Static legal & disclosure routes
├── components/
│   ├── Magnet.tsx, SplitText.tsx     # React Bits interactive primitives (GlareHover, ShinyText, CountUp)
│   ├── layout/                       # Floating Header island, mobile drawer, Footer
│   ├── motion/                       # ScrollRevealParagraph, BlurText, MotionPrimitives
│   ├── sections/                     # Hero, WorkReel, SelectedWork, About, Skills, Journey, Achievements, Contact
│   ├── ui/                           # liquid-sculpture-hero, award-badge, DoubleBezel, ActionPill, CommandPalette
│   └── visuals/                      # ProjectArchitectureDiagram & PictorialWidgets
├── data/                             # Typed portfolio data, 10 projects, 7 certs & github-activity.json
├── docs/assets/readme/               # Dark/light hero SVGs, palette strip, architecture SVG, GIFs, PNGs
├── public/                           # Certificates, 10 project previews, WMC medal, portraits, avatar favicons
├── scripts/                          # fetch-github-activity.mjs, verify-standards.cjs, verify-readme.cjs
├── .github/workflows/deploy.yml      # GitHub Actions build + Pages deploy workflow
└── next.config.ts                    # Static export (`output: 'export'`) & basePath setup
```

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Getting Started

### Prerequisites

- **Node.js**: `20.x` or `22.x`+ (CI runs Node `22`)
- **npm**: `10.x`+
- **Browser**: Modern Chrome, Edge, Firefox, or Safari with WebGL2 enabled for the live liquid-particle hero and `/demos` lab (automatically falls back to static sculpture rendering when WebGL2 is unavailable)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Parthparthu/me.git
cd me

# 2. Install dependencies
npm install

# 3. Optional: configure environment variables
cp .env.example .env.local

# 4. Start the local Next.js dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the portfolio homepage, and [http://localhost:3000/demos](http://localhost:3000/demos) for the standalone WebGL2 & React Bits lab.

### Environment Variables (`.env.example`)

| Variable | Default / Example | Purpose |
|:---|:---|:---|
| `NEXT_PUBLIC_SITE_URL` | `https://parthparthu.github.io` | Canonical site URL for Open Graph metadata, JSON-LD, and `sitemap.xml` |
| `NEXT_PUBLIC_BASE_PATH` | `""` (local) / `/me` (CI) | Subpath prefix for GitHub Pages project hosting |
| `NEXT_PUBLIC_FORMSPREE_ID` | `""` | Optional Formspree endpoint ID for contact form submissions |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | `""` | Optional Web3Forms access key (falls back to `mailto:` if empty) |
| `CONTACT_EMAIL` | `pradyumna05@outlook.in` | Fallback direct contact address |

### Verification & Production Build Commands

```bash
# TypeScript strict check
npm run typecheck

# ESLint check
npm run lint

# Design standards audit (tokens, typography, zero forbidden colors/emojis/em dashes)
node scripts/verify-standards.cjs

# README link, anchor, SVG palette, and image audit
node scripts/verify-readme.cjs

# Fetch GitHub snapshot and emit 21 static routes into ./out
npm run build
```

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Deployment

Production static builds deploy automatically to [parthparthu.github.io/me](https://parthparthu.github.io/me/) via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. **Trigger**: Pushes to `main` or manual `workflow_dispatch`.
2. **Quality & Export**: Installs with `npm ci` on Node 22, runs `npm run typecheck`, executes `npm run build` (`NEXT_PUBLIC_BASE_PATH=/me`, `NEXT_PUBLIC_SITE_URL=https://parthparthu.github.io/me`), and creates `./out/.nojekyll`.
3. **Publish**: Uploads `./out` with `actions/upload-pages-artifact@v3` and publishes via `actions/deploy-pages@v4`.

Internal routes and static media resolve through `getAssetPath()` and `getRouteUrl()` in [`lib/utils.ts`](lib/utils.ts) so root (`/`) local builds and subpath (`/me/`) GitHub Pages builds behave identically.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Accessibility and Performance

- **Keyboard & Assistive Support**: Focus-trapped inspect modals, `Cmd+K` / `Ctrl+K` ARIA command palette, `44px` minimum mobile hit targets, semantic headings (`Kanit` + `Geist`), skip-to-content navigation, and visible `:focus-visible` rings (`#FFC900` dark / `#8A6500` light).
- **Reduced Motion & GPU Discipline**: `(prefers-reduced-motion: reduce)` disables pointer tilt, settles `SculptureHero` to static fallback rendering, freezes `WorkReelSection`, and disables sticky card scaling in `SelectedWork`. On the homepage, `SculptureHero` pauses off-screen via `IntersectionObserver` and `visibilitychange`, running as a single WebGL2 context (`particleDensity={0.75}`).
- **Historical Optimization Audit**: Documented in [`PERFORMANCE_REPORT.md`](PERFORMANCE_REPORT.md) (October 2026 audit on the earlier Next.js 15.5 / R3F build), eliminating redundant render targets, removing expensive SVG glass distortion filters, caching section offsets for scroll jumps, and moving progress indicators to compositor transforms (`scaleX`).
- **Automated Guards**: [`scripts/verify-standards.cjs`](scripts/verify-standards.cjs) and [`scripts/verify-readme.cjs`](scripts/verify-readme.cjs) enforce palette rules, anchor targets, valid local assets, and clean SVG/Markdown output.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Roadmap

- [x] **Midnight Black / Pure White / Golden Yellow System**: Full `#08090B`, `#F5F3EF`, `#FFC900`, and `#8A6500` design token architecture with avatar favicons in Dark and Light modes.
- [x] **WebGL2 Liquid Hero + Authentic Medal & Portrait Integration**: Live GPGPU `SculptureHero` background paired with the 2023 WMC Bronze Medal, standing portrait, and circular avatar.
- [x] **10 Verified Project Previews & `/demos` WebGL2 Lab**: Real live screenshots and schematics across Home, Work Reel, and `/projects`, plus isolated `/demos` sandbox.
- [x] **21-Route Static Export & GitHub Pages CI/CD**: Automated `prebuild` GitHub snapshot and GitHub Actions deployment pipeline.
- [ ] **3D Interactive WMC Medal Render**: Replace the 2D studio medal PNG in `HeroSection` with an interactive 3D mesh scan of the 2023 WMC Bronze Medal.
- [ ] **Live Benchmark Telemetry in `/projects/[slug]`**: Embed interactive performance charts per case study.
- [ ] **Multi-Browser Visual Diffing in CI**: Automate dual-theme screenshot diffs across mobile and ultra-wide viewports on Pull Requests.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Contributing and Security

Contributions, architectural suggestions, and bug reports are welcome:

1. Fork this repository and branch from `main` (`git checkout -b feat/your-change`).
2. Follow the UI rules in [`AGENTS.md`](AGENTS.md) and styling notes in [`DESIGN_NOTES.md`](DESIGN_NOTES.md).
3. Verify locally before opening a Pull Request:
   ```bash
   npm run typecheck && npm run lint && node scripts/verify-standards.cjs && node scripts/verify-readme.cjs && npm run build
   ```
4. Please report any security concerns privately by email rather than posting sensitive details in a public issue.

## License and Contact

Released under the **MIT License** (see [`LICENSE`](LICENSE)).

- **Live Portfolio**: [parthparthu.github.io/me](https://parthparthu.github.io/me/)
- **Interactive /demos Lab**: [parthparthu.github.io/me/demos](https://parthparthu.github.io/me/demos/)
- **GitHub**: [@Parthparthu](https://github.com/Parthparthu)
- **LinkedIn**: [linkedin.com/in/pradyumna05](https://www.linkedin.com/in/pradyumna05)
- **Email**: [pradyumna05@outlook.in](mailto:pradyumna05@outlook.in)

<p align="center">
  <a href="#table-of-contents"><strong>Back to top &uarr;</strong></a>
</p>
