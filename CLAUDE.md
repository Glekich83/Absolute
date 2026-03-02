# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start dev server (Next.js with Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint (flat config, core-web-vitals + typescript)
```

## Tech Stack

- **Next.js 16** (App Router, Turbopack) with **React 19** and **TypeScript**
- **Tailwind CSS v4** via `@tailwindcss/postcss` plugin (not the legacy tailwind.config.js approach)
- Fonts: Geist Sans + Geist Mono loaded via `next/font/google`

## Architecture

Single-page landing site for a vape/e-liquid shop. All components live in `src/app/components/`. The page is assembled in `src/app/page.tsx` which composes: Header → Hero → Products → About → Footer.

**Client vs Server components:**
- `Header.tsx` and `Products.tsx` are `"use client"` (interactive state via useState)
- `Hero.tsx`, `About.tsx`, `Footer.tsx` are server components

## Design System

Dark theme defined in `src/app/globals.css` using Tailwind v4's `@theme inline` directive:

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#1B2232` | Page background |
| `--color-surface` | `#191D28` | Surface elements |
| `--color-card` | `#232836` | Card backgrounds |
| `--color-accent` | `#4CAF50` | Primary green accent |
| `--color-accent-hover` | `#66BB6A` | Hover green |
| `--color-text` | `#ffffff` | Primary text |
| `--color-text-secondary` | `#a0a8b7` | Secondary text |
| `--color-border` | `#2a3040` | Borders |

Many components also use inline hex values directly in Tailwind classes (e.g., `bg-[#232836]`, `text-[#4CAF50]`). When adding new components, prefer using these same color values for consistency.

## Styling Conventions

- Mobile-first responsive: base styles for mobile, `md:` and `lg:` breakpoints for larger screens
- Product grid: 1 col → 2 col (md) → 3 col (lg)
- Fixed header with `z-50`, main content offset with `pt-16`
- Hover transitions use `transition-colors duration-200` or `transition-all duration-300`
