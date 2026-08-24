import {
  getRoutePath,
  routeRegistry,
  type FixedRouteId,
  type Locale,
} from '../i18n/routes';

export type LocalizedPaths = Partial<Record<Locale, string>>;

export type HreflangLink = {
  hreflang: Locale;
  href: string;
};

export type OpenGraphTag = {
  property: string;
  content: string;
};

export const getCanonicalUrl = (
  routeId: FixedRouteId,
  locale: Locale,
  site: URL,
): string | undefined => {
  const path = getRoutePath(routeId, locale);
  return path ? new URL(path, site).href : undefined;
};

export const getCanonicalUrlFromPath = (path: string, site: URL): string =>
  new URL(path, site).href;

export const getLocalizedUrls = (
  paths: LocalizedPaths,
  site: URL,
): HreflangLink[] =>
  (Object.entries(paths) as [Locale, string][])
    .filter(([, path]) => path.length > 0)
    .map(([hreflang, path]) => ({
      hreflang,
      href: new URL(path, site).href,
    }));

export const getRouteHreflangLinks = (
  routeId: FixedRouteId,
  site: URL,
): HreflangLink[] => getLocalizedUrls(routeRegistry[routeId].paths, site);

export const getOpenGraphTags = ({
  title,
  description,
  canonicalUrl,
}: {
  title: string;
  description?: string;
  canonicalUrl: string;
}): OpenGraphTag[] => [
  { property: 'og:title', content: title },
  { property: 'og:type', content: 'website' },
  { property: 'og:url', content: canonicalUrl },
  { property: 'og:site_name', content: 'Edhutech' },
  ...(description
    ? [{ property: 'og:description', content: description }]
    : []),
];
