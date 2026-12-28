# Research Decisions

## D1 — Stack: Vite + vanilla HTML/CSS/JS

- Decision: Use Vite with plain HTML, CSS and ES modules. No React.
- Rationale: One page with a few interactions needs no framework. Small bundle, fast load on 4G, simple to hand over to any developer, easy static hosting.
- Alternatives: React + Tailwind (heavier, unnecessary); Astro (extra tooling); plain static files with no build (no minification, no build check).

## D2 — Editable content in one module

- Decision: Keep brand, services, team, reviews, gallery and FAQ in `src/content.js` and render the page from it.
- Rationale: Salon owners change prices often. One file, one place to edit. Meets requirement 16.
- Alternatives: Edit HTML directly (error-prone, repeated markup); CMS (out of scope, adds cost and login).

## D3 — WhatsApp deep link

- Decision: Build `https://wa.me/<number>?text=<encoded message>` links in JS and open in a new tab.
- Rationale: WhatsApp is the default booking channel in Pakistan, works on phone and desktop, needs no server.
- Alternatives: Contact form + email (slower for salons); online calendar (costs, setup, fake confirmation risk).

## D4 — Visual direction

- Decision: Deep plum `#2A1020`, rose `#D77F8C`, cream `#FFFBF7`, blush `#F6E7E3`, gold `#B98A3E`, leaf `#1F3D33`. Display type Fraunces (variable, soft serif), body Karla, Urdu accents Noto Nastaliq Urdu.
- Rationale: Reads as an upscale Lahore salon with South Asian warmth; avoids the common cream-and-terracotta and black-and-acid-green templates. The arch portrait and faint jali lattice nod to local architecture.
- Alternatives: Pastel minimal (generic); black + neon (does not fit bridal market); truck-art colour (too loud for bridal trust).

## D5 — Memorable interaction: selectable rate card with visit tray

- Decision: Every service row is a toggle. A fixed bottom tray shows chosen count and total, then opens WhatsApp with the itemised message.
- Rationale: Turns the price list — the main reason to visit a salon site — into a working booking tool. Shows the salon owner the site does real work.
- Alternatives: Plain price list + single chat button (less useful); full booking form (more friction, no backend).

## D6 — Accessibility and motion

- Decision: Native `<button>` elements with `aria-pressed` for services, `<details>`-like custom accordion with `aria-expanded`, visible focus ring, skip link, `prefers-reduced-motion` guard for the one load reveal, AA contrast for all text.
- Rationale: Meets constitution rule 6 and keeps the sample professional.
- Alternatives: Div-based clickable rows (bad keyboard support).

## D7 — Images

- Decision: Five generated editorial photos stored locally in `public/images/`: hero portrait, bridal, hair colour, nails, interior.
- Rationale: Local files avoid third-party hotlinks; consistent look; can be replaced by real salon photos later.
- Alternatives: Stock photo URLs (may break, licence issues); CSS-only hero (weaker for a salon).
