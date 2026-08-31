export type JsonLdPrimitive = string | number | boolean | null;

export type JsonLdValue =
  JsonLdPrimitive | JsonLdValue[] | { [key: string]: JsonLdValue };

export type JsonLdObject = {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: JsonLdValue;
};

const personName = 'Edhú Nuñez';

export const serializeJsonLd = (data: JsonLdObject): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export const getWebsiteJsonLd = (site: URL, locale: string): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Edhutech',
  url: site.href,
  inLanguage: locale,
});

export const getPersonJsonLd = (): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personName,
  jobTitle: 'AI Product Builder',
});

export const getProfilePageJsonLd = ({
  name = 'Sobre mí',
  description,
  url,
}: {
  name?: string;
  description: string;
  url: string;
}): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name,
  url,
  mainEntity: {
    '@type': 'Person',
    name: personName,
    jobTitle: 'AI Product Builder',
    description,
  },
});

export const getPersonName = (): string => personName;

export const getServiceJsonLd = ({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url,
  provider: {
    '@type': 'Person',
    name: 'Edhú Nuñez',
  },
});

export const getBreadcrumbListJsonLd = (
  items: Array<{ name: string; url: string }>,
): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const getBlogJsonLd = ({
  url,
  inLanguage,
}: {
  url: string;
  inLanguage: string;
}): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Blog',
  url,
  inLanguage,
});

export const getBlogPostingJsonLd = ({
  canonicalUrl,
  description,
  publishedAt,
  title,
  updatedAt,
}: {
  canonicalUrl: string;
  description: string;
  publishedAt: Date;
  title: string;
  updatedAt?: Date;
}): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description,
  datePublished: publishedAt.toISOString(),
  ...(updatedAt ? { dateModified: updatedAt.toISOString() } : {}),
  inLanguage: 'es',
  mainEntityOfPage: canonicalUrl,
  author: {
    '@type': 'Person',
    name: getPersonName(),
  },
});
