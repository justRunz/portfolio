---
title: "SRF Santarém"
summary: "Site de présentation et de réservation pour une activité de location d'équipements de cryothérapie et de compression."
year: 2026
stack: ["Astro", "JavaScript", "Vercel", "Leaflet", "Resend", "Pages CMS"]
role: "Développeur — conception et développement"
repo: "https://github.com/justRunz/srf-santarem"
demo: "https://www.srf-cryorecovery.com"
order: 4
featured: false
gallery:
  - src: "../../../assets/projects/srf-santarem/hero.jpg"
    alt: "Page d'accueil : location de matériel de cryothérapie à domicile"
    browser: true
  - src: "../../../assets/projects/srf-santarem/equipement.jpg"
    alt: "Carrousel du kit, ici l'unité de contrôle"
    browser: true
  - src: "../../../assets/projects/srf-santarem/formules.jpg"
    alt: "Formules de location et étapes « Como funciona »"
    browser: true
---

## Contexte

SRF Santarém loue des appareils de froid et de compression pour la récupération après une opération orthopédique ou une blessure sportive, avec livraison à Santarém et expédition dans tout le Portugal. J'ai conçu et développé le site seul, pour ce client réel : design, front-end, formulaire de réservation, e-mail transactionnel, déploiement et outil d'édition.

## Ce que j'ai construit

- Un site statique en portugais (accueil, bienfaits, équipements, tarifs et livraison, contact, mentions légales, 404).
- Un formulaire de réservation qui propose deux canaux avec les mêmes champs : un message WhatsApp prérempli, assemblé côté client, ou un e-mail envoyé via Resend.
- Un contenu entièrement éditable par le client (textes, tarifs, photos) grâce à Pages CMS, configuré avec des libellés en portugais.

## Points techniques

- **Statique par défaut** : une seule route s'exécute à la demande, `/api/booking`, avec validation, échappement HTML, champ piège anti-spam et message d'erreur qui renvoie toujours vers WhatsApp ou le téléphone.
- **Contenu dans le dépôt** : chaque modification du client devient un commit Git et déclenche un redéploiement ; pas de base de données à maintenir. Les tarifs sont saisis une fois et réutilisés partout.
- **RGPD** : consentement explicite, pages de confidentialité et conditions, carte OpenStreetMap (Leaflet) plutôt que Google Maps, police auto-hébergée, statistiques sans cookie.
- **Sobriété** : cinq dépendances, environ 80 lignes de JavaScript côté client, animations en API natives, Leaflet chargé uniquement près de la carte.
- Accessibilité : `prefers-reduced-motion`, menu mobile avec `aria-expanded`.

## Résultat

Un site en production sur [srf-cryorecovery.com](https://www.srf-cryorecovery.com), hébergé sur Vercel.
