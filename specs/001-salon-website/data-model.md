# Data Model

All data lives in `src/content.js` as exported objects. No persistence.

## salon

| Field | Type | Rule |
| --- | --- | --- |
| name | string | Display name, 2–40 chars |
| tagline | string | One short line, max 70 chars |
| city | string | e.g. "Lahore" |
| phoneDisplay | string | Human format, e.g. "0300 000 0000" |
| phoneLink | string | Digits only with country code, e.g. "923000000000" |
| whatsapp | string | Digits only with country code; used in `wa.me` links |
| instagram | string | Handle without `@` |
| address | string[] | Lines: street, area, city |
| mapQuery | string | Address text for Google Maps directions URL |
| hours | {days, time}[] | At least 2 rows |
| sampleNote | string | Footer sample-brand line |

## service

| Field | Type | Rule |
| --- | --- | --- |
| id | string | Unique kebab-case |
| group | string | One of: Hair, Bridal & Makeup, Skin & Nails, Gents |
| name | string | Max 40 chars |
| note | string | Max 70 chars, optional |
| minutes | number | Positive integer |
| price | number | Whole PKR, > 0 |
| from | boolean | True shows "from Rs" |

Selected services are held in a `Set<service.id>` in memory for the page session. State changes only on toggle or tray close.

## stylist

| Field | Type | Rule |
| --- | --- | --- |
| name | string | Full display name |
| role | string | e.g. "Bridal & Makeup" |
| line | string | Max 110 chars |

## review

| Field | Type | Rule |
| --- | --- | --- |
| quote | string | Max 180 chars |
| name | string | First name + initial |
| area | string | Lahore area, e.g. "DHA, Lahore" |

## galleryItem

| Field | Type | Rule |
| --- | --- | --- |
| src | string | Path under `/images/` |
| alt | string | Describes the photo |
| caption | string | What the work is |
| tag | string | Short label, e.g. "Bridal" |
| layout | string | "tall" or "wide" for grid span |

## faq

| Field | Type | Rule |
| --- | --- | --- |
| q | string | Question, max 80 chars |
| a | string | Answer, max 220 chars |

## Validation

A small check function in `src/main.js` (or a comment rule) ensures service ids are unique and prices are positive numbers. No runtime error UI needed.
