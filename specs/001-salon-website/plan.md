# Implementation Plan: Pakistani Salon Website

Feature folder: `specs/001-salon-website/`

## Summary and tech context

A single-page static site built with Vite and plain HTML, CSS and JavaScript. No framework, no backend, no database.

- Language: HTML5, CSS3, modern JavaScript (ES modules)
- Build tool: Vite (static build to `dist/`)
- Fonts: Google Fonts — Fraunces (display), Karla (body), Noto Nastaliq Urdu (Urdu accents)
- Images: local JPEG files in `public/images/`
- Storage: none. Editable salon data lives in `src/content.js`
- Booking: WhatsApp deep link `https://wa.me/<number>?text=<encoded message>`
- Target: mobile-first, 320 px to 1440 px

## Constitution check

1. Built for Pakistani salons — PKR prices, Lahore address, WhatsApp booking, English + Urdu accent. PASS.
2. One page, fast on mobile — single page, no framework, local images compressed, no blocking scripts. PASS.
3. Price list is the product — services and prices live in `src/content.js`; rows are toggles that feed the booking message. PASS.
4. WhatsApp booking, no fake promises — buttons only open WhatsApp with a ready message; copy says staff confirm the slot. PASS.
5. Distinct look — plum/rose/cream palette, Fraunces + Karla + Nastaliq, arch portrait, jali lattice pattern, selectable rate card. No generic card grid. PASS.
6. Works for everyone — native buttons for toggles, visible focus styles, skip link, reduced-motion media query, AA contrast. PASS.

## Project structure

```
index.html                  page markup and sections
styles.css                  design system and layout
src/content.js              salon data: brand, services, team, reviews, gallery, FAQ
src/main.js                 rendering, service selection, WhatsApp links, FAQ, tray
public/images/hero.jpg      hero portrait
public/images/bridal.jpg    lookbook: bridal
public/images/colour.jpg    lookbook: hair colour
public/images/nails.jpg     lookbook: nails
public/images/interior.jpg  lookbook: salon interior
package.json                scripts: dev, build, preview
vite.config.js              Vite config (optional base)
```

## Phase 0: outline and research decisions

See `research.md`: Vite + vanilla JS; static content module; WhatsApp deep link; system of arch-framed portrait; jali lattice via inline SVG data URI; tray as sticky fixed bar with body padding; accessibility approach.

## Phase 1: design and contracts

- `data-model.md` — shapes and validation rules for salon data.
- `contracts/page-sections.md` — sections, order and content each must show.
- `contracts/whatsapp-booking.md` — toggle behavior, total rule, message format.
- `quickstart.md` — run and verify steps.

## Phase 2: implementation steps

1. Scaffold Vite project (`package.json`, `index.html`, `src/`, `styles.css`).
2. Add content module with all salon data and placeholder numbers.
3. Generate and save salon images, compress if needed.
4. Build header, hero, lookbook, team, reviews, visit, FAQ, footer markup with accessible structure.
5. Style: tokens, fluid type scale, hero arch, jali pattern accents, rate card rows, tray, responsive breakpoints, focus and reduced motion.
6. Add JS: render services from content, render gallery/team/reviews, toggle selection, tray total, WhatsApp links, FAQ accordion, tray close/confirm state.
7. Build and check; run preview; check per spec.

## Open questions

None. Placeholder brand and number are documented assumptions.
