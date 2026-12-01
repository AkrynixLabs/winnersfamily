# CLAUDE.md

This file provides guidance when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — type-check (`tsc -b`) then production-build via Vite; treat type errors as build failures
- `npm run lint` — ESLint (flat config, `eslint.config.js`)
- `npm run preview` — serve the production build locally

There is no test suite configured in this project yet. Run `lint` and `build` after any change before considering it done.

## School Information

**Official Name:** Winners Family School  
**Short Name / Initials:** WFS  
**Founded:** 2nd September, 2008  
**Location:** Bulemin - Gbawe, Accra, Ghana  
**Google Maps:** https://maps.app.goo.gl/demBhbxC5vVDakyLA  
**Coordinates:** 5.5851039, -0.3299584  
**Maps Place ID:** 0xfdfa395fdb3eb99:0x7a61eeb616d8c1d4  
**Motto:** Discipline, Power and Knowledge  
**Phone:** 0244770553 / 0243263959  
**Email:** winnersfamilyschool123@gmail.com  

**School Levels:**
- Preschool: Crèche, Nursery, Kindergarten (KG 1 & 2)
- Primary: Basic 1 – 6
- Junior High School: Form 1 – 3 (JHS)

**Academic Calendar (Ghana 3-term system):**
- Term 1: September – December
- Term 2: January – April
- Term 3: May – August
- Admissions: Open year-round, primarily targeted at Term 1 (September intake)

**Brand Colours:**
- Yellow: `#F5C518` (primary accent, energy, optimism)
- Pink: `#E91E63` (secondary accent, warmth, creativity)
- Blue: `#1565C0` (primary background/header, trust, knowledge)

**Design Direction:** Modern and bold  
**Logo:** Yellow (`#F5C518`) line-art emblem taken from the school crest — torch, praying hands, open book and the "Discipline, Power & Knowledge" ribbon, without the shield or the school name; transparent background, designed for the blue header/footer. Source: `public/logo.svg`. PNG exports (lettering baked in): `logo.png` (master, 1978×1323), `emblem-web.png` (header/footer), `logo-512.png`, `emblem-favicon-32.png` / `emblem-favicon-64.png` (browser tab icon, transparent), plus `emblem-touch-icon.png` on a navy tile. Re-export the PNGs after editing the SVG

## Architecture

React 19 + TypeScript + Vite SPA, no backend. Routing is client-side via `react-router-dom`.

- `src/main.tsx` — entry point; wraps `<App />` in `<BrowserRouter>`.
- `src/App.tsx` — defines all routes. A single `<Layout />` wraps every page via a parent `<Route element={<Layout />}>`; page components are nested `<Route>`s rendered into `Layout`'s `<Outlet />`.
- `src/components/Layout.tsx` — site chrome: header with logo + nav, `<Outlet />` for the current page, and footer. Nav links live in the `NAV_LINKS` array at the top of the file.
- `src/pages/` — one component per route. Each page owns its own CSS file co-located with the component.
- `src/pages/PageStub.tsx` — shared placeholder used by pages without real content yet. Replace with real markup when fleshing out a page.
- `src/index.css` — global CSS custom properties (design tokens), resets, and shared utility classes. Component styles should reuse tokens rather than hardcode colours.

**Pages:**
- `/` — Home
- `/about` — About Us
- `/academics` — Academics
- `/admissions` — Admissions
- `/gallery` — Gallery
- `/news` — News & Events
- `/contact` — Contact

### Adding a new page

1. Add the route in `src/App.tsx` (nested under the `Layout` route).
2. Add the entry to `NAV_LINKS` in `src/components/Layout.tsx` if it belongs in primary nav.
3. Create `src/pages/<Name>.tsx` + co-located `.css` file.

## Design Tokens (index.css)

| Token | Value | Usage |
|---|---|---|
| `--blue` | `#1565C0` | Primary / header / hero backgrounds |
| `--blue-deep` | `#0D47A1` | Darker blue for depth |
| `--navy` | `#0A1A3A` | Dark shade for photo-hero overlays (navbar and footer use `--blue`) |
| `--blue-light` | `#1976D2` | Hover states |
| `--yellow` | `#F5C518` | Primary CTA buttons, accents |
| `--yellow-bright` | `#FFD740` | Hover state for yellow |
| `--pink` | `#E91E63` | Secondary accent, highlights |
| `--pink-light` | `#F06292` | Lighter pink for hover/tint |
| `--pink-text` | `#C2185B` | Pink for small text on light backgrounds (WCAG AA) |
| `--pink-deep` | `#AD1457` | Hover for pink text |
| `--yellow-text` | `#806000` | Dark gold for small text on light backgrounds (WCAG AA) |
| `--yellow-pale` | `#FFE8A3` | Light gold for small text on blue (WCAG AA) |
| `--text` | `#2D3142` | Body text |
| `--text-h` | `#0D1B3E` | Heading text |
| `--bg` | `#F8F9FC` | Page background |
| `--surface` | `#FFFFFF` | Card / section backgrounds |
| `--border` | `#E0E4EF` | Borders and dividers |

**Typography:** two fonts only, loaded from Google Fonts in `index.css`.
- `--heading` (Poppins 600/700/800) for headings, display numbers, buttons and labels
- `--sans` (Inter 300–700) for body text and everything else
- No italics (no italic font files are loaded) and no other font families

## Accessibility

- Text must meet WCAG AA contrast (4.5:1, or 3:1 for large text). Bright `--pink`/`--yellow` are for backgrounds, buttons and large display numbers; use `--pink-text` / `--yellow-text` for small text on light backgrounds and `--yellow-pale` on blue.
- Decorative `<svg>` icons get `aria-hidden="true"`; icon-only buttons need an `aria-label`.
- Keep heading levels in order (h1 → h2 → h3); add new pages to `PAGE_TITLES` in `Layout.tsx`.
- Don't add `href="#"` placeholder links.

## Copy guidelines

- Plain, specific, factual — reads like a real school's site
- Avoid generic marketing filler ("nurturing environment where every child thrives")
- Placeholder specifics should be clearly marked `[TBD]` rather than invented

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) style: `<type>: <summary>`, imperative mood.

- Common types: `feat`, `fix`, `chore`, `refactor`, `docs`, `style`
- Keep dependency/config changes separate from feature changes when practical
