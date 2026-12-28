# Contract: Page Sections

Order on the single page:

1. **Skip link** — "Skip to content", visible on focus, jumps to `#main`.
2. **Header** — salon name (link to `#top`), links: Services `#services`, Lookbook `#lookbook`, Team `#team`, Visit `#visit`; button "Book a slot" (WhatsApp general message). On small screens a compact menu is allowed.
3. **Hero** — Urdu accent line, `<h1>`, paragraph, "Book on WhatsApp" (primary), "See the rate card" (secondary, `#services`), portrait image with alt text, small hours/area note.
4. **Rate card** (`#services`) — intro line; service groups in order Hair, Bridal & Makeup, Skin & Nails, Gents; each row shows name, note, minutes and price ("Rs 3,500" or "from Rs 18,000"); rows are toggle buttons with `aria-pressed`; a "Clear" control appears when a selection exists (tray also has close).
5. **Lookbook** (`#lookbook`) — 4 images with captions and alt text; asymmetric grid: bridal tall, colour wide, nails wide, interior wide.
6. **Team** (`#team`) — 3 stylist cards: monogram, name, role, one line.
7. **Reviews** — 3 quotes with name and area.
8. **Visit** (`#visit`) — address lines, hours table/list, phone `tel:` link, WhatsApp link, "Get directions" link to Google Maps search, plus note that slots are confirmed on WhatsApp.
9. **FAQ** — 3 questions with accessible expand/collapse buttons.
10. **Footer** — sample-brand note, Instagram link, "Want a site like this?" WhatsApp link, copyright year.

Content rules: no section may overflow horizontally at 320 px. Each section heading uses an `<h2>`.
