import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    projectId: z.string().regex(/^[a-z0-9-]+$/),
    locale: z.literal('es'),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    title: z.string(),
    shortDescription: z.string(),
    metadata: z.string(),
    categories: z.array(z.enum(['producto-ux-ia', 'soluciones-web'])),
    featured: z.boolean().default(false),
    homeSelected: z.boolean().default(false),
    homeOrder: z.number().int().positive().optional(),
    clientLabel: z.string().optional(),
    relatedServices: z.array(
      z.enum([
        'serviceProductBuilding',
        'serviceProductAdvisory',
        'serviceWebSolutions',
      ]),
    ),
    externalLink: z.url().optional(),
  }),
});

export const collections = { projects };
