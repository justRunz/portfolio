---
title: "Mynt"
summary: "Gestionnaire de collection de pièces euro qui indique où chaque pièce est rangée : classeur, page, emplacement."
year: 2026
stack: ["React", "PWA", "Express", "PostgreSQL", "TypeScript", "pnpm", "Docker"]
role: "Développeur — conception et développement"
repo: "https://github.com/justRunz/mynt"
order: 2
featured: false
---

## Contexte

Les outils de numismatique existants disent quelles pièces on possède, pas où elles sont. Mynt répond à cette question : quel classeur, quelle page, quel trou. C'est un projet personnel, pensé pour une collection de pièces euro de circulation.

## Ce que j'ai construit

Un monorepo pnpm de trois parties : une PWA React, une API Express et un paquet partagé (`packages/core`) qui contient les types, les constantes métier et la logique pure (classeurs, complétude, dénominations, états de conservation).

- Inscription avec confirmation par e-mail, connexion, réinitialisation du mot de passe.
- Gestion des classeurs, de leurs pages et emplacements, avec glisser-déposer des pièces.
- Suivi de la complétude de la collection à partir d'un catalogue.
- Import de données.

## Points techniques

- **Schéma SQL comme source de vérité** : migrations jouées par dbmate, avec politiques de sécurité au niveau des lignes (RLS), rôles et triggers. Le typage côté code n'est qu'une vue ; l'outil ORM n'a jamais le droit d'écrire dans la base.
- **Sessions** : jeton d'accès de quinze minutes gardé en mémoire, cookie de rafraîchissement `httpOnly`, révocation de toutes les sessions à chaque réinitialisation du mot de passe.
- **Hors ligne** : l'app reste consultable sans réseau (service worker et cache TanStack Query persisté en IndexedDB) mais volontairement pas modifiable.
- **Internationalisation** : code en anglais, textes affichés passant par i18n, formats par `Intl`.
- Tests avec Vitest, lint avec oxlint, Mailpit en local pour tester le parcours e-mail complet.
