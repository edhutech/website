export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export type RouteId =
  | 'home'
  | 'services'
  | 'projects'
  | 'blog'
  | 'blogArticle'
  | 'trajectory'
  | 'contact';

export type FixedRouteId = Exclude<RouteId, 'blogArticle'>;

type FixedRoute = {
  kind: 'page';
  paths: Record<Locale, string>;
  labels: Record<Locale, string>;
};

type BlogArticleRoute = {
  kind: 'blog-article';
  prefixes: Record<Locale, string>;
};

export const routeRegistry: Record<FixedRouteId, FixedRoute> & {
  blogArticle: BlogArticleRoute;
} = {
  home: {
    kind: 'page',
    paths: { es: '/', en: '/en/' },
    labels: { es: 'Inicio', en: 'Home' },
  },
  services: {
    kind: 'page',
    paths: { es: '/servicios', en: '/en/services' },
    labels: { es: 'Servicios', en: 'Services' },
  },
  projects: {
    kind: 'page',
    paths: { es: '/proyectos', en: '/en/projects' },
    labels: { es: 'Proyectos', en: 'Projects' },
  },
  blog: {
    kind: 'page',
    paths: { es: '/blog', en: '/en/blog' },
    labels: { es: 'Blog', en: 'Blog' },
  },
  blogArticle: {
    kind: 'blog-article',
    prefixes: { es: '/blog/', en: '/en/blog/' },
  },
  trajectory: {
    kind: 'page',
    paths: { es: '/trayectoria', en: '/en/trajectory' },
    labels: { es: 'Trayectoria', en: 'Trajectory' },
  },
  contact: {
    kind: 'page',
    paths: { es: '/contacto', en: '/en/contact' },
    labels: { es: 'Conversemos', en: 'Contact' },
  },
};

export type NavigationItem = {
  id: Exclude<FixedRouteId, 'home' | 'contact'>;
  label: string;
  href: string;
};

const navigationRouteIds: NavigationItem['id'][] = [
  'services',
  'projects',
  'blog',
  'trajectory',
];

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);

export const getRoutePath = (routeId: FixedRouteId, locale: Locale): string =>
  routeRegistry[routeId].paths[locale];

export const getBlogArticlePrefix = (locale: Locale): string =>
  routeRegistry.blogArticle.prefixes[locale];

export const getNavigationItems = (locale: Locale): NavigationItem[] =>
  navigationRouteIds.map((id) => ({
    id,
    label: routeRegistry[id].labels[locale],
    href: getRoutePath(id, locale),
  }));

export const getRouteIdFromPath = (
  path: string,
  locale: Locale,
): FixedRouteId | undefined => {
  const routeId = (Object.keys(routeRegistry) as RouteId[]).find((id) => {
    if (id === 'blogArticle') return false;
    return routeRegistry[id].paths[locale] === path;
  });

  return routeId as FixedRouteId | undefined;
};
