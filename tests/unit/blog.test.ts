import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  assertUniqueBlogIdentities,
  getBlogArticlePath,
  getBlogArticleLocalizedPaths,
  getBlogPreviewArticlePath,
  getDevelopmentBlogPreviewArticles,
  getDraftSpanishArticles,
  getPublishedSpanishRssItems,
  getPublishedSpanishArticles,
  type BlogEntry,
} from '../../src/modules/blog/blog';
import { blogSchema } from '../../src/modules/blog/schema';
import { getBlogPostingJsonLd } from '../../src/shared/seo/structuredData';

const createEntry = (overrides: Partial<BlogEntry['data']> = {}): BlogEntry =>
  ({
    collection: 'blog',
    id: overrides.slug ?? 'article',
    body: '',
    data: {
      articleId: 'article',
      locale: 'es',
      slug: 'article',
      title: 'Article',
      description: 'Description',
      draft: false,
      publishedAt: new Date('2026-01-01T00:00:00.000Z'),
      ...overrides,
    },
  }) as BlogEntry;

describe('Blog schema', () => {
  it('accepts the minimal published Spanish article shape', () => {
    expect(
      blogSchema.safeParse({
        articleId: 'article',
        locale: 'es',
        slug: 'article',
        title: 'Article',
        description: 'Description',
        publishedAt: '2026-01-01',
        draft: false,
      }).success,
    ).toBe(true);
  });

  it('allows drafts without publication dates', () => {
    expect(
      blogSchema.safeParse({
        articleId: 'draft-article',
        locale: 'es',
        slug: 'draft-article',
        title: 'Draft',
        description: 'Draft description',
        draft: true,
      }).success,
    ).toBe(true);
  });

  it('requires valid Spanish identity fields and publication dates', () => {
    expect(
      blogSchema.safeParse({
        articleId: 'Invalid ID',
        locale: 'en',
        slug: 'Invalid Slug',
        title: 'Article',
        description: 'Description',
        draft: false,
      }).success,
    ).toBe(false);

    expect(
      blogSchema.safeParse({
        articleId: 'published-without-date',
        locale: 'es',
        slug: 'published-without-date',
        title: 'Article',
        description: 'Description',
        draft: false,
      }).success,
    ).toBe(false);
  });
});

describe('Blog entry selection', () => {
  it('excludes drafts and sorts by date then slug', () => {
    const entries = [
      createEntry({ slug: 'zeta', publishedAt: new Date('2026-02-01') }),
      createEntry({ slug: 'alpha', publishedAt: new Date('2026-02-01') }),
      createEntry({ slug: 'draft', draft: true, publishedAt: undefined }),
      createEntry({
        slug: 'unpublished',
        draft: false,
        publishedAt: undefined,
      }),
    ];

    expect(
      getPublishedSpanishArticles(entries).map((entry) => entry.data.slug),
    ).toEqual(['alpha', 'zeta']);
  });

  it('supports an empty published selection', () => {
    expect(getPublishedSpanishArticles([])).toEqual([]);
  });

  it('keeps draft preview content out of published selections', () => {
    const draft = createEntry({
      articleId: 'draft',
      slug: 'draft',
      draft: true,
    });

    expect(getDraftSpanishArticles([draft])).toEqual([draft]);
    expect(getPublishedSpanishArticles([draft])).toEqual([]);
    expect(getDevelopmentBlogPreviewArticles([draft])).toEqual([
      draft,
      draft,
      draft,
      draft,
    ]);
  });

  it('detects duplicate IDs and slugs', () => {
    expect(() =>
      assertUniqueBlogIdentities([
        createEntry({ articleId: 'same', slug: 'first' }),
        createEntry({ articleId: 'same', slug: 'second' }),
      ]),
    ).toThrow('Duplicate Blog articleId');

    expect(() =>
      assertUniqueBlogIdentities([
        createEntry({ articleId: 'first', slug: 'same' }),
        createEntry({ articleId: 'second', slug: 'same' }),
      ]),
    ).toThrow('Duplicate Blog slug');
  });

  it('builds canonical Spanish article paths', () => {
    expect(getBlogArticlePath('my-article')).toBe('/blog/my-article');
    expect(getBlogArticleLocalizedPaths('my-article')).toEqual({
      es: '/blog/my-article',
    });
    expect(getBlogPreviewArticlePath('my-article')).toBe(
      '/blog/preview/my-article',
    );
  });

  it('creates RSS items only for published Spanish articles', () => {
    const items = getPublishedSpanishRssItems([
      createEntry({ articleId: 'published', slug: 'published' }),
      createEntry({
        articleId: 'draft',
        slug: 'draft',
        draft: true,
        publishedAt: undefined,
      }),
    ]);

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      title: 'Article',
      description: 'Description',
      link: '/blog/published',
    });
  });

  it('keeps article metadata Spanish-only and factual', () => {
    const data = getBlogPostingJsonLd({
      canonicalUrl: 'https://edhutech.com/blog/article',
      description: 'Description',
      publishedAt: new Date('2026-01-01T00:00:00.000Z'),
      title: 'Article',
    });

    expect(data).toMatchObject({
      '@type': 'BlogPosting',
      datePublished: '2026-01-01T00:00:00.000Z',
      inLanguage: 'es',
    });
    expect(JSON.stringify(data)).not.toContain('x-default');
    expect(JSON.stringify(data)).not.toContain('/en/blog/');
  });

  it('does not add CMS or Decap dependencies', () => {
    const packageJson = readFileSync(
      new URL('../../package.json', import.meta.url),
      'utf8',
    );

    expect(packageJson).not.toMatch(/decap|cms/i);
  });
});
