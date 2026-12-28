# Project Constitution

Version: 1.0.0
Last changed: 2026-12-28

This project is a demonstration salon website for the Pakistani market. It is built to show salon owners what their own site could look like.

## 1. Built for Pakistani salons

Rule: All content MUST fit a Pakistani salon: PKR prices, local areas and cities, WhatsApp as the first contact channel, and English with light Urdu accents.
Reason: Salon owners and their clients in Pakistan book through WhatsApp. Content that feels foreign does not sell.

## 2. One page, fast on mobile data

Rule: The site MUST be a single page. It MUST load its first screen in under 3 seconds on a 4G phone, with no backend and no account needed.
Reason: Most salon clients open links on mobile. A slow or complex site loses them.

## 3. Price list is the product

Rule: Services and PKR prices MUST be easy to read and easy to change from one content file. Every service MUST be selectable and MUST feed the WhatsApp booking message.
Reason: A price list is the main reason a client visits a salon site. Owners must be able to update it without touching layout code.

## 4. WhatsApp booking, no fake promises

Rule: The booking button MUST open WhatsApp with a ready message that lists the chosen services and prices. The site MUST NOT claim that a slot is confirmed on the website.
Reason: Salon staff confirm the slot in chat. A demo that pretends to confirm bookings misleads clients.

## 5. Distinct look, not a template

Rule: The design MUST follow the approved direction in the spec: plum, rose and cream palette, Fraunces + Karla + Nastaliq type, arch-framed portrait, and a selectable rate card. Generic card grids and default gradients MUST NOT be added.
Reason: The site is a sales sample. It must look custom-made.

## 6. Works for everyone

Rule: Every interactive control MUST work with a keyboard, MUST show visible focus, MUST respect reduced-motion settings, and text MUST meet WCAG AA contrast.
Reason: Accessibility is basic quality. It also prevents the sample from looking broken.

## Governance

- Rules change by editing this file and bumping the version: major for removing or redefining a rule, minor for a new rule, patch for wording.
- The owner of this chat reviews compliance.
- The implementer checks each rule in `plan.md` before writing code.
