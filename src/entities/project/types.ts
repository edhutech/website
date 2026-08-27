import type { CollectionEntry } from 'astro:content';
import type { Locale } from '@shared/i18n/routes';

export const projectCategories = ['producto-ux-ia', 'soluciones-web'] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectEntry = CollectionEntry<'projects'>;
export type ProjectSummary = ProjectEntry['data'];

const projectPathPrefixes: Record<Locale, string> = {
  es: '/proyectos/',
  en: '/en/projects/',
};

export const projectCategoryPlan = {
  producto: [
    'nerv',
    'grupo-romero',
    'letymind',
    'fim-plus',
    'nutri-h-inventory',
  ],
  web: ['fim-plus', 'nutri-h-ecommerce', 'neodoctor', 'tachyon'],
} as const;

export const getProjectSummaries = (
  entries: ProjectEntry[],
  category?: ProjectCategory,
): ProjectEntry[] => {
  const categoryOrder = category
    ? category === 'producto-ux-ia'
      ? projectCategoryPlan.producto
      : projectCategoryPlan.web
    : undefined;
  const orderedProjectIds = categoryOrder as readonly string[] | undefined;

  return entries
    .filter((entry) => !category || entry.data.categories.includes(category))
    .sort((first, second) => {
      if (orderedProjectIds) {
        return (
          orderedProjectIds.indexOf(first.data.projectId) -
          orderedProjectIds.indexOf(second.data.projectId)
        );
      }

      if (first.data.featured !== second.data.featured) {
        return first.data.featured ? -1 : 1;
      }

      return first.data.title.localeCompare(second.data.title, 'es');
    });
};

export const getHomeProjects = (entries: ProjectEntry[]): ProjectEntry[] =>
  entries
    .filter((entry) => entry.data.homeSelected)
    .sort(
      (first, second) =>
        (first.data.homeOrder ?? Number.MAX_SAFE_INTEGER) -
        (second.data.homeOrder ?? Number.MAX_SAFE_INTEGER),
    );

export const getProjectPath = (project: {
  data: { locale: Locale; slug: string };
}): string => `${projectPathPrefixes[project.data.locale]}${project.data.slug}`;

export const getLocalizedProjectPaths = (
  projects: Array<{ data: { locale: Locale; slug: string } }>,
): Partial<Record<Locale, string>> =>
  Object.fromEntries(
    projects.map((project) => [project.data.locale, getProjectPath(project)]),
  ) as Partial<Record<Locale, string>>;
