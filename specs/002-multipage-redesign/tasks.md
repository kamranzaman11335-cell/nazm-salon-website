# Tasks: Multi-page Redesign with Richer Motion

All tasks are complete. Checked against the spec in `spec.md`.

## Content and build

- [X] T001 Extend `src/content.js` with nav items, group cards, ticker, stats, values, booking steps, 10 gallery items with categories, 4 stylists, 6 reviews and 6 FAQs.
- [X] T002 Rewrite `scripts/inject-content.mjs` to build a shared header, footer and floating WhatsApp button for every page, plus per-page blocks, and to fail on missing markers.
- [X] T003 Add the five HTML pages as Vite multi-page inputs in `vite.config.js`.
- [X] T004 Add new stock photos to `public/images/` and record their Pexels IDs in `README.md`.

## Pages

- [X] T005 Build `index.html`: hero with floating badge, ticker, four service cards, why-us checklist with counters, featured lookbook, four steps, reviews, CTA panel.
- [X] T006 Build `services.html`: page hero, group jump links, selectable rate card, tray, six FAQs, CTA panel.
- [X] T007 Build `lookbook.html`: page hero, filter buttons, 10-photo gallery, lightbox, six reviews, CTA panel.
- [X] T008 Build `team.html`: story with stats, four stylist cards, booking steps, CTA panel.
- [X] T009 Build `contact.html`: address, hours, contact links, directions, map, arrival notes, CTA panel.

## Motion and interaction

- [X] T010 Add scroll progress bar, header shadow on scroll, active nav underline and mobile menu drop animation.
- [X] T011 Add hero glow drift, jali drift, floating arch image, stamp and badge, and italic accent words in headings.
- [X] T012 Add marquee ticker (pauses on hover) and scroll reveal with staggered delays.
- [X] T013 Add count-up stats, step underline reveal, button/card/image hover motion, tray slide-in, FAQ open animation and CTA glow.
- [X] T014 Add lookbook filter pop-in animation and zoom-in lightbox with focus handling.
- [X] T015 Add reduced-motion overrides for every new animation and reveal state.

## Checks

- [X] T016 `npm run build` passes and writes all five pages.
- [X] T017 Browser check: all pages load with HTTP 200, no console errors, no broken images, no horizontal overflow at 320, 390, 768 and 1360 px.
- [X] T018 Tray check: two selected services show "2 services", "Rs 21,500" and a WhatsApp message listing both (Hair cut-finish plus Balayage).
- [X] T019 Lookbook check: Hair filter shows 2 photos; lightbox opens, moves to the next photo, closes with Esc and returns focus.
- [X] T020 Internal links check: all page links and group anchors return 200.
