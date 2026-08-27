import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  approvedProjectLinks,
  canonicalProjectIds,
  canonicalProjectSlugs,
  getCanonicalProjectPaths,
  getProjectDetailMedia,
  getProjectDetailPath,
  getProjectsByIds,
} from '../../src/entities/project/cases';
import type { ProjectEntry } from '../../src/entities/project/types';
import type { CanonicalProjectId } from '../../src/entities/project/cases';
import { projectPortfolioPlan } from '../../src/entities/project/portfolio';

const projectFiles = {
  nerv: 'nerv.md',
  'grupo-romero': 'grupo-romero.md',
  letymind: 'letymind.md',
  'fim-plus': 'fim-plus.md',
  'nutri-h-ecommerce': 'nutri-h.md',
  'nutri-h-inventory': 'nutri-h-inventory.md',
  neodoctor: 'neodoctor.md',
  tachyon: 'tachyon.md',
} as const;

const readProject = (projectId: keyof typeof projectFiles): string =>
  readFileSync(
    new URL(`../../src/content/projects/es/${projectFiles[projectId]}`, import.meta.url),
    'utf8',
  );

const frontmatter = (content: string, field: string): string => {
  const match = content.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  if (!match) throw new Error(`Missing ${field}`);
  return match[1].trim();
};

describe('approved Spanish project cases', () => {
  it('contains exactly the eight canonical identities with no MIG', () => {
    expect(canonicalProjectIds).toHaveLength(8);
    expect(new Set(canonicalProjectIds).size).toBe(8);
    expect(canonicalProjectIds).not.toContain('mig');
    expect(Object.keys(projectFiles).sort()).toEqual(
      [...canonicalProjectIds].sort(),
    );
  });

  it('resolves typed project references in requested order', () => {
    const entries = canonicalProjectIds.map((projectId) => ({
      data: {
        projectId,
        heroImage: undefined,
        previewImage: undefined,
      },
    })) as unknown as ProjectEntry[];

    expect(getProjectsByIds(entries, ['neodoctor', 'nerv']).map((entry) => entry.data.projectId)).toEqual([
      'neodoctor',
      'nerv',
    ]);
    expect(() =>
      getProjectsByIds(entries, ['unknown-project' as CanonicalProjectId]),
    ).toThrow('Missing canonical project: unknown-project');
  });

  it('uses hero media before preview media and tolerates absent media', () => {
    const previewImage = { kind: 'remote', src: 'https://example.com/preview.jpg', alt: 'Preview' } as const;
    const heroImage = { kind: 'remote', src: 'https://example.com/hero.jpg', alt: 'Hero' } as const;
    const project = {
      data: { heroImage, previewImage },
    } as unknown as ProjectEntry;
    const withoutMedia = { data: {} } as unknown as ProjectEntry;

    expect(getProjectDetailMedia(project)).toBe(heroImage);
    expect(getProjectDetailMedia({ data: { previewImage } } as unknown as ProjectEntry)).toBe(previewImage);
    expect(getProjectDetailMedia(withoutMedia)).toBeUndefined();
  });

  it('keeps approved IDs and slugs represented by real collection files', () => {
    for (const projectId of canonicalProjectIds) {
      const content = readProject(projectId);
      expect(frontmatter(content, 'projectId')).toBe(projectId);
      expect(frontmatter(content, 'slug')).toBe(canonicalProjectSlugs[projectId]);
    }
  });

  it('preserves the exact two-portfolio membership and singular shared cases', () => {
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
    expect(
      projectPortfolioPlan.web.filter((projectId) => projectId === 'fim-plus'),
    ).toHaveLength(1);
    expect(
      projectPortfolioPlan.web.filter((projectId) => projectId === 'neodoctor'),
    ).toHaveLength(1);
  });

  it('generates all canonical detail paths', () => {
    expect(getCanonicalProjectPaths()).toEqual(
      canonicalProjectIds.map((id) => getProjectDetailPath(canonicalProjectSlugs[id])),
    );
    expect(getCanonicalProjectPaths()).not.toContain(
      '/proyectos/producto-ux-ia',
    );
  });

  it('allows only the approved public links and keeps inventory private', () => {
    expect(approvedProjectLinks).toEqual({
      nerv: 'https://github.com/edhutech/nerv',
      'nutri-h-ecommerce': 'https://nutrih.pe/',
      neodoctor: 'https://neodoctor.pe/',
      tachyon: 'https://tachyonperu.com/',
    });
    expect(readProject('nutri-h-inventory')).not.toMatch(/https?:\/\//);
  });
});
