import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  assertUniqueBlogIdentities,
  getPublishedSpanishRssItems,
} from '@modules/blog/blog';

export const GET: APIRoute = async (context) => {
  const entries = await getCollection('blog');
  assertUniqueBlogIdentities(entries);

  return rss({
    title: 'Edhutech',
    description: '',
    site: context.site ?? new URL('https://edhutech.com'),
    items: getPublishedSpanishRssItems(entries),
  });
};
