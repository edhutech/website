import { describe, expect, it } from 'vitest';
import {
  getCanonicalUrl,
  getCanonicalUrlFromPath,
  getLocalizedUrls,
  getOpenGraphTags,
  getRouteHreflangLinks,
} from '../../src/shared/seo/metadata';
import {
  getPersonJsonLd,
  getWebsiteJsonLd,
  serializeJsonLd,
} from '../../src/shared/seo/structuredData';

const site = new URL('https://edhutech.com');

describe('SEO helpers', () => {
  it('resolves canonical URLs from semantic route data', () => {
    expect(getCanonicalUrl('home', 'es', site)).toBe('https://edhutech.com/');
    expect(getCanonicalUrl('services', 'en', site)).toBe(
      'https://edhutech.com/en/services',
    );
  });

  it('resolves canonical URLs from content-driven paths', () => {
    expect(getCanonicalUrlFromPath('/proyectos/nerv', site)).toBe(
      'https://edhutech.com/proyectos/nerv',
    );
  });

  it('creates reciprocal hreflang links only for supplied counterparts', () => {
    expect(getRouteHreflangLinks('blog', site)).toEqual([
      { hreflang: 'es', href: 'https://edhutech.com/blog' },
      { hreflang: 'en', href: 'https://edhutech.com/en/blog' },
    ]);
    expect(
      getLocalizedUrls({ es: '/blog/example' }, site),
    ).toEqual([{ hreflang: 'es', href: 'https://edhutech.com/blog/example' }]);
  });

  it('creates website Open Graph defaults without an image claim', () => {
    expect(
      getOpenGraphTags({
        title: 'Edhutech',
        canonicalUrl: 'https://edhutech.com/',
      }),
    ).toEqual([
      { property: 'og:title', content: 'Edhutech' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://edhutech.com/' },
      { property: 'og:site_name', content: 'Edhutech' },
    ]);
  });
});

describe('JSON-LD foundation', () => {
  it('emits only the supported current WebSite schema', () => {
    const data = getWebsiteJsonLd(site, 'es');
    const serialized = serializeJsonLd(data);

    expect(data['@type']).toBe('WebSite');
    expect(serialized).not.toContain('Organization');
    expect(serialized).not.toContain('Person');
  });

  it('supports visible Edhú Nuñez Person data for the Spanish Home', () => {
    const data = getPersonJsonLd();

    expect(data).toMatchObject({
      '@type': 'Person',
      name: 'Edhú Nuñez',
      jobTitle: 'AI Product Builder',
    });
    expect(serializeJsonLd(data)).not.toContain('Organization');
  });

  it('escapes HTML-sensitive JSON-LD content', () => {
    const data = getWebsiteJsonLd(site, '<script>');

    expect(serializeJsonLd(data)).not.toContain('<script>');
  });
});
