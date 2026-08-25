import type { ProjectEntry } from './types';

export const canonicalProjectIds = [
  'nerv',
  'grupo-romero',
  'letymind',
  'fim-plus',
  'nutri-h-ecommerce',
  'nutri-h-inventory',
  'neodoctor',
  'tachyon',
] as const;

export const canonicalProjectSlugs = {
  nerv: 'nerv',
  'grupo-romero': 'grupo-romero',
  letymind: 'letymind',
  'fim-plus': 'fim-plus',
  'nutri-h-ecommerce': 'nutri-h',
  'nutri-h-inventory': 'nutri-h-inventory',
  neodoctor: 'neodoctor',
  tachyon: 'tachyon',
} as const;

export const approvedProjectLinks = {
  nerv: 'https://github.com/edhutech/nerv',
  'nutri-h-ecommerce': 'https://nutrih.pe/',
  neodoctor: 'https://neodoctor.pe/',
  tachyon: 'https://tachyonperu.com/',
} as const;

export const getProjectDetailPath = (slug: string): string =>
  `/proyectos/${slug}`;

export const getCanonicalProjectPaths = (): string[] =>
  canonicalProjectIds.map((projectId) =>
    getProjectDetailPath(canonicalProjectSlugs[projectId]),
  );

export const getProjectBySlug = (
  entries: ProjectEntry[],
  slug: string,
): ProjectEntry | undefined =>
  entries.find(
    (entry) => entry.data.locale === 'es' && entry.data.slug === slug,
  );
