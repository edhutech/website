import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  catalogNavigation,
  catalogNonNavigationDestinations,
  catalogDestinationViewMap,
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
    expect(getCatalogViewId('card-anatomy')).toBe('primitives');
  });

  it('falls back safely for unknown hashes', () => {
    expect(getCatalogViewId('not-a-catalog-entry')).toBe('overview');
    expect(isCatalogDestination('not-a-catalog-entry')).toBe(false);
    expect(isCatalogView('overview')).toBe(true);
    expect(isCatalogView('product-card')).toBe(false);
  });

  it('recognizes every canonical destination category', () => {
    expect(isCatalogDestination('overview')).toBe(true);
    expect(isCatalogDestination('building-ui')).toBe(true);
    expect(isCatalogDestination('button')).toBe(true);
    expect(isCatalogDestination('product-card')).toBe(true);
    expect(isCatalogDestination('card-anatomy')).toBe(true);
    expect(isCatalogDestination('equal-height')).toBe(true);
  });

  it('contains unique navigation IDs', () => {
    const groupIds = catalogNavigation.map((section) => section.id);
    const viewIds = catalogViewIds;
    const destinationIds = [
      ...catalogNavigation.flatMap((section) =>
        section.items.map((item) => item.id),
      ),
      ...catalogNonNavigationDestinations.map((destination) => destination.id),
    ];
    expect(new Set(groupIds).size).toBe(groupIds.length);
    expect(new Set(viewIds).size).toBe(viewIds.length);
    expect(new Set(destinationIds).size).toBe(destinationIds.length);
    expect(catalogDestinationViewMap['card-anatomy']).toBe('primitives');
  });

  it('classifies every static internal catalog hash', () => {
    const catalog = readFileSync(
      new URL(
        '../../src/modules/ui-catalog/UiCatalogPage.astro',
        import.meta.url,
      ),
      'utf8',
    );
    const hashes = [...catalog.matchAll(/href="#([^" ]+)"/g)].map(
      (match) => match[1],
    );

    expect(hashes.every((hash) => hash in catalogDestinationViewMap)).toBe(
      true,
    );
  });
});
