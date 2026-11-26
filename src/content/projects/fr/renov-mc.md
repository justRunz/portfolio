---
title: "Rénov'MC"
summary: "Site vitrine pour une entreprise de nettoyage de bâtiments et de rénovation, avec formulaire de devis."
year: 2026
stack: ["Astro", "Tailwind CSS 4", "GSAP", "PhotoSwipe", "Resend", "Vercel"]
role: "Développeur"
repo: "https://github.com/justRunz/renov-mc"
demo: "https://renov-mc.fr"
order: 5
featured: false
gallery:
  - src: "../../../assets/projects/renov-mc/hero.jpg"
    alt: "Page d'accueil : travaux de rénovation et nettoyage"
    browser: true
  - src: "../../../assets/projects/renov-mc/prestations.jpg"
    alt: "Section prestations, côté rénovation"
    browser: true
  - src: "../../../assets/projects/renov-mc/realisations.jpg"
    alt: "Carrousel des réalisations récentes"
    browser: true
---

## Contexte

Rénov'MC propose le nettoyage courant de bâtiments et des travaux de rénovation (peinture, parquet…) pour les particuliers et les professionnels. Il fallait un site vitrine clair, qui présente les prestations et facilite la demande de devis.

## Ce que j'ai construit

- Une page d'accueil découpée en sections : services, méthode, engagements, réalisations avec avant/après, clientèle et FAQ.
- Une galerie de réalisations avec PhotoSwipe et des animations GSAP.
- Un formulaire de devis relayé par e-mail via Resend.
- Des pages légales rédigées en markdown, donc simples à modifier.

## Points techniques

- **Prérendu statique** : toutes les pages sont générées au build, seule la route `api/devis` s'exécute sur le serveur, sur Vercel.
- **Variables d'environnement typées** : déclarées via `astro:env`, le serveur refuse de démarrer s'il en manque une, plutôt que d'échouer au premier envoi.
- **Formulaire** : champs limités en longueur, contenu HTML échappé, champ piège anti-spam et vérification Cloudflare Turnstile facultative selon la configuration.
- **Source unique** : coordonnées et navigation centralisées dans un seul fichier de données.
- Images optimisées au build par Astro, jetons de design en Tailwind 4.

## Résultat

Un site en production sur [renov-mc.fr](https://renov-mc.fr), hébergé sur Vercel.
