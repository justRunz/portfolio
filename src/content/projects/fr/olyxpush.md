---
title: "OlyxPush"
summary: "Application mobile de suivi d'entraînement, avec détection de mouvement par montre connectée prévue."
year: 2026
stack: ["React Native", "Expo", "TypeScript", "Express", "Prisma", "PostgreSQL", "pnpm"]
role: "Développeur"
repo: "https://github.com/justRunz/olyxpush"
order: 6
featured: false
---

## Contexte

OlyxPush est une application mobile de suivi de musculation et de progression. C'est un projet personnel en cours, dont l'objectif à terme est d'ajouter la détection de mouvement avec une montre connectée. Cette partie n'est pas encore réalisée.

## Ce que j'ai construit

Un monorepo pnpm avec une application mobile Expo (navigation par onglets) et une API Express, toutes deux en TypeScript, plus des paquets partagés pour les types et les utilitaires.

- Modèle de données pour les modèles de séance, les exercices, les séances réalisées et leurs séries.
- Comptes utilisateurs avec profil, vérification d'e-mail et jetons de rafraîchissement.
- Base PostgreSQL lancée par Docker Compose, accessible via Prisma.

## Points techniques

- **Monorepo** : le code partagé entre mobile et serveur vit dans `packages/`, avec une configuration TypeScript commune.
- **Schéma Prisma** : relations entre modèles de séance, exercices de séance, séances et séries, avec migrations versionnées.
- **Environnement de développement** : scripts pnpm pour démarrer la base, appliquer les migrations, générer le client et lancer serveur et application ensemble.
- Builds mobiles prévus avec EAS.
