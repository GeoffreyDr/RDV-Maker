import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string(),
    category: z.enum(['RDV Maker', 'CRM et suivi', 'Rendez-vous', 'Automatisation et IA', 'Vendre en ligne', 'Réputation']),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tldr: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    features: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    icon: z.string().default('book'),
    cover: z.string().default('booking'),
    order: z.number().default(99),
  }),
});

export const collections = { blog };
