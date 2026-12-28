# Quickstart

## Setup and run

```bash
npm install
npm run dev
```

Open the printed local URL (port 5173). The preview host needs the server on `0.0.0.0` and port 3000 in this workspace:

```bash
npm run dev -- --host 0.0.0.0 --port 3000
```

## Build check

```bash
npm run build
```

Expected: build finishes with no errors and writes `dist/index.html`.

## Manual checks

1. First screen (phone width ~390 px): salon name, headline, booking button and portrait are visible; no horizontal scroll.
2. Header "Book a slot" opens WhatsApp with the general message.
3. On the rate card, select "Cut & Finish" and "Balayage": tray shows "2 services" and the sum of both prices.
4. Tap "Book on WhatsApp": new tab opens `wa.me` with the itemised message and total; status line appears.
5. Clear selection: tray hides and rows reset.
6. FAQ question opens and closes with mouse and with Enter/Space key.
7. Tab through the page: focus ring is visible on links, rows and buttons.
8. Edit a price in `src/content.js`, reload: rate card and tray total show the new price.

## Change salon data

Edit `src/content.js` only: brand, phone/WhatsApp, address, hours, services and prices, stylists, reviews, gallery captions, FAQ. Replace photos in `public/images/` with the same file names.
