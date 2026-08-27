import type { CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;
type PublishedBlogEntry = BlogEntry & {
  data: BlogEntry['data'] & { publishedAt: Date };
};

const compareBlogEntries = (first: BlogEntry, second: BlogEntry): number => {
  const firstDate = first.data.publishedAt?.getTime() ?? 0;
  const secondDate = second.data.publishedAt?.getTime() ?? 0;

  return (
    secondDate - firstDate ||
    first.data.slug.localeCompare(second.data.slug, 'en')
  );
};

export const isPublishedSpanishArticle = (
  entry: BlogEntry,
): entry is PublishedBlogEntry =>
  entry.data.locale === 'es' &&
  !entry.data.draft &&
  entry.data.publishedAt !== undefined;

export const getPublishedSpanishArticles = (
  entries: BlogEntry[],
): PublishedBlogEntry[] =>
  entries.filter(isPublishedSpanishArticle).sort(compareBlogEntries);

export const getDraftSpanishArticles = (entries: BlogEntry[]): BlogEntry[] =>
  entries.filter((entry) => entry.data.locale === 'es' && entry.data.draft);

export const getDevelopmentBlogPreviewArticles = (
  entries: BlogEntry[],
  count = 4,
): BlogEntry[] => {
  const draft = getDraftSpanishArticles(entries)[0];
  return draft ? Array.from({ length: count }, () => draft) : [];
};

export const assertUniqueBlogIdentities = (entries: BlogEntry[]): void => {
  const articleIds = new Set<string>();
  const slugs = new Set<string>();

  for (const entry of entries) {
    if (articleIds.has(entry.data.articleId)) {
      throw new Error(`Duplicate Blog articleId: ${entry.data.articleId}`);
    }

    if (slugs.has(entry.data.slug)) {
      throw new Error(`Duplicate Blog slug: ${entry.data.slug}`);
    }

    articleIds.add(entry.data.articleId);
    slugs.add(entry.data.slug);
  }
};

export const getBlogArticlePath = (slug: string): string => `/blog/${slug}`;

export const getBlogPreviewArticlePath = (slug: string): string =>
  `/blog/preview/${slug}`;

export const getBlogArticleLocalizedPaths = (slug: string): { es: string } => ({
  es: getBlogArticlePath(slug),
});

export type BlogRssItem = {
  title: string;
  description: string;
  pubDate: Date;
  link: string;
};

export const getPublishedSpanishRssItems = (
  entries: BlogEntry[],
): BlogRssItem[] =>
  getPublishedSpanishArticles(entries).map((article) => ({
    title: article.data.title,
    description: article.data.description,
    pubDate: article.data.publishedAt,
    link: getBlogArticlePath(article.data.slug),
  }));
