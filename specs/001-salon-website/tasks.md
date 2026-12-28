# Tasks: Pakistani Salon Website

Legend: `[P]` = can run in parallel, `[US1]`..`[US3]` = user story from `spec.md`.

## Phase 1: Setup

- [X] T001 Create `package.json` with `dev`, `build`, `preview` scripts and Vite dev dependency
- [X] T002 Create `index.html` shell with fonts, meta, title and mount sections
- [X] T003 Create `.gitignore` with `node_modules/` and `dist/`

## Phase 2: Foundational

- [X] T004 Create `src/content.js` with salon, services, stylists, reviews, gallery and FAQ data per `data-model.md`
- [X] T005 Create `styles.css` design tokens: plum/rose/cream palette, Fraunces/Karla/Nastaliq, fluid type scale, base reset, focus ring
- [X] T006 [P] Generate and save 5 images to `public/images/` (hero, bridal, colour, nails, interior)

## Phase 3: US1 — pick services and book on WhatsApp (P1)

- [X] T007 [US1] Add header, hero and rate card structure in `index.html`
- [X] T008 [US1] Render service groups and toggle buttons from `src/content.js` in `src/main.js`
- [X] T009 [US1] Implement tray: count, total, clear, status line, body padding in `src/main.js`
- [X] T010 [US1] Implement WhatsApp message builder and link updater per `contracts/whatsapp-booking.md` in `src/main.js`
- [X] T011 [US1] Write hero, header and rate card styles in `styles.css` (arch portrait, jali pattern, rows, tray, mobile/desktop breakpoints)

## Phase 4: US2 — lookbook, team, reviews (P2)

- [X] T012 [US2] Add lookbook, team and reviews sections in `index.html`
- [X] T013 [US2] Render gallery, stylists and reviews from content in `src/main.js`
- [X] T014 [US2] Style lookbook asymmetric grid, team monograms and review quotes in `styles.css`

## Phase 5: US3 — visit, FAQ, footer (P3)

- [X] T015 [US3] Add visit, FAQ and footer sections in `index.html`
- [X] T016 [US3] Render FAQ accordion from content with `aria-expanded` and `hidden` in `src/main.js`
- [X] T017 [US3] Style visit info, FAQ accordion and footer in `styles.css`

## Phase 6: Polish and checks

- [X] T018 Add reduced-motion guard, single load reveal and responsive checks for 320 px to 1440 px in `styles.css`
- [X] T019 Run `npm install` and `npm run build`; fix any errors
- [X] T020 Run dev server on port 3000, check the page against `spec.md` and `quickstart.md`

## Dependencies

- T002 → T008, T013, T016 (markup shell first)
- T004 → T008, T013, T016 (content first)
- T005 → T011, T014, T017 (tokens first)
- T007 → T008 → T009 → T010 (rate card chain)
- T006 is independent of code tasks

## Parallel examples

- US1: T006 (images) can run with T007–T011.
- US2: T012 and T013 can run after T004; T014 after T005.
- US3: T015 and T016 can run after T004; T017 after T005.

## Implementation strategy

MVP = T001–T011 (US1): a working salon page with selectable rate card and WhatsApp booking. Then US2, then US3, then polish and checks.
