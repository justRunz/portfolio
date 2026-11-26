---
title: "TakeCare AI"
summary: "Mobile health app with an AI chat for guidance and symptom detection, tested by more than a hundred users."
year: "2024 — 2026"
stack: ["React Native", "Expo", "Node.js", "Express", "MongoDB", "HashiCorp Vault", "Docker"]
role: "Co-founder and full-stack developer"
repo: "https://github.com/TakeCareOrg/takecare-app"
order: 1
featured: true
icon: "../../../assets/projects/takecare/icon.webp"
gallery:
  - src: "../../../assets/projects/takecare/home-sleep.png"
    alt: "Home screen and sleep tracking on two phones"
  - src: "../../../assets/projects/takecare/onboarding.png"
    alt: "Onboarding questionnaire: gender, medication, alcohol intake"
  - src: "../../../assets/projects/takecare/ai-chat.webp"
    alt: "Conversation with AI Doc, the AI guidance chat"
    screen: true
  - src: "../../../assets/projects/takecare/home-gamified.webp"
    alt: "Gamified home: level, points, sleep and weight"
    screen: true
---

## Context

TakeCare AI is a mobile health app I co-founded. It offers an AI-powered chat that helps users find their bearings and spot symptoms. The project was incubated at CY Entreprendre, won PROTOT'UP and the Coding Show at ESIEE-IT, and was presented at VivaTech 2025. More than a hundred users have tested it.

## What I built

I work on both halves of the product: the mobile app ([takecare-app](https://github.com/TakeCareOrg/takecare-app)) and the API ([takecare-backend](https://github.com/TakeCareOrg/takecare-backend)).

- A React Native / Expo app with onboarding and authentication flows, chat, a health quiz, a profile and home screens, translated with i18next.
- A Node.js / Express / MongoDB API in TypeScript: authentication, quiz, chat, gamification and admin routes, documented with Swagger.
- Health data encryption with HashiCorp Vault: I designed and implemented field-level encryption of the health quiz answers, with a per-user context key, before they are stored in the database.
- A delivery pipeline built on GitHub Actions, Docker, NGINX and Cloudflare, plus a Prometheus / Grafana monitoring stack.

## Technical highlights

- **Protecting health data**: sensitive fields from the health quiz are encrypted one by one through HashiCorp Vault, using a per-user context, before they reach the database.
- **Validation and security**: Zod schemas, Helmet, JWT tokens, hashed passwords.
- **Quality**: Jest and Supertest tests, ESLint, Prettier and Husky hooks.
- **Operations**: branch-based deployment (production and beta) to a VPS, with metrics exposed for Prometheus.

## Outcome

A product used in real conditions by over a hundred testers, and recognised by several support programmes and competitions.
