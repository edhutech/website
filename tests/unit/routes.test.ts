import { describe, expect, it } from 'vitest';
import {
  getBlogArticlePrefix,
  getNavigationGroups,
  getNavigationItems,
  getRouteIdFromPath,
  getRoutePath,
  routeRegistry,
} from '../../src/shared/i18n/routes';

describe('semantic route registry', () => {
  it('keeps Spanish unprefixed and English under /en/', () => {
    expect(getRoutePath('home', 'es')).toBe('/');
    expect(getRoutePath('services', 'es')).toBe('/servicios');
    expect(getRoutePath('home', 'en')).toBe('/en/');
    expect(getRoutePath('services', 'en')).toBe('/en/services');
  });

  it('resolves fixed routes by explicit localized path', () => {
    expect(getRouteIdFromPath('/blog', 'es')).toBe('blog');
    expect(getRouteIdFromPath('/en/blog', 'en')).toBe('blog');
    expect(getRouteIdFromPath('/en/services', 'en')).toBe('services');
  });

  it('represents Spanish-only service detail routes without English paths', () => {
    expect(getRoutePath('serviceProductBuilding', 'es')).toBe(
      '/servicios/construccion-productos',
    );
    expect(getRoutePath('serviceProductAdvisory', 'es')).toBe(
      '/servicios/acompanamiento-producto',
    );
    expect(getRoutePath('serviceWebSolutions', 'es')).toBe(
      '/servicios/soluciones-web',
    );
    expect(getRoutePath('serviceTraining', 'es')).toBe('/servicios/formacion');
    expect(routeRegistry.serviceProductBuilding.paths.en).toBeUndefined();
    expect(routeRegistry.serviceTraining.paths.en).toBeUndefined();
  });

  it('represents Spanish-only project portfolio routes without English paths', () => {
    expect(getRoutePath('projectsAiProductBuilder', 'es')).toBe(
      '/proyectos/ai-product-builder',
    );
    expect(getRoutePath('projectsWebSolutions', 'es')).toBe(
      '/proyectos/soluciones-web',
    );
    expect(routeRegistry.projectsAiProductBuilder.paths.en).toBeUndefined();
    expect(routeRegistry.projectsWebSolutions.paths.en).toBeUndefined();
  });

  it('represents Blog articles as a routing contract without article data', () => {
    expect(routeRegistry.blogArticle.kind).toBe('blog-article');
    expect(getBlogArticlePrefix('es')).toBe('/blog/');
    expect(getBlogArticlePrefix('en')).toBe('/en/blog/');
  });

  it('provides localized navigation paths directly from the registry', () => {
    expect(getNavigationItems('es').map((item) => item.href)).toEqual([
      '/servicios',
      '/proyectos',
      '/blog',
      '/trayectoria',
    ]);
    expect(getNavigationItems('en').map((item) => item.href)).toEqual([
      '/en/services',
      '/en/projects',
      '/en/blog',
      '/en/trajectory',
    ]);
  });

  it('provides direct destinations through primary navigation groups', () => {
    expect(getNavigationGroups('es')).toEqual([
      {
        id: 'services',
        label: 'Servicios',
        items: [
          {
            id: 'serviceProductBuilding',
            label: 'Construcción de productos',
            href: '/servicios/construccion-productos',
          },
          {
            id: 'serviceProductAdvisory',
            label: 'Acompañamiento de producto',
            href: '/servicios/acompanamiento-producto',
          },
          {
            id: 'serviceWebSolutions',
            label: 'Soluciones web',
            href: '/servicios/soluciones-web',
          },
          {
            id: 'serviceTraining',
            label: 'Formación',
            href: '/servicios/formacion',
          },
        ],
      },
      {
        id: 'projects',
        label: 'Proyectos',
        items: [
          {
            id: 'projectsAiProductBuilder',
            label: 'AI Product Builder',
            href: '/proyectos/ai-product-builder',
          },
          {
            id: 'projectsWebSolutions',
            label: 'Soluciones web',
            href: '/proyectos/soluciones-web',
          },
        ],
      },
    ]);
  });

  it('omits groups without localized destinations instead of creating placeholders', () => {
    expect(getNavigationGroups('en')).toEqual([]);
    expect(
      getNavigationGroups('en').flatMap((group) =>
        group.items.map((item) => item.href),
      ),
    ).not.toContain('#');
  });
});
