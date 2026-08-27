import { describe, expect, it } from 'vitest';
import {
  getLocalizedProjectPaths,
  getProjectPath,
  projectCategoryPlan,
} from '../../src/entities/project/types';

describe('project portfolio plan', () => {
  it('preserves the authoritative V1 category membership', () => {
    expect(projectCategoryPlan).toEqual({
      producto: [
        'nerv',
        'grupo-romero',
        'letymind',
        'fim-plus',
        'nutri-h-inventory',
      ],
      web: ['fim-plus', 'nutri-h-ecommerce', 'neodoctor', 'tachyon'],
    });
  });

  it('keeps project paths explicit and localized by entry data', () => {
    const project = { data: { locale: 'es' as const, slug: 'nerv' } };

    expect(getProjectPath(project)).toBe('/proyectos/nerv');
    expect(getLocalizedProjectPaths([project])).toEqual({
      es: '/proyectos/nerv',
    });
  });
});
