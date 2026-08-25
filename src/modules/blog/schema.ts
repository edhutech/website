import { z } from 'astro/zod';

export const blogSchema = z
  .object({
    articleId: z.string().regex(/^[a-z0-9-]+$/),
    locale: z.literal('es'),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  })
  .refine((article) => article.draft || article.publishedAt !== undefined, {
    message: 'Published articles require publishedAt',
    path: ['publishedAt'],
  });
