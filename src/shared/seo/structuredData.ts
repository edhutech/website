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
