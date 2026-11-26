---
title: "Rénov'MC"
summary: "Showcase website for a building cleaning and renovation company, with a quote request form."
year: 2026
stack: ["Astro", "Tailwind CSS 4", "GSAP", "PhotoSwipe", "Resend", "Vercel"]
role: "Developer"
repo: "https://github.com/justRunz/renov-mc"
demo: "https://renov-mc.fr"
order: 5
featured: false
gallery:
  - src: "../../../assets/projects/renov-mc/hero.jpg"
    alt: "Home page: renovation and cleaning work"
    browser: true
  - src: "../../../assets/projects/renov-mc/prestations.jpg"
    alt: "Services section, renovation side"
    browser: true
  - src: "../../../assets/projects/renov-mc/realisations.jpg"
    alt: "Carousel of recent completed work"
    browser: true
---

## Context

Rénov'MC offers routine building cleaning and renovation work (painting, flooring and more) for individuals and professionals. The company needed a clear showcase site that presents its services and makes requesting a quote easy.

## What I built

- A home page split into sections: services, method, commitments, completed work with before/after, clients and FAQ.
- A gallery of completed work using PhotoSwipe, with GSAP animations.
- A quote form relayed by email through Resend.
- Legal pages written in markdown, so they are easy to edit.

## Technical highlights

- **Static prerendering**: every page is generated at build time, and only the `api/devis` route runs on the server, on Vercel.
- **Typed environment variables**: declared through `astro:env`, so the server refuses to start if one is missing instead of failing on the first send.
- **Form handling**: capped field lengths, escaped HTML, a honeypot against spam and an optional Cloudflare Turnstile check depending on configuration.
- **Single source of truth**: contact details and navigation live in one data file.
- Images optimised at build time by Astro, design tokens in Tailwind 4.

## Outcome

The site is live at [renov-mc.fr](https://renov-mc.fr), hosted on Vercel.
