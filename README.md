# Nazm Salon & Studio — salon website sample

A five-page demo website for a salon in Lahore, Pakistan. It is a sales sample: a salon owner can open it on a phone, see clear PKR prices, pick services, and send a ready booking message on WhatsApp.

The brand "Nazm" is fictional. Names, prices, phone number, address and photos are placeholders that can be replaced.

## Pages

| Page | File | What it holds |
| --- | --- | --- |
| Home | `index.html` | Hero, service ticker, four service cards, why-us section with stats, featured lookbook, four booking steps, reviews, call to action |
| Services | `services.html` | Full rate card with 18 services in 4 groups, selectable rows, fixed total tray, 6 FAQs |
| Lookbook | `lookbook.html` | Category filters, 10-photo gallery, lightbox viewer, all 6 reviews |
| Team | `team.html` | Story with stats, 4 stylist cards, booking steps |
| Visit | `contact.html` | Address, hours, phone, WhatsApp, Instagram, map, directions, 3 visitor notes |

Every page shares the same header, footer and floating WhatsApp button.

## Features

- Clear PKR prices for every service, grouped as Hair, Bridal & Makeup, Skin & Nails, and Gents.
- Pick services on the Services page: the tray shows the count and total, and "Book on WhatsApp" opens a message that lists each service, its price, the estimated total and asks for a preferred day and time. The site never claims a slot is confirmed.
- WhatsApp links everywhere else open a short general booking message. The footer link asks for a website like this one.
- Lookbook filters and a keyboard-friendly lightbox (Esc closes, arrow keys move, focus returns to the photo).
- Animations: hero reveal, drifting glow and jali pattern, marquee ticker, scroll reveals, count-up stats, card and image hovers, tray slide-in, filter pop-in, lightbox zoom. All of them stop when the visitor prefers reduced motion.
- Readable without JavaScript for all static content and prices. Selection, filters, lightbox, FAQ and menu need JavaScript.
- No backend, no database, no online payment, no build-time secrets.

## Tech

- [Vite 7](https://vite.dev/) multi-page build (plain HTML, CSS and JavaScript, no framework)
- Google Fonts: Fraunces, Karla, Noto Nastaliq Urdu
- OpenStreetMap embed for the map

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the 5 pages and assets to dist/
npm run preview    # serves dist/
```

Requires Node.js 20 or newer.

## Edit the content

All salon data lives in **`src/content.js`**: name, phone, WhatsApp number, Instagram, address, map, hours, navigation, service groups, services and prices, ticker words, stats, values, booking steps, gallery items, stylists, reviews and FAQs.

`scripts/inject-content.mjs` rebuilds the shared header/footer and the static sections of every page from that file. It runs automatically:

- when `npm run dev` or `npm run build` starts (Vite `buildStart`), and
- in dev when `src/content.js` changes (hot reload).

Do not edit inside `<!-- inject:key:start --> ... <!-- inject:key:end -->` markers by hand; your changes there are overwritten. Edit `src/content.js` instead, then run `npm run build`.

Each page's `<body data-page="...">` tells the injector which blocks it needs. `pageBlocks` in `scripts/inject-content.mjs` lists them.

## Photos

Photos are free stock images from [Pexels](https://www.pexels.com/license/) and are stored in `public/images/`. Replace them with real salon photos that have the same file names, or update the paths in `src/content.js`.

Pexels photo IDs: hero 27604284, bridal 30484059, colour 38651024, nails 7446912, interior 39894501, haircut 23349912, facial 5240807, makeup 29692114, mehndi 12606670, barber 7518732, station 7750144.

## Before you show it to a real salon

1. Replace the brand name, phone/WhatsApp number (`923000000000`), Instagram handle, address and map.
2. Replace the stock photos and the sample prices.
3. Replace the sample reviews and stats with real ones, or remove them.
4. Set a full URL in the `og:image` meta tags if you want link previews on social media.
5. Remove the "sample brand" note in `salon.sampleNote` only when the site belongs to a real salon.

## Project structure

```
index.html, services.html, lookbook.html, team.html, contact.html
styles.css                  design system, layout and motion
src/content.js              all editable salon content
src/main.js                 WhatsApp links, tray, menu, FAQ, filters, lightbox, reveal, counters
scripts/inject-content.mjs  builds header, footer and static sections from content.js
vite.config.js              multi-page inputs + content injection plugin
public/images/              photos
specs/                      spec-driven design notes (001 single page, 002 multi-page redesign)
```
