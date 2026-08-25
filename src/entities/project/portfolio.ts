import type { ProjectEntry } from './types';

export const projectPortfolios = [
  'ai-product-builder',
  'soluciones-web',
] as const;

export const projectEvidenceContexts = [
  'construidos-con-ia',
  'experiencia-de-producto',
] as const;

export type ProjectPortfolio = (typeof projectPortfolios)[number];
export type ProjectEvidenceContext = (typeof projectEvidenceContexts)[number];

export const projectPortfolioPlan = {
  aiProductBuilder: {
    'construidos-con-ia': ['nerv', 'nutri-h-inventory'],
    'experiencia-de-producto': [
      'letymind',
      'fim-plus',
      'grupo-romero',
      'neodoctor',
    ],
  },
  web: ['fim-plus', 'nutri-h-ecommerce', 'neodoctor', 'tachyon'],
} as const;

const portfolioOrder = {
  'ai-product-builder': [
    ...projectPortfolioPlan.aiProductBuilder['construidos-con-ia'],
    ...projectPortfolioPlan.aiProductBuilder['experiencia-de-producto'],
  ],
  'soluciones-web': projectPortfolioPlan.web,
} as const satisfies Record<ProjectPortfolio, readonly string[]>;

export const getProjectSummaries = (
  entries: ProjectEntry[],
  portfolio?: ProjectPortfolio,
): ProjectEntry[] => {
  const orderedProjectIds: readonly string[] | undefined = portfolio
    ? portfolioOrder[portfolio]
    : undefined;

  return entries
    .filter((entry) => !portfolio || entry.data.portfolios.includes(portfolio))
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

export type ProjectContextGroup = {
  context: ProjectEvidenceContext;
  projects: ProjectEntry[];
};

export const getProjectContextGroups = (
  entries: ProjectEntry[],
): ProjectContextGroup[] =>
  projectEvidenceContexts.map((context) => ({
    context,
    projects: entries.filter((entry) =>
      entry.data.evidenceContexts.includes(context),
    ),
  }));
