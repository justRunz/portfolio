import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    year: z.union([z.number(), z.string()]), // 2026 or a range like "2024 — 2026"
    stack: z.array(z.string()),
    role: z.string(),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    order: z.number(),
    featured: z.boolean(),
    icon: image().optional(),
    // mockups (transparent device renders) sit on a glass panel; screens are raw phone screenshots; browser = website screenshot in a browser frame
    gallery: z.array(z.object({ src: image(), alt: z.string(), screen: z.boolean().default(false), browser: z.boolean().default(false) })).optional(),
  }),
});

export const collections = { projects };
