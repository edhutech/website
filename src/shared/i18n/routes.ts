export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export type RouteId =
  | 'home'
  | 'services'
  | 'serviceProductBuilding'
  | 'serviceProductAdvisory'
  | 'serviceWebSolutions'
  | 'serviceTraining'
  | 'projects'
  | 'projectsProductUxAi'
  | 'projectsWebSolutions'
  | 'blog'
  | 'blogArticle'
  | 'trajectory'
  | 'contact';

export type FixedRouteId = Exclude<RouteId, 'blogArticle'>;
export type ServiceDetailRouteId =
  | 'serviceProductBuilding'
  | 'serviceProductAdvisory'
  | 'serviceWebSolutions'
  | 'serviceTraining';
export type ProjectCategoryRouteId =
  'projectsProductUxAi' | 'projectsWebSolutions';
export type PairedRouteId = Exclude<
  FixedRouteId,
  ServiceDetailRouteId | ProjectCategoryRouteId
>;

type FixedRoute = {
  kind: 'page';
  paths: Partial<Record<Locale, string>> & { es: string };
  labels: Partial<Record<Locale, string>> & { es: string };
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
  serviceProductBuilding: {
    kind: 'page',
    paths: { es: '/servicios/construccion-productos' },
    labels: { es: 'Construcción de productos' },
  },
  serviceProductAdvisory: {
    kind: 'page',
    paths: { es: '/servicios/acompanamiento-producto' },
    labels: { es: 'Acompañamiento de producto' },
  },
  serviceWebSolutions: {
    kind: 'page',
    paths: { es: '/servicios/soluciones-web' },
    labels: { es: 'Soluciones web' },
  },
  serviceTraining: {
    kind: 'page',
    paths: { es: '/servicios/formacion' },
    labels: { es: 'Formación' },
  },
  projects: {
    kind: 'page',
    paths: { es: '/proyectos', en: '/en/projects' },
    labels: { es: 'Proyectos', en: 'Projects' },
  },
  projectsProductUxAi: {
    kind: 'page',
    paths: { es: '/proyectos/producto-ux-ia' },
    labels: { es: 'Producto, UX e IA' },
  },
  projectsWebSolutions: {
    kind: 'page',
    paths: { es: '/proyectos/soluciones-web' },
    labels: { es: 'Soluciones web' },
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
  id: Exclude<PairedRouteId, 'home' | 'contact'>;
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

export function getRoutePath(routeId: PairedRouteId, locale: Locale): string;
export function getRoutePath(
  routeId: ServiceDetailRouteId,
  locale: 'es',
): string;
export function getRoutePath(
  routeId: ServiceDetailRouteId,
  locale: 'en',
): undefined;
export function getRoutePath(
  routeId: ProjectCategoryRouteId,
  locale: 'es',
): string;
export function getRoutePath(
  routeId: ProjectCategoryRouteId,
  locale: 'en',
): undefined;
export function getRoutePath(
  routeId: FixedRouteId,
  locale: Locale,
): string | undefined;
export function getRoutePath(
  routeId: FixedRouteId,
  locale: Locale,
): string | undefined {
  return routeRegistry[routeId].paths[locale];
}

export const getBlogArticlePrefix = (locale: Locale): string =>
  routeRegistry.blogArticle.prefixes[locale];

export const getNavigationItems = (locale: Locale): NavigationItem[] =>
  navigationRouteIds.map((id) => ({
    id,
    label: routeRegistry[id].labels[locale] ?? routeRegistry[id].labels.es,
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
