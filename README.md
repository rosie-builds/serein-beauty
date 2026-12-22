# Serein — Beauty House & Spa

A concept website for a beauty house and spa in Zamalek, Cairo: facials, hair, hammam, massage, nails and bridal beauty, with a working booking flow.

**Live:** https://serein-beauty.vercel.app

![Serein home](screenshots/desktop-hero.png)

## What is in it

- **12 treatments** with prices, durations, descriptions and what each one includes — filterable by Face, Hair, Body, Nails and Bridal, each opening a detail drawer.
- **Three rituals** (packages) that pair treatments with tea and a quiet room.
- **A real booking flow**: treatment → specialist → day → time → details → confirmation. It produces a reference (e.g. `SRN-4F7K`), an `.ics` file for the calendar, and a “My bookings” list where cancelling releases the slot again.
- **Availability that behaves**: opening hours per weekday, each specialist’s day off, 30-minute slots, times already booked in this browser blocked, past times hidden, and the first free day chosen automatically.
- **Team** of four specialists, each bookable directly.
- **Gallery** with a keyboard-friendly lightbox.
- **Membership** with three tiers, and **sample reviews** that are labelled as samples.
- **Visit**: hours, address, phone note and a demo contact form.
- **English and Arabic** — the Arabic version is a full RTL layout in El Messiri, not a translation widget.
- **Light and dark** themes, both remembered in the browser.
- No backend, no build step, no tracking.

## Screenshots

| | |
|---|---|
| ![Desktop hero](screenshots/desktop-hero.png) | ![Treatments](screenshots/desktop-treatments.png) |
| ![Booking](screenshots/desktop-booking.png) | ![Team](screenshots/desktop-team.png) |
| ![Arabic](screenshots/desktop-arabic.png) | ![Dark](screenshots/desktop-dark.png) |
| ![Arabic visit](screenshots/desktop-arabic-visit.png) | ![Gallery](screenshots/desktop-gallery.png) |
| ![Mobile](screenshots/mobile-hero.png) | ![Mobile booking](screenshots/mobile-booking.png) |

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Any static server works; `index.html` is the entry point.

## Files

```
index.html          markup and section structure
css/main.css        design system, layout, motion, RTL and dark theme
js/data.js          treatments, packages, team, gallery, reviews, tiers, EN/AR strings
js/app.js           rendering, booking engine, availability, theme/language, drawer, lightbox
assets/img/         AI-generated imagery
assets/favicon.svg  brand mark
```

## Design notes

- Palette: warm paper `#F7F2E8`, pine ink `#16211B`, terracotta `#A9553B`, sage `#6E8570`; the dark theme is the same house at night.
- Type: Fraunces for display, Manrope for text, El Messiri for Arabic.
- Motion from the first second: a wordmark preloader, a line-by-line hero reveal, an orbiting badge, a marquee of treatments, scroll reveals, a light mouse parallax on the hero image. Everything stops under `prefers-reduced-motion`.

## Honest notes

- Serein is a fictional brand made as a design concept. Every price, name, address, phone number and opening hour is illustrative.
- All imagery is AI-generated for this concept; no stock photography.
- The reviews are sample copy written for the concept, labelled as such on the page.
- The contact form and the phone line are demos: the form confirms locally and sends nothing, and the number is not a working line.
- Bookings are stored in the visitor’s browser only, so this demonstrates the flow rather than a real reservation system.
