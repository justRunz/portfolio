import fr from './fr.json';
import en from './en.json';

export const locales = ['fr', 'en'] as const;
export type Lang = (typeof locales)[number];

const dicts = { fr, en };
export const t = (lang: Lang) => dicts[lang];
