---
title: "OlyxPush"
summary: "Mobile workout tracking app, with smartwatch motion detection planned."
year: 2026
stack: ["React Native", "Expo", "TypeScript", "Express", "Prisma", "PostgreSQL", "pnpm"]
role: "Developer"
repo: "https://github.com/justRunz/olyxpush"
order: 6
featured: false
---

## Context

OlyxPush is a mobile app for tracking strength workouts and progress. It is an ongoing personal project, and the longer-term goal is to add motion detection using a smartwatch. That part has not been built yet.

## What I built

A pnpm monorepo with an Expo mobile app (tab navigation) and an Express API, both in TypeScript, plus shared packages for types and utilities.

- A data model covering workout templates, exercises, completed sessions and their sets.
- User accounts with profiles, email verification and refresh tokens.
- A PostgreSQL database started through Docker Compose and accessed with Prisma.

## Technical highlights

- **Monorepo**: code shared between mobile and server lives in `packages/`, with a common TypeScript configuration.
- **Prisma schema**: relations between workout templates, session exercises, sessions and sets, with versioned migrations.
- **Developer experience**: pnpm scripts to start the database, apply migrations, generate the client and run server and app together.
- Mobile builds planned through EAS.
