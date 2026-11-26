---
title: "SRF Santarém"
summary: "Marketing and booking website for a business renting cryotherapy and compression recovery equipment."
year: 2026
stack: ["Astro", "JavaScript", "Vercel", "Leaflet", "Resend", "Pages CMS"]
role: "Developer — design and development"
repo: "https://github.com/justRunz/srf-santarem"
demo: "https://www.srf-cryorecovery.com"
order: 4
featured: false
gallery:
  - src: "../../../assets/projects/srf-santarem/hero.jpg"
    alt: "Home page: at-home cryotherapy equipment rental"
    browser: true
  - src: "../../../assets/projects/srf-santarem/equipement.jpg"
    alt: "Kit carousel, showing the control unit"
    browser: true
  - src: "../../../assets/projects/srf-santarem/formules.jpg"
    alt: "Rental plans and the “Como funciona” steps"
    browser: true
---

## Context

SRF Santarém rents cold and compression therapy devices for recovery after orthopedic surgery or sports injuries, with delivery in Santarém and shipping across Portugal. I designed and built the site on my own for this real client: design, front end, booking form, transactional email, deployment and an editing tool.

## What I built

- A static Portuguese-language site (home, benefits, equipment, pricing and delivery, contact, legal pages, 404).
- A booking form offering two channels from the same fields: a pre-filled WhatsApp message assembled client-side, or an email sent through Resend.
- Fully client-editable content (copy, prices, photos) through Pages CMS, configured with Portuguese labels.

## Technical highlights

- **Static by default**: a single route runs on demand, `/api/booking`, with validation, HTML escaping, a honeypot against spam, and error messages that always point back to WhatsApp or phone.
- **Content lives in the repo**: each client edit becomes a Git commit and triggers a redeploy, so there is no database to maintain. Rates are entered once and reused everywhere.
- **GDPR**: explicit consent, privacy and terms pages, an OpenStreetMap map (Leaflet) instead of Google Maps, a self-hosted font, cookieless analytics.
- **Lean build**: five dependencies, about 80 lines of client-side JavaScript, animations on native APIs, Leaflet loaded only near the map.
- Accessibility: `prefers-reduced-motion` support, mobile menu with `aria-expanded`.

## Outcome

The site is live at [srf-cryorecovery.com](https://www.srf-cryorecovery.com), hosted on Vercel.
