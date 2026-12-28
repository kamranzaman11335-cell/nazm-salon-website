# Contract: Service Selection and WhatsApp Booking

## Toggle

- Each service row is a `<button type="button" aria-pressed="false">` with `data-service-id`.
- On click: toggle the id in the selected set, update `aria-pressed`, update the tray. Selecting a row MUST NOT scroll the page.

## Tray (fixed bottom bar)

- Hidden when the selected set is empty.
- When non-empty, shows: count ("2 services"), total ("Rs 11,500"), "Book on WhatsApp" button, close button labelled "Clear selection".
- Total = sum of `price` for selected services.
- Body gets bottom padding while the tray is visible so the footer is not covered.
- On clicking "Book on WhatsApp": build the message, open it in a new tab (`noopener`), and show a status line: "WhatsApp opened in a new tab. Send the message to request your slot." `role="status"`.
- On close: clear set, hide tray, reset all `aria-pressed` to false.

## Message format

General message (header button, hero button with no selection, footer "Want a site like this?"):

```
Assalam-o-Alaikum {salon.name}! I'd like to book an appointment.
Please share available slots for this week.
```

Booking message with selection:

```
Assalam-o-Alaikum {salon.name}! I'd like to book:
- {service.name} — {from ? "from " : ""}Rs {price with commas} ({minutes} min)
...
Estimated total: Rs {total with commas}
Preferred day/time: (please suggest)
```

- Number format: `Rs 18,000` (comma grouping, no decimals).
- URL: `https://wa.me/{salon.whatsapp}?text={encodeURIComponent(message)}`.
- Links must open with `target="_blank"` and `rel="noopener noreferrer"`.

## FAQ accordion

- Each item: `<button aria-expanded="false" aria-controls="faq-panel-N">` and panel `id="faq-panel-N" hidden`.
- Click toggles `aria-expanded` and `hidden` on the panel. Only one panel rule is not required; multiple may stay open.
