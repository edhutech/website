import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { blogSchema } from '@modules/blog/schema';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      projectId: z.string().regex(/^[a-z0-9-]+$/),
      locale: z.literal('es'),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      name: z.string(),
      title: z.string(),
      shortDescription: z.string(),
      metadata: z.string(),
      intro: z.string(),
      projectType: z.string().optional(),
      role: z.string().optional(),
      // Temporary schema compatibility for the restored legacy entity helper.
      categories: z
        .array(z.enum(['producto-ux-ia', 'soluciones-web']))
        .default([]),
      portfolios: z.array(z.enum(['ai-product-builder', 'soluciones-web'])),
      evidenceContexts: z
        .array(z.enum(['construidos-con-ia', 'experiencia-de-producto']))
        .default([]),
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
      logoImage: z
        .discriminatedUnion('kind', [
          z.object({ kind: z.literal('local'), src: image(), alt: z.string() }),
          z.object({
            kind: z.literal('remote'),
            src: z.url(),
            alt: z.string(),
          }),
        ])
        .nullable(),
      previewImage: z
        .discriminatedUnion('kind', [
          z.object({ kind: z.literal('local'), src: image(), alt: z.string() }),
          z.object({
            kind: z.literal('remote'),
            src: z.url(),
            alt: z.string(),
          }),
        ])
        .nullable(),
      heroImage: z
        .discriminatedUnion('kind', [
          z.object({ kind: z.literal('local'), src: image(), alt: z.string() }),
          z.object({
            kind: z.literal('remote'),
            src: z.url(),
            alt: z.string(),
          }),
        ])
        .nullable(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: blogSchema,
});

export const collections = { projects, blog };
