# Feature Specification: Pakistani Salon Website (Demo)

## Feature name and overview

**Salon website sample — "Nazm Salon & Studio, Lahore"**

A single-page website for a women's salon in Lahore. It is a sales sample: the owner of this project will show it to salon owners in Pakistan so they can see what a custom site looks like and order one.

The site presents the salon's look, services and PKR price list, stylists, and location. A visitor picks services and sends a ready booking message on WhatsApp.

## User scenarios and testing

### US1 — Visitor checks the salon and picks services (P1)

A visitor opens the link on a phone. She sees the salon's name, a strong portrait and a short promise. She scrolls to the rate card, taps two or three services, sees the total in PKR in a fixed bar, and taps "Book on WhatsApp". WhatsApp opens with a message that lists the chosen services, prices and the total.

Acceptance scenarios:
1. Given a visitor opens the page, when the first screen loads, then she sees the salon name, a headline, one booking button and a portrait photo without scrolling far.
2. Given a visitor taps a service row, when the row is selected, then it shows as chosen and the fixed bar shows the number of services and the total in PKR.
3. Given a visitor taps the same row again, when it is deselected, then the bar updates the count and total.
4. Given at least one service is selected, when the visitor taps "Book on WhatsApp", then a WhatsApp chat opens with a message listing each chosen service, its price and the estimated total.
5. Given no service is selected, when the visitor taps the booking button, then WhatsApp opens with a general "I want to book an appointment" message.
6. Given the visitor only wants to ask a question, when she taps the header "Book a slot" button, then WhatsApp opens with a general message.

### US2 — Visitor browses the lookbook and team (P2)

She scrolls through a gallery of work (bridal, hair colour, nails, salon interior) and reads short profiles of three stylists. She reads three client reviews with names and areas of Lahore.

Acceptance scenarios:
1. Given the visitor scrolls to the lookbook, when each gallery image loads, then it has a short caption that says what the work is.
2. Given the visitor opens the team section, when she reads a stylist card, then she sees the stylist's name, role and one short line about her.
3. Given the visitor opens reviews, when she reads a review, then she sees the quote, the client's first name and her area.

### US3 — Visitor finds the salon and asks common questions (P3)

She scrolls to the visit section. She sees the address, opening hours, a directions link, a phone number and answers to common questions (walk-ins, bridal trials, deposits). The footer shows a small line that this is a sample brand.

Acceptance scenarios:
1. Given the visitor opens the visit section, when she reads it, then she sees address, hours, phone and a "Get directions" link that opens map directions for the address.
2. Given the visitor taps a question, when it opens, then the answer becomes visible; tapping again closes it.
3. Given the visitor reads the footer, when she reaches the end, then she sees that Nazm is a sample brand whose name, prices and photos can be replaced.

## Functional requirements

1. The page MUST show the salon name, city and a short tagline at the top.
2. The top area MUST contain navigation links for Services, Lookbook, Team and Visit, plus a "Book a slot" button that opens WhatsApp.
3. The first screen MUST contain a headline, a one-paragraph description, a primary "Book on WhatsApp" button, a secondary "See the rate card" link and one portrait image.
4. The rate card MUST list services in groups (Hair, Bridal & Makeup, Skin & Nails, Gents) with name, short note, duration in minutes and price in PKR for each service.
5. Each service row MUST be a toggle control that works with mouse, touch and keyboard, and MUST report its selected state to assistive technology.
6. A fixed bottom tray MUST appear when at least one service is selected. It MUST show the number of chosen services, the total in PKR and a "Book on WhatsApp" button. It MUST be closable, which clears the selection. Content at the end of the page must not be hidden behind the tray.
7. The WhatsApp message MUST list each chosen service with price, then the estimated total, then ask for a preferred day and time. Prices for "from" services MUST be marked as starting prices.
8. If the visitor opens WhatsApp from the tray, the tray MUST show a short confirmation that WhatsApp was opened in a new tab.
9. The lookbook MUST show four images with captions and alternative text.
10. The team section MUST show three stylists with name, role and one line each.
11. The reviews section MUST show three reviews with first name and area.
12. The visit section MUST show address, hours, phone number (as a tel: link), WhatsApp link and directions link.
13. The visit section MUST show three expandable questions with answers.
14. The footer MUST show a sample-brand note and a link to request a custom site on WhatsApp.
15. The page MUST work without JavaScript for reading content and prices. Service selection and questions need JavaScript.
16. All content that a salon owner would change (name, phone, address, services, prices, stylists, reviews) MUST live in one content file.

## Success criteria

1. A salon owner can open the page on a phone, understand the offer within one screen, and find the price of any service within two taps or swipes.
2. Selecting services and opening WhatsApp takes no more than three taps.
3. The page has no horizontal scrolling at widths from 320 px to 1440 px.
4. All primary text and button labels pass WCAG AA contrast (4.5:1 for body text, 3:1 for large text).
5. The WhatsApp message contains every selected service and the correct total (100% of services, checked by hand for all services).
6. A new salon's prices can be changed by editing a single file, with no layout edits.

## Key entities

- **Salon**: name, tagline, city, phone, WhatsApp number, Instagram, address, map link, hours.
- **Service**: group, name, note, duration in minutes, price in PKR, "from" flag.
- **Stylist**: name, role, line.
- **Review**: quote, client first name, area.
- **Gallery item**: image, caption, alt text.
- **FAQ**: question, answer.

## Assumptions

- Phone number `0300 000 0000` and WhatsApp `923000000000` are placeholders for the demo.
- The address uses a real Lahore area (MM Alam Road, Gulberg III) with a generic map search link so directions work.
- The demo brand "Nazm" is fictional and the footer says so.
- No online payment and no booking database; staff confirm slots on WhatsApp.
- The site language is English with light Urdu accents.
