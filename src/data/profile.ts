import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export const profile = {
  name: 'Rui Carvalho',
  email: 'ruimiguel.gcarvalho@gmail.com',
  github: 'https://github.com/justRunz',
  linkedin: 'https://www.linkedin.com/in/rui-carvalho-dev/',
  cv: { fr: '/cv-fr.pdf', en: '/cv-en.pdf' } as L,
  location: 'Paris',
} as const;

// `icon` = simple-icons slug (https://simpleicons.org); omitted when no logo exists.
export type Tech = { name: string; icon?: string };
export const stack: { label: L; items: Tech[] }[] = [
  {
    label: { fr: 'Front', en: 'Front' },
    items: [
      { name: 'React', icon: 'react' }, { name: 'TypeScript', icon: 'typescript' }, { name: 'React Native', icon: 'react' },
      { name: 'TanStack Table', icon: 'tanstack' }, { name: 'Zod', icon: 'zod' }, { name: 'PWA', icon: 'pwa' }, { name: 'Astro', icon: 'astro' },
    ],
  },
  {
    label: { fr: 'Back & Data', en: 'Back & Data' },
    items: [
      { name: 'Node.js', icon: 'nodedotjs' }, { name: 'Express', icon: 'express' }, { name: 'Python', icon: 'python' },
      { name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'DynamoDB' },
      { name: 'Firebase', icon: 'firebase' }, { name: 'Drizzle ORM', icon: 'drizzle' },
    ],
  },
  {
    label: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    items: [
      { name: 'AWS (S3, SES, SNS)' }, { name: 'Docker', icon: 'docker' }, { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'GitHub Actions', icon: 'githubactions' }, { name: 'NGINX', icon: 'nginx' }, { name: 'Cloudflare', icon: 'cloudflare' },
      { name: 'HashiCorp Vault', icon: 'vault' }, { name: 'Vercel', icon: 'vercel' },
    ],
  },
  {
    label: { fr: 'Outils & méthodes', en: 'Tools & methods' },
    items: [
      { name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' }, { name: 'GitLab', icon: 'gitlab' }, { name: 'Vitest', icon: 'vitest' },
      { name: 'Cursor', icon: 'cursor' }, { name: 'Claude Code', icon: 'claude' }, { name: 'Agile / Scrum' }, { name: 'Code reviews' },
    ],
  },
];

export const spokenLanguages: { name: L; level: L }[] = [
  { name: { fr: 'Portugais', en: 'Portuguese' }, level: { fr: 'langue maternelle', en: 'native' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'bilingue', en: 'bilingual' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'B2, TOEIC 905', en: 'B2, TOEIC 905' } },
];

const same = (v: string): L => ({ fr: v, en: v });

export const timeline: { years: string; role: L; place: L; line: L }[] = [
  {
    years: '2023 — 2026',
    role: { fr: 'Développeur full-stack, alternance', en: 'Full-stack developer, work-study' },
    place: same('Helean · Paris'),
    line: {
      fr: 'SaaS de prévision des ventes par IA pour la boulangerie (1 000+ points de vente). Migration JS vers TypeScript, suivi des mails de commande avec AWS SES/SNS/DynamoDB, PWA, tests Vitest.',
      en: 'AI sales-forecasting SaaS for bakeries (1,000+ stores). JS to TypeScript migration, order email tracking with AWS SES/SNS/DynamoDB, PWA, Vitest tests.',
    },
  },
  {
    years: '2024 — 2026',
    role: { fr: 'Cofondateur, développeur full-stack', en: 'Co-founder, full-stack developer' },
    place: same('TakeCare AI'),
    line: {
      fr: 'Projet entrepreneurial incubé à CY Entreprendre, lauréat PROTOT’UP, présenté à VivaTech 2025.',
      en: 'Entrepreneurial project incubated at CY Entreprendre, PROTOT’UP laureate, presented at VivaTech 2025.',
    },
  },
  {
    years: '2022 — 2023',
    role: { fr: 'Développeur full-stack, alternance', en: 'Full-stack developer, work-study' },
    place: same('AMSILABS · Amiens'),
    line: {
      fr: 'Applications mobiles React Native et interfaces React pour des clients variés, APIs Node.js/Express, Firebase Auth et Firestore.',
      en: 'React Native mobile apps and React interfaces for various clients, Node.js/Express APIs, Firebase Auth and Firestore.',
    },
  },
  {
    years: '2024 — 2026',
    role: { fr: 'Manager en Ingénierie Informatique, Bac+5', en: 'IT Engineering Manager, Master’s level' },
    place: same('Coding Factory by ESIEE-IT · Pontoise'),
    line: {
      fr: 'Lead dev et management. Programme Business & Entrepreneuriat International à l’Université Laval, Québec (2026).',
      en: 'Lead dev and management track. International Business & Entrepreneurship program at Université Laval, Québec (2026).',
    },
  },
  {
    years: '2021 — 2024',
    role: { fr: 'Développeur Web & Mobile IA Native, Bac+3', en: 'AI-native Web & Mobile Developer, Bachelor’s level' },
    place: same('Coding Factory by ESIEE-IT · Cergy'),
    line: {
      fr: 'Startup Bootcamp à l’University of San Diego et CSUSM, Californie (2024).',
      en: 'Startup Bootcamp at the University of San Diego and CSUSM, California (2024).',
    },
  },
];
