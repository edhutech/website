export type JsonLdPrimitive = string | number | boolean | null;

export type JsonLdValue =
  JsonLdPrimitive | JsonLdValue[] | { [key: string]: JsonLdValue };

export type JsonLdObject = {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: JsonLdValue;
};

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
  name: 'Edhú Nuñez',
  jobTitle: 'AI Product Builder',
});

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
