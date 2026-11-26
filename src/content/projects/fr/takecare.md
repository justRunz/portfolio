---
title: "TakeCare AI"
summary: "Application mobile de santé avec un chat IA d'orientation et de détection de symptômes, testée par plus de cent utilisateurs."
year: "2024 — 2026"
stack: ["React Native", "Expo", "Node.js", "Express", "MongoDB", "HashiCorp Vault", "Docker"]
role: "Co-fondateur et développeur full-stack"
repo: "https://github.com/TakeCareOrg/takecare-app"
order: 1
featured: true
icon: "../../../assets/projects/takecare/icon.webp"
gallery:
  - src: "../../../assets/projects/takecare/home-sleep.png"
    alt: "Écran d'accueil et suivi du sommeil sur deux téléphones"
  - src: "../../../assets/projects/takecare/onboarding.png"
    alt: "Questionnaire d'onboarding : genre, traitements, consommation d'alcool"
  - src: "../../../assets/projects/takecare/ai-chat.webp"
    alt: "Conversation avec AI Doc, le chat IA d'orientation"
    screen: true
  - src: "../../../assets/projects/takecare/home-gamified.webp"
    alt: "Accueil gamifié : niveau, points, sommeil et poids"
    screen: true
---

## Contexte

TakeCare AI est une application mobile de santé que j'ai co-fondée. Elle propose un chat basé sur l'IA qui aide l'utilisateur à s'orienter et à repérer des symptômes. Le projet a été incubé à CY Entreprendre, lauréat de PROTOT'UP et du Coding Show à l'ESIEE-IT, puis présenté à VivaTech 2025. Plus d'une centaine d'utilisateurs l'ont testé.

## Ce que j'ai construit

Je travaille sur les deux côtés du produit : l'application mobile ([takecare-app](https://github.com/TakeCareOrg/takecare-app)) et l'API ([takecare-backend](https://github.com/TakeCareOrg/takecare-backend)).

- Application React Native / Expo avec parcours d'accueil et d'authentification, chat, quiz de santé, profil et écrans d'accueil, en plusieurs langues (i18next).
- API Node.js / Express / MongoDB en TypeScript : authentification, quiz, chat, gamification, administration, documentée avec Swagger.
- Chiffrement des données de santé avec HashiCorp Vault : j'ai conçu et implémenté le chiffrement champ par champ des réponses au quiz de santé, avec une clé de contexte propre à chaque utilisateur, avant leur enregistrement en base.
- Chaîne de livraison avec GitHub Actions, Docker, NGINX et Cloudflare, et une pile de supervision Prometheus / Grafana.

## Points techniques

- **Données de santé protégées** : les champs sensibles du quiz de santé sont chiffrés un par un via HashiCorp Vault, avec un contexte propre à chaque utilisateur, avant d'arriver en base.
- **Validation et sécurité** : schémas Zod, Helmet, jetons JWT, hachage des mots de passe.
- **Qualité** : tests Jest et Supertest, ESLint, Prettier et hooks Husky.
- **Exploitation** : déploiement par branche (production et bêta) sur un VPS, avec métriques exposées pour Prometheus.

## Résultat

Un produit utilisé en conditions réelles par plus d'une centaine de testeurs, et reconnu par plusieurs programmes d'accompagnement et concours.
