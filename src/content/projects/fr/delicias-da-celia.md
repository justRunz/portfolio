---
title: "As Delícias da Célia"
summary: "Site vitrine animé pour une pâtisserie artisanale de Santarém, avec galerie filtrable et formulaire de demande de commande."
year: 2026
stack: ["Astro", "TypeScript", "GSAP", "Lenis", "Vercel"]
role: "Développeur — conception et développement"
repo: "https://github.com/justRunz/delicias-da-celia"
demo: "https://asdelicias-dacelia.com"
order: 3
featured: false
gallery:
  - src: "../../../assets/projects/delicias-da-celia/hero.jpg"
    alt: "Page d'accueil : bolos e salgados feitos em casa"
    browser: true
  - src: "../../../assets/projects/delicias-da-celia/galerie.jpg"
    alt: "Galerie « Saído do forno » en défilement horizontal"
    browser: true
  - src: "../../../assets/projects/delicias-da-celia/specialites.jpg"
    alt: "Liste des spécialités, de l'anniversaire au traiteur"
    browser: true
---

## Contexte

As Delícias da Célia est une pâtisserie familiale du Portugal (gâteaux d'anniversaire, cake design, douceurs traditionnelles, traiteur). Projet client réalisé de bout en bout, avec trois contraintes : montrer les créations, charger vite sur téléphone, et laisser la propriétaire mettre à jour ses tarifs seule.

## Ce que j'ai construit

- Un site statique pré-rendu avec Astro et TypeScript, sans framework d'interface, avec des scripts légers par composant.
- Une galerie de plus de 200 créations filtrable par catégorie, avec animation GSAP Flip, lightbox accessible et images optimisées au build.
- Un formulaire de demande de commande : sélecteur de date, dépôt de photos de référence réduites en JPEG dans le navigateur, validation en ligne.
- Une grille de tarifs modifiable depuis le navigateur grâce à Pages CMS, qui commite directement dans le dépôt.

## Points techniques

- **Animations déclaratives** : révélations au scroll, parallaxe, compteurs, défilement horizontal, le tout piloté par des attributs `data-*` dans un seul fichier, avec Lenis pour le défilement et respect de `prefers-reduced-motion`.
- **Route d'API durcie** : longueurs limitées, HTML échappé, fichiers vérifiés par leurs octets magiques plutôt que par leur nom ou leur type MIME, envoi via l'API REST de Cloudflare Email avec `reply_to` vers le client.
- **URL en portugais, code en anglais** : une petite intégration Astro associe chaque route publique à une vue.
- SEO local avec données structurées `Bakery`, balises Open Graph et page 404 dédiée.

## Résultat

Un site en production sur [asdelicias-dacelia.com](https://asdelicias-dacelia.com), hébergé sur Vercel.
