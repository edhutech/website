import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  getProduct,
  getProductDetailPath,
  products,
} from '../../src/entities/product/products';
import { getRoutePath } from '../../src/shared/i18n/routes';

const pageSource = readFileSync(
  new URL('../../src/modules/products/ProductsPage.astro', import.meta.url),
  'utf8',
);
const cardSource = readFileSync(
  new URL(
    '../../src/entities/product/ui/ProductCard.astro',
    import.meta.url,
  ),
  'utf8',
);

describe('Products section', () => {
  it('publishes Nerv with the approved product fields', () => {
    expect(products).toHaveLength(1);
    expect(getProduct('nerv')).toMatchObject({
      name: 'Nerv',
      category: 'Developer Tool',
      type: 'Open Source',
      status: 'Activo',
      description:
        'Agent Work Harness local-first para desarrolladores que construyen software con coding agents.',
    });
  });

  it('uses a dedicated product card and catalog route', () => {
    expect(getRoutePath('products', 'es')).toBe('/productos');
    expect(getProductDetailPath('nerv')).toBe('/productos/nerv');
    expect(cardSource).toContain('product-card');
    expect(cardSource).not.toContain('project-card');
    expect(pageSource).toContain('Productos que construyo y mantengo');
    expect(pageSource).toContain('¿Quieres construir algo?');
    expect(pageSource).toContain('getProductDetailPath(product.id)');
  });

  it('keeps product detail copy in the product source', () => {
    const productDetailSource = readFileSync(
      new URL('../../src/modules/products/ProductDetailPage.astro', import.meta.url),
      'utf8',
    );

    expect(getProduct('nerv')?.detail).toBeDefined();
    expect(productDetailSource).not.toContain('Explora Nerv');
  });
});
