<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme/hero-light.svg">
    <img src="docs/assets/readme/hero-dark.svg" alt="Pradyumna Portfolio Banner: Midnight Black (#08090B), Pure White (#F5F3EF), Golden Yellow (#FFC900) Showcase" width="100%">
  </picture>

  <br><br>

  <p align="center">
    <strong>Engineering portfolio of Pradyumna Singh: built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, GSAP, React Bits primitives, and an interactive WebGL2 liquid-sculpture showcase lab.</strong>
  </p>

  <p align="center">
    <a href="https://parthparthu.github.io/me/"><img src="https://img.shields.io/badge/Live_Site-parthparthu.github.io%2Fme-FFC900?style=for-the-badge&labelColor=08090B&logo=googlechrome&logoColor=FFC900" alt="Live Site"></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.5.1-22D3EE?style=for-the-badge&labelColor=08090B&logo=nextdotjs&logoColor=22D3EE" alt="Next.js 16.5.1"></a>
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

This repository holds the complete source code for the portfolio of **Pradyumna Singh**, a first-year B.Tech Computer Science and Engineering (AI/ML) undergraduate at GL Bajaj Institute of Technology & Management, Greater Noida, and **Bronze Medalist (Top Amateur)** at the 2023 IAM World Memory Championship.

Rather than relying on static HTML sections, the site pairs editorial typography with interactive front-end engineering and GPU rendering:

- **Midnight Black, Pure White & Vibrant Golden Yellow Identity**: Driven by an inline zero-FOUC blocking `<head>` script with independent Dark (`#08090B`) and Light (`#F5F3EF`) token scales accented by `#FFC900` (`#8A6500` WCAG AA text accent on light surfaces) across [`app/globals.css`](app/globals.css).
- **MotionSites + React Bits Choreographed Homepage**: Asymmetric Obsidian Monolith Hero with [`SplitText`](components/SplitText.tsx), [`ShinyText`](components/ShinyText.tsx), [`GlareHover`](components/GlareHover.tsx), and [`Magnet`](components/Magnet.tsx), followed by an opposing scroll-linked [`WorkReelSection`](components/sections/WorkReelSection.tsx) and sticky-stacking [`SelectedWork`](components/sections/SelectedWork.tsx) deck.
- **Dedicated `/demos` Graphics & Interaction Lab**: Interactive playground in [`app/demos/page.tsx`](app/demos/page.tsx) showcasing the ~100,000-particle WebGL2 GPGPU [`SculptureHero`](components/ui/liquid-sculpture-hero.tsx), 4x4 Euler `matrix3d` [`AwardBadge`](components/ui/award-badge.tsx), and [`CountUp`](components/CountUp.tsx) primitives.
- **Interactive System Architecture & Case Studies**: Ten documented repositories in [`data/projects.ts`](data/projects.ts) with dedicated `/projects/[slug]` routes, modal inspectors, and clickable pipeline nodes in [`ProjectArchitectureDiagram`](components/visuals/ProjectArchitectureDiagram.tsx).
- **21 Statically Exported HTML Routes**: Built with Next.js 16.5.1 (`output: 'export'`), build-time GitHub snapshot fetching, and GitHub Actions deployment in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

> [!NOTE]
> Every project entry, GitHub repository metric ([`data/github-activity.json`](data/github-activity.json)), and competition credential in [`data/achievements.ts`](data/achievements.ts) links directly to verifiable source repositories or scanned credentials in [`public/certificates/`](public/certificates/).

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Color Palette and Dual Theme System

Every surface, focus ring, hairline separator, and CTA follows a strict multi-token system enforced in [`app/globals.css`](app/globals.css):

<div align="center">
  <img src="docs/assets/readme/palette-strip.svg" alt="Six-swatch color strip: Midnight Black #08090B, Pure White #F5F3EF, Golden Yellow #FFC900, Deep Ochre #8A6500, Electric Cyan #22D3EE, Signal Emerald #10B981" width="100%">
</div>

| Swatch | Hex | Dark Mode (`#08090B`) Role | Light Mode (`#F5F3EF`) Role |
|:---|:---|:---|:---|
| **Midnight Black** | `#08090B` | Primary app canvas (`--bg-primary`), paired with `#0E1014` grouped & `#121419` cards | Primary display/body ink (`--label-primary`) and button ink on `#FFC900` |
| **Pure White** | `#F5F3EF` | Primary display ink (`--label-primary`) and `#CBC8C1` secondary text | Primary app canvas (`--bg-primary`), paired with `#ECE9E2` grouped & `#FFFFFF` surfaces |
| **Vibrant Golden Yellow** | `#FFC900` | Primary solid CTA fill (`--accent-vivid`), numeric indices, highlights, focus rings | Primary solid CTA fill (`--accent-vivid`) and interactive button accents |
| **Deep Ochre Gold** | `#8A6500` | Warm secondary tonal step | WCAG AA links, headline keyword accents, icons, and focus rings on `#F5F3EF` |
| **Signal Emerald** | `#10B981` | Live status indicator dot (`--success`) and verified project badges (`#059669` light) | Verified live-status badges and availability pulse |
| **Electric Cyan / Amber** | `#22D3EE` / `#F97316` | Interactive `/demos` WebGL2 shader accents & telemetry visuals | High-contrast documentation & data-pipeline visual coding |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Live Experience

### Portfolio Walkthrough Animation

Captured directly from the redesigned static production build across Hero, dual-row Work Reel, Sticky Project Deck, Capabilities sheet, and Light Mode:

<div align="center">
  <img src="docs/assets/readme/portfolio-showcase.gif" alt="Animated walkthrough of the redesigned Pradyumna portfolio across Dark Hero, Work Reel, Sticky Project Cards, Capabilities, and Light Mode" width="100%">
  <p align="center"><em>24-frame looping preview of the Midnight Black (#08090B), Pure White (#F5F3EF), and Golden Yellow (#FFC900) production build</em></p>
</div>

### Dual-Theme Comparison (Dark & Light Modes)

| Midnight Black Dark Mode (`#08090B`) | Pure White Light Mode (`#F5F3EF`) |
|:---:|:---:|
| <img src="docs/assets/readme/screenshot-hero-dark.png" alt="Desktop Dark Mode Hero with Midnight Black background, Kanit gradient headline, Golden Yellow CTA, and Obsidian Monolith visual" width="100%"> | <img src="docs/assets/readme/screenshot-hero-light.png" alt="Desktop Light Mode Hero with Pure White canvas, Midnight Black typography, and Deep Ochre keyword emphasis" width="100%"> |
| *Default `#08090B` canvas, `Kanit` metallic gradient headline, `#FFC900` magnetic CTA* | *`#F5F3EF` canvas, crisp `#08090B` ink, `#8A6500` WCAG AA highlight, and inverted card frames* |

### Section Highlights

| Dual-Row Scroll-Linked Work Reel | Sticky-Stacking Case Study Deck (`01`-`03`) | Numbered Capabilities Matrix (`01`-`04`) |
|:---:|:---:|:---:|
| <img src="docs/assets/readme/screenshot-work-reel.png" alt="Opposing horizontal dual-row project showreel driven by vertical page scroll" width="100%"> | <img src="docs/assets/readme/screenshot-projects-dark.png" alt="Sticky-stacking Numora 01 flagship card with Quick Inspect modal trigger and live preview" width="100%"> | <img src="docs/assets/readme/screenshot-capabilities-dark.png" alt="Numbered 02-04 engineering capabilities section in Midnight Black with Golden Yellow numerals" width="100%"> |
| *Opposing `translate3d` tracks synced to vertical scroll via `requestAnimationFrame`* | *Desktop sticky scale stack with modal inspection and clickable pipeline diagram* | *Midnight Black surface with Golden Yellow `#FFC900` tabular indices and stack tags* |

### Interactive WebGL2 Liquid Sculpture (`/demos` Showcase)

The ~100,000-particle WebGL2 GPGPU liquid sculpture simulation remains live and explorable in the dedicated [`/demos`](https://parthparthu.github.io/me/demos/) sandbox (`app/demos/page.tsx` and [`components/ui/liquid-sculpture-hero.tsx`](components/ui/liquid-sculpture-hero.tsx)). As the pointer moves across the canvas, the flow shader imparts fluid wake velocity before spring physics restore the sculpture form:

<div align="center">
  <img src="docs/assets/readme/liquid-sculpture-demo.gif" alt="Looping capture of the interactive ~100k-particle WebGL2 Liquid Sculpture running inside the /demos showcase" width="100%">
  <p align="center"><em>WebGL2 GPGPU Liquid Sculpture (~100,000 instanced capsule particles) available at <a href="https://parthparthu.github.io/me/demos/">/demos</a></em></p>
</div>

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## How It Works

<div align="center">
  <img src="docs/assets/readme/architecture.svg" alt="Architecture diagram illustrating Layer 1 Zero-FOUC Root Shell, Layer 2 Homepage Motion, /demos WebGL2 Lab and Verified Data, and Layer 3 Static Export Pipeline" width="100%">
</div>

### 5-Stage Execution Guide

1. **Zero-FOUC Theme Boot & Typography ([`app/layout.tsx`](app/layout.tsx), [`components/ui/ThemeProvider.tsx`](components/ui/ThemeProvider.tsx))**
   - Before React hydrates, a blocking inline `<head>` script inspects `localStorage` (`portfolio-theme` / `portfolio-scene-store`) or falls back to `(prefers-color-scheme: light)`, applying `data-theme="dark" | "light"` and `colorScheme` immediately to eliminate initial flash.
   - `ThemeProvider` wraps the application in Motion's `<MotionConfig reducedMotion="user">`, syncs `<meta name="theme-color">` (`#08090B` / `#F5F3EF`), updates the SVG favicon dynamically, and loads `Kanit`, `Geist`, and `Geist_Mono` via `next/font/google`.

2. **Editorial Hero & React Bits Interactive Primitives ([`HeroSection.tsx`](components/sections/HeroSection.tsx), [`Magnet.tsx`](components/Magnet.tsx), [`SplitText.tsx`](components/SplitText.tsx))**
   - [`HeroSection`](components/sections/HeroSection.tsx) animates an availability badge with [`ShinyText`](components/ShinyText.tsx), word-level headline reveal via [`SplitText`](components/SplitText.tsx), magnetic CTAs built with [`DoubleBezel`](components/ui/DoubleBezel.tsx) + [`Magnet`](components/Magnet.tsx), and a pointer-reactive 3D-tilting monolith showcase frame (`useMotionValue` + `useSpring`).
   - [`GlareHover`](components/GlareHover.tsx) adds specular sweep highlights across featured frames without extra DOM bloat.

3. **Opposing Scroll Reel & Sticky Flagship Deck ([`WorkReelSection.tsx`](components/sections/WorkReelSection.tsx), [`SelectedWork.tsx`](components/sections/SelectedWork.tsx))**
   - [`WorkReelSection`](components/sections/WorkReelSection.tsx) renders two tripled project-tile tracks anchored at `-33.333%`. A passive scroll listener scheduled through `requestAnimationFrame` drives `translate3d` in opposite horizontal directions, settling statically under `prefers-reduced-motion`.
   - [`SelectedWork`](components/sections/SelectedWork.tsx) pins flagship projects `01` through `03` (`Numora`, `Oweo`, `InsiderTracker`) with `useScroll` + `useTransform` progressive downscaling (`1 -> 1 - (total - 1 - index) * 0.03`), plus quick-inspect modals embedding [`ProjectArchitectureDiagram`](components/visuals/ProjectArchitectureDiagram.tsx).

4. **Scroll-Scrubbed Manifesto, Capabilities & `/demos` WebGL2 Lab ([`AboutSection.tsx`](components/sections/AboutSection.tsx), [`SkillsSection.tsx`](components/sections/SkillsSection.tsx), [`app/demos/page.tsx`](app/demos/page.tsx))**
   - [`AboutSection`](components/sections/AboutSection.tsx) drives word-by-word opacity (`0.22` to `1.0`) from vertical scroll progress via [`ScrollRevealParagraph`](components/motion/ScrollRevealParagraph.tsx) while preserving unified `aria-label` reading for screen readers.
   - [`SkillsSection`](components/sections/SkillsSection.tsx) presents high-contrast numbered engineering discipline rows `01` through `04` with Golden Yellow tabular indices, leading into [`JourneySection`](components/sections/JourneySection.tsx) and [`AchievementsSection`](components/sections/AchievementsSection.tsx).
   - Visiting [`/demos`](app/demos/page.tsx) mounts the 3-pass GPGPU WebGL2 [`SculptureHero`](components/ui/liquid-sculpture-hero.tsx) (corner auto-keying -> `FLOW_FS` pointer wake -> `SIM_FS` curl-noise spring physics -> `PART_FS` instanced particles) alongside the 4x4 Euler `matrix3d` [`AwardBadge`](components/ui/award-badge.tsx).

5. **Build-Time GitHub Snapshot & Static Export ([`scripts/fetch-github-activity.mjs`](scripts/fetch-github-activity.mjs), [`next.config.ts`](next.config.ts))**
   - `npm run build` automatically runs `prebuild`, fetching live profile and repository metadata for `Parthparthu` into [`data/github-activity.json`](data/github-activity.json) so [`NowAndGitHubSection`](components/sections/NowAndGitHubSection.tsx) renders immediately at build time (using [`CountUp`](components/CountUp.tsx)) and optionally refreshes client-side.
   - Next.js exports 21 pure static HTML routes into `./out` with no server runtime required.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Features

All capabilities below are verified directly in the current working codebase:

| Feature | Implementation File | Technical Capability |
|:---|:---|:---|
| **Asymmetric Obsidian Hero** | [`HeroSection.tsx`](components/sections/HeroSection.tsx) | Split editorial headline (`SplitText`), metallic `ShinyText` status pill, magnetic CTAs, and spring-damped pointer tilt frame. |
| **Dual-Row Scroll Showreel** | [`WorkReelSection.tsx`](components/sections/WorkReelSection.tsx) | Tripled horizontal tile strips moving in opposing directions via passive scroll + `requestAnimationFrame` (`translate3d`). |
| **Sticky-Stacking Case Studies** | [`SelectedWork.tsx`](components/sections/SelectedWork.tsx) | Sticky desktop project cards (`01`-`03`) with scroll-linked scale progression, secondary bento cards, and Radix/Motion inspect modal. |
| **Interactive Pipeline Diagrams** | [`ProjectArchitectureDiagram.tsx`](components/visuals/ProjectArchitectureDiagram.tsx) | Clickable system nodes inspecting architecture stages (e.g., React 19 -> TypeScript Engine -> Three.js/R3F -> Service Worker PWA). |
| **Scroll-Scrubbed About Narrative** | [`AboutSection.tsx`](components/sections/AboutSection.tsx) | Word-level scroll progress opacity reveal (`ScrollRevealParagraph`) paired with `Kanit` display statements and availability telemetry. |
| **Numbered Capabilities Band** | [`SkillsSection.tsx`](components/sections/SkillsSection.tsx) | Structured numbered capability rows (`01`-`04`) with Golden Yellow tabular numerals and skill matrices. |
| **Timeline & Verified Certs** | [`JourneySection.tsx`](components/sections/JourneySection.tsx) & [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx) | Chronological milestones (2019-2030) plus previewable certificates and 2023 World Memory Championship Bronze Medal verification. |
| **Open Source & Current Focus** | [`NowAndGitHubSection.tsx`](components/sections/NowAndGitHubSection.tsx) | Current academic/engineering tracks combined with `prebuild` + client-synced GitHub stats animated with `CountUp`. |
| **Zero-FOUC Theme Engine** | [`ThemeProvider.tsx`](components/ui/ThemeProvider.tsx) & [`globals.css`](app/globals.css) | Blocking `<head>` resolver, Zustand state sync, dynamic SVG favicon switching, and Dark (`#08090B`) / Light (`#F5F3EF`) variables. |
| **WebGL2 Liquid Sculpture Lab** | [`app/demos/page.tsx`](app/demos/page.tsx) & [`liquid-sculpture-hero.tsx`](components/ui/liquid-sculpture-hero.tsx) | Dedicated `/demos` showcase running ~100k GPGPU particles, 4x4 Euler `AwardBadge`, and static WebP / reduced-motion fallbacks. |
| **WAI-ARIA Command Palette** | [`CommandPalette.tsx`](components/ui/CommandPalette.tsx) | `Cmd+K` / `Ctrl+K` keyboard combobox for instant navigation across sections, routes, all 10 projects, and theme toggles. |
| **Static-Safe Contact Form** | [`ContactSection.tsx`](components/sections/ContactSection.tsx) | React Hook Form + Zod schema validation, honeypot spam guard, inline error focus management, Formspree/Web3Forms & `mailto:` fallback. |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Projects Portfolio

All 10 projects defined in [`data/projects.ts`](data/projects.ts) and statically generated as `/projects/[slug]` case-study routes:

| # | Project | Category | Status | Summary |
|:---:|:---|:---|:---|:---|
| `01` | [**Numora**](https://parthparthu.github.io/Numora/) | Web / PWA | Live (`Featured`) | Mobile-number utility PWA with pure TypeScript recursive digit reduction and Three.js visuals |
| `02` | [**Oweo**](https://github.com/Parthparthu/Oweo) | Web / PWA | Live (`Featured`) | Offline-first expense & ledger tracker preserving local records with IndexedDB sync |
| `03` | [**InsiderTracker**](https://github.com/Parthparthu/InsiderTracker) | Real-Time / Financial | Completed (`Featured`) | SEC EDGAR Form 4 XML insider transaction parser and quantitative dashboard |
| `04` | **BilingSystem** | Software / Tools | Completed (`Featured`) | Python desktop billing utility with SQLite persistence, 18% GST math, and loyalty tracking |
| `05` | **StockScreener** | Real-Time / Financial | Active Development | WebSocket financial data screening pipeline and market filter interface |
| `06` | **CodeClash AI** | Full-Stack / Systems | Product Concept | Proposed 1v1 Python algorithmic battle platform system architecture |
| `07` | **AURA E-Commerce** | Full-Stack / Systems | Completed | Full-stack storefront engineered with Next.js 15 and SQLite persistence |
| `08` | **BreakoutScanner** | Real-Time / Financial | Completed | 3D equity breakout pattern visualizer rendered via Three.js |
| `09` | **Dentist Clinic Web Portal** | Web / PWA | Completed | Accessible healthcare services directory and appointment booking flow |
| `10` | **Countdown Utility** | Software / Tools | Completed | Precision event timer and curated birthday dictionary tool |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Verified Honours and Credentials

Every credential rendered by [`AchievementsSection.tsx`](components/sections/AchievementsSection.tsx) and [`data/achievements.ts`](data/achievements.ts) maps to archival scans stored in [`public/certificates/`](public/certificates/):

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
| **Next.js** | `^16.5.1` | App Router, Turbopack dev server, static HTML export (`out/`) | [nextjs.org](https://nextjs.org/) |
| **React / React DOM** | `^19.3.1` | Client interactivity, concurrent rendering, custom hooks | [react.dev](https://react.dev/) |
| **TypeScript** | `^5.7.2` | Strict compile-time safety across components and typed data | [typescriptlang.org](https://www.typescriptlang.org/) |

### Animation, Scrolling & Graphics

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Motion / Framer Motion** | `^12.43.0` / `^15.0.2` | Sticky scroll transforms, `SplitText`, springs, reduced-motion awareness | [motion.dev](https://motion.dev/) |
| **GSAP & @gsap/react** | `^3.15.1` / `^2.1.2` | Split text animations and horizontal scroll choreography | [gsap.com](https://gsap.com/) |
| **Lenis** | `^1.3.30` | Real-timestamp smooth scroll engine on desktop viewports | [lenis.darkroom.engineering](https://lenis.darkroom.engineering/) |
| **Three.js / R3F / Drei** | `^0.187.0` / `^9.8.2` / `^10.7.9` | 3D scenes, post-processing, and WebGL helpers (`detect-gpu ^5.0.70`) | [threejs.org](https://threejs.org/) |

### Styling, Iconography, Validation & State

| Technology | Version | Role | Link |
|:---|:---|:---|:---|
| **Tailwind CSS** | `^4.3.5` | CSS-first `@theme` tokens via `@tailwindcss/postcss` and typography plugin | [tailwindcss.com](https://tailwindcss.com/) |
| **Phosphor Icons & Lucide** | `^2.1.10` / `^1.89.0` | Crisp UI vector icons across navigation, cards, and modals | [phosphoricons.com](https://phosphoricons.com/) |
| **Radix UI Dialog** | `^1.3.4` | Focus-trapped modal and accessible overlay primitives | [radix-ui.com](https://www.radix-ui.com/) |
| **React Hook Form + Zod** | `^7.93.0` / `^4.6.7` | Uncontrolled form performance with strict runtime validation | [react-hook-form.com](https://react-hook-form.com/) |
| **Zustand** | `^5.1.0` | Minimal stores for active section tracking, GPU tier, and theme state | [zustand-demo.pmnd.rs](https://zustand-demo.pmnd.rs/) |

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Project Structure

```text
Portfolio/
├── app/                              # Next.js 16 App Router (21 static routes)
│   ├── layout.tsx                    # Zero-FOUC theme script, Kanit/Geist fonts, JSON-LD
│   ├── page.tsx                      # Homepage (9 ordered editorial & motion sections)
│   ├── globals.css                   # Midnight Black (#08090B), Pure White (#F5F3EF), #FFC900 tokens
│   ├── demos/page.tsx                # /demos lab: WebGL2 Liquid Sculpture, AwardBadge, CountUp
│   ├── projects/                     # Project catalog & /projects/[slug] static case studies
│   ├── resume/page.tsx               # Printable/structured resume route (/resume)
│   └── privacy/ & terms/             # Static legal & disclosure routes
├── components/
│   ├── Magnet.tsx, SplitText.tsx     # React Bits interactive primitives (GlareHover, ShinyText, CountUp)
│   ├── layout/                       # Floating Header island, mobile dock, Footer
│   ├── motion/                       # ScrollRevealParagraph, BlurText, MotionPrimitives
│   ├── sections/                     # Hero, WorkReel, SelectedWork, About, Skills, Journey, Contact
│   ├── ui/                           # liquid-sculpture-hero, award-badge, DoubleBezel, ActionPill, CommandPalette
│   └── visuals/                      # ProjectArchitectureDiagram & PictorialWidgets
├── data/                             # Typed portfolio data, achievements & github-activity.json
├── docs/assets/readme/               # Dark/light hero SVGs, palette strip, architecture SVG, GIFs, PNGs
├── public/                           # Certificates, project media, generated obsidian monolith renders
├── scripts/                          # fetch-github-activity.mjs, verify-standards.cjs, verify-readme.cjs
├── .github/workflows/deploy.yml      # GitHub Actions build + Pages deploy workflow
└── next.config.ts                    # Static export (`output: 'export'`) & basePath setup
```

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Getting Started

### Prerequisites

- **Node.js**: `20.x` or `22.x`+ (CI runs Node `22`)
- **npm**: `10.x`+
- **Browser**: Modern Chrome, Edge, Firefox, or Safari (WebGL2 needed only for `/demos` shader inspection)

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

Open [http://localhost:3000](http://localhost:3000) to inspect the homepage, and [http://localhost:3000/demos](http://localhost:3000/demos) for the WebGL2 interactive sandbox.

### Environment Variables (`.env.example`)

| Variable | Default / Example | Purpose |
|:---|:---|:---|
| `NEXT_PUBLIC_SITE_URL` | `https://parthparthu.github.io/me` | Canonical site URL for Open Graph metadata, JSON-LD, and `sitemap.xml` |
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

Production static artifacts deploy automatically to [parthparthu.github.io/me](https://parthparthu.github.io/me/) via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. **Trigger**: Pushes to `main` or manual `workflow_dispatch`.
2. **Quality & Export**: Installs with `npm ci` on Node 22, runs `npm run typecheck`, executes `npm run build` (`NEXT_PUBLIC_BASE_PATH=/me`, `NEXT_PUBLIC_SITE_URL=https://parthparthu.github.io/me`), and creates `./out/.nojekyll`.
3. **Publish**: Uploads `./out` with `actions/upload-pages-artifact@v3` and publishes via `actions/deploy-pages@v4`.

Internal links and static media resolve through `getAssetPath()` and `getRouteUrl()` in [`lib/utils.ts`](lib/utils.ts) so root (`/`) local builds and subpath (`/me/`) GitHub Pages builds behave identically.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Accessibility and Performance

- **Keyboard & Assistive Support**: Focus-trapped inspect dialogs, `Cmd+K` / `Ctrl+K` ARIA command palette, `44px` minimum mobile hit targets, semantic headings (`Kanit` + `Geist`), skip-to-content navigation, and clear `:focus-visible` rings (`#FFC900` dark / `#8A6500` light).
- **Reduced Motion Honor**: Respecting `(prefers-reduced-motion: reduce)` freezes `WorkReelSection` at its rest offset, disables sticky card scaling in `SelectedWork`, disables cursor tilt, and falls back to static sculpture rendering on `/demos`.
- **Historical Optimization Audit**: Documented in [`PERFORMANCE_REPORT.md`](PERFORMANCE_REPORT.md) (October 2026 audit on the earlier Next.js 15.5 / R3F build), eliminating redundant render targets, removing expensive SVG glass blur displacement filters, caching section offsets for scroll jumps, and moving scroll progress to compositor transforms (`scaleX`).
- **Automated Guards**: [`scripts/verify-standards.cjs`](scripts/verify-standards.cjs) and [`scripts/verify-readme.cjs`](scripts/verify-readme.cjs) enforce token hygiene, accessible contrast boundaries, valid media paths, and clean Markdown/SVG assets.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Roadmap

- [x] **Midnight Black / Pure White / Golden Yellow System**: Full `#08090B`, `#F5F3EF`, `#FFC900`, and `#8A6500` design token architecture in Dark and Light modes.
- [x] **MotionSites & React Bits Homepage Architecture**: `SplitText`, `ShinyText`, `GlareHover`, `Magnet`, dual-row `WorkReelSection`, and sticky-stacking `SelectedWork`.
- [x] **Dedicated `/demos` WebGL2 Showcase**: ~100,000-particle `SculptureHero` and 4x4 Euler `AwardBadge` preserved as an isolated interactive sandbox.
- [x] **21-Route Static Export & GitHub Pages CI/CD**: Automated prebuild GitHub snapshot + Actions deployment pipeline.
- [ ] **Live Benchmark Telemetry in `/projects/[slug]`**: Embed interactive performance charts per case study.
- [ ] **Multi-Browser Visual Diffing in CI**: Automate dual-theme screenshot diffs across mobile and ultra-wide viewports on Pull Requests.

<img src="docs/assets/readme/divider.svg" alt="" width="100%" height="14">

## Contributing and Security

Contributions, architectural suggestions, and bug reports are welcome:

1. Fork this repository and branch from `main` (`git checkout -b feat/your-change`).
2. Follow the UI guidelines in [`AGENTS.md`](AGENTS.md) and styling notes in [`DESIGN_NOTES.md`](DESIGN_NOTES.md).
3. Verify locally before opening a Pull Request:
   ```bash
   npm run typecheck && npm run lint && node scripts/verify-standards.cjs && node scripts/verify-readme.cjs && npm run build
   ```
4. Please report any security concerns privately by email rather than posting sensitive configuration details in a public issue.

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
