# Feature Specification: Multi-page Redesign with Richer Motion

## Feature name and overview

**Nazm Salon & Studio — five-page site with more motion**

The first version was one long page. The owner asked for a better site, with the content spread over more pages, stronger animations, and gaps fixed. This spec covers that redesign. It builds on `specs/001-salon-website/` and keeps its rules: PKR prices, Lahore address, WhatsApp booking, one content file, no backend, no fake slot confirmation.

## User scenarios

### US1 — Visitor moves between pages

- Every page shares a header with links to Home, Services, Lookbook, Team and Visit, plus "Book a slot".
- The current page is marked in the header nav and footer with `aria-current="page"`.
- The brand link goes to Home. Each inner page starts with a dark page hero and breadcrumbs.

### US2 — Visitor compares prices and asks for a slot

- Services page lists all 18 services with group jump links.
- Selecting rows shows the tray with count, total and a ready WhatsApp message.
- FAQ on the same page answers six common questions.

### US3 — Visitor browses work

- Lookbook page shows 10 captioned photos with category filters (All, Bridal & Mehndi, Hair, Makeup, Skin & Nails, Gents, Studio).
- Tapping a photo opens a lightbox with larger image, caption and position (for example "2 / 10"). Arrow keys and buttons move between the photos shown by the active filter. Esc closes and focus returns to the photo.
- Reviews appear under the gallery.

### US4 — Visitor meets the team and finds the salon

- Team page has the studio story, three stats, four specialists (including gents' grooming) with years and specialties, and the four booking steps.
- Visit page has address, hours, phone, WhatsApp, Instagram, directions, OpenStreetMap map and three arrival notes.

### US5 — Visitor with reduced-motion settings

- All decorative motion stops when `prefers-reduced-motion: reduce` is set.
- Scroll-revealed content is shown immediately in that mode.

## Functional requirements

1. The site MUST build to five pages: `index.html`, `services.html`, `lookbook.html`, `team.html`, `contact.html`.
2. All editable content (salon, nav, services, gallery, stylists, reviews, FAQs, stats, values, steps, ticker) MUST stay in `src/content.js`.
3. Header, footer and section content MUST be generated from `src/content.js` by `scripts/inject-content.mjs`. Missing markers MUST fail the build.
4. Every page MUST keep the sample-brand note and the "Want a site like this for your salon?" WhatsApp link in the footer.
5. A floating WhatsApp button MUST be present on every page and MUST hide while the services tray is open.
6. Lookbook filters and lightbox MUST be keyboard operable and announce results with a live region.
7. Animations MUST respect reduced-motion settings.
8. Every page MUST have no horizontal overflow from 320 px to 1440 px.
9. Internal links MUST resolve, and every content image MUST have alt text.

## Success criteria

1. A visitor can reach any page in one tap from the header.
2. Selecting services and opening WhatsApp still takes no more than three taps.
3. Filtering the lookbook updates the grid and the live status text.
4. The build completes with `npm run build` and writes all five HTML files.
5. No console errors on any page.

## Out of scope

- Online payments or real-time slot locking
- A backend or database
- A booking form that submits data
- Multi-language switching (Urdu lines stay as accents)
