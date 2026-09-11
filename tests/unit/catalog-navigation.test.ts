import { describe, expect, it } from 'vitest';
import {
  catalogNavigation,
  catalogViewIds,
  getCatalogViewId,
  isCatalogDestination,
  isCatalogView,
} from '../../src/modules/ui-catalog/catalogNavigation';

describe('UI catalog navigation', () => {
  it('defines the canonical handbook views once', () => {
    expect(catalogViewIds).toEqual([
      'overview',
      'building-ui',
      'foundations',
      'primitives',
      'layout',
      'shared-compositions',
      'patterns',
      'shell',
      'domain',
      'modules',
      'contexts',
    ]);
    expect(isCatalogView('overview')).toBe(true);
    expect(isCatalogView('building-ui')).toBe(true);
    expect(isCatalogView('domain')).toBe(true);
    expect(isCatalogView('product-card')).toBe(false);
  });

  it('resolves component destinations to their parent view', () => {
    expect(getCatalogViewId('button')).toBe('primitives');
    expect(getCatalogViewId('product-card')).toBe('domain');
    expect(getCatalogViewId('offer-card')).toBe('modules');
    expect(getCatalogViewId('domain')).toBe('domain');
    expect(getCatalogViewId('building-ui')).toBe('building-ui');
  });

  it('falls back safely for unknown hashes', () => {
    expect(getCatalogViewId('not-a-catalog-entry')).toBe('overview');
    expect(isCatalogDestination('not-a-catalog-entry')).toBe(false);
    expect(isCatalogView('overview')).toBe(true);
    expect(isCatalogView('product-card')).toBe(false);
  });

  it('contains unique navigation IDs', () => {
    const ids = catalogNavigation.flatMap((section) => [
      section.id,
      ...section.items.map((item) => item.id),
    ]);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
