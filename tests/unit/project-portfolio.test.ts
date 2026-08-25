import { describe, expect, it } from 'vitest';
import type { ProjectEntry } from '../../src/entities/project/types';
import {
  getProjectContextGroups,
  getProjectSummaries,
  projectPortfolioPlan,
} from '../../src/entities/project/portfolio';

const project = (
  projectId: string,
  portfolios: string[],
  evidenceContexts: string[] = [],
) =>
  ({
    data: { projectId, portfolios, evidenceContexts },
  }) as ProjectEntry;

describe('project portfolio contract', () => {
  it('defines the two approved portfolios and AI Product Builder contexts', () => {
    expect(projectPortfolioPlan).toEqual({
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
    });
  });

  it('keeps membership, ordering, and identities correct across portfolios', () => {
    const entries = [
      project('neodoctor', ['ai-product-builder', 'soluciones-web']),
      project('fim-plus', ['ai-product-builder', 'soluciones-web']),
      project('nerv', ['ai-product-builder']),
      project('tachyon', ['soluciones-web']),
    ];

    const aiProjects = getProjectSummaries(entries, 'ai-product-builder');
    const webProjects = getProjectSummaries(entries, 'soluciones-web');
    const aiIds = aiProjects.map((entry) => entry.data.projectId);

    expect(aiIds).toEqual(['nerv', 'fim-plus', 'neodoctor']);
    expect(webProjects.map((entry) => entry.data.projectId)).toEqual([
      'fim-plus',
      'neodoctor',
      'tachyon',
    ]);
    expect(new Set(aiIds).size).toBe(aiIds.length);
  });

  it('groups AI Product Builder contexts without duplicating project identities', () => {
    const groups = getProjectContextGroups([
      project('nerv', ['ai-product-builder'], ['construidos-con-ia']),
      project(
        'fim-plus',
        ['ai-product-builder', 'soluciones-web'],
        ['experiencia-de-producto'],
      ),
      project(
        'neodoctor',
        ['ai-product-builder', 'soluciones-web'],
        ['experiencia-de-producto'],
      ),
    ]);

    expect(
      groups.map((group) =>
        group.projects.map((entry) => entry.data.projectId),
      ),
    ).toEqual([['nerv'], ['fim-plus', 'neodoctor']]);
  });
});
