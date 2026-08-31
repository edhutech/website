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
  | 'projectsAiProductBuilder'
  | 'projectsWebSolutions'
  | 'products'
  | 'blog'
  | 'blogArticle'
  | 'about'
  | 'contact';

export type FixedRouteId = Exclude<RouteId, 'blogArticle'>;
export type ServiceDetailRouteId =
  | 'serviceProductBuilding'
  | 'serviceProductAdvisory'
  | 'serviceWebSolutions'
  | 'serviceTraining';
export type ProjectCategoryRouteId =
  'projectsAiProductBuilder' | 'projectsWebSolutions';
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
  products: {
    kind: 'page',
    paths: { es: '/productos' },
    labels: { es: 'Productos', en: 'Products' },
  },
  projectsAiProductBuilder: {
    kind: 'page',
    paths: { es: '/proyectos/ai-product-builder' },
    labels: { es: 'AI Product Builder' },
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
  about: {
    kind: 'page',
    paths: { es: '/sobre-mi', en: '/en/trajectory' },
    labels: { es: 'Sobre mí', en: 'Trajectory' },
  },
  contact: {
    kind: 'page',
    paths: { es: '/contacto', en: '/en/contact' },
    labels: { es: 'Conversemos', en: 'Contact' },
  },
};

export type NavigationItem = {
  id: Exclude<
    FixedRouteId,
    'home' | 'contact' | ServiceDetailRouteId | ProjectCategoryRouteId
  >;
  label: string;
  href: string;
};

export type NavigationGroup = {
  id: 'services' | 'projects';
  label: string;
  items: Array<{
    id: ServiceDetailRouteId | ProjectCategoryRouteId;
    label: string;
    href: string;
  }>;
};

const navigationGroupRouteIds: Record<
  NavigationGroup['id'],
  Array<ServiceDetailRouteId | ProjectCategoryRouteId>
> = {
  services: [
    'serviceProductBuilding',
    'serviceProductAdvisory',
    'serviceWebSolutions',
    'serviceTraining',
  ],
  projects: ['projectsAiProductBuilder', 'projectsWebSolutions'],
};

const navigationRouteIds: NavigationItem['id'][] = [
  'services',
  'projects',
  'products',
  'about',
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

export const getRouteLabel = (routeId: FixedRouteId, locale: Locale): string =>
  routeRegistry[routeId].labels[locale] ?? routeRegistry[routeId].labels.es;

export const getBlogArticlePrefix = (locale: Locale): string =>
  routeRegistry.blogArticle.prefixes[locale];

export const getNavigationItems = (locale: Locale): NavigationItem[] =>
  navigationRouteIds.flatMap((id) => {
    const href = getRoutePath(id, locale);
    return href
      ? [
          {
            id,
            label:
              routeRegistry[id].labels[locale] ?? routeRegistry[id].labels.es,
            href,
          },
        ]
      : [];
  });

export const getNavigationGroups = (locale: Locale): NavigationGroup[] =>
  (Object.keys(navigationGroupRouteIds) as NavigationGroup['id'][])
    .map((id) => ({
      id,
      label: routeRegistry[id].labels[locale] ?? routeRegistry[id].labels.es,
      items: navigationGroupRouteIds[id].flatMap((routeId) => {
        const href = getRoutePath(routeId, locale === 'es' ? 'es' : 'en');
        return href
          ? [
              {
                id: routeId,
                label:
                  routeRegistry[routeId].labels[locale] ??
                  routeRegistry[routeId].labels.es,
                href,
              },
            ]
          : [];
      }),
    }))
    .filter((group) => group.items.length > 0);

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
