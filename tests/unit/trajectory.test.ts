import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getRoutePath } from '../../src/shared/i18n/routes';
import { getProfilePageJsonLd } from '../../src/shared/seo/structuredData';

const pageSource = readFileSync(
  new URL('../../src/modules/about/AboutPage.astro', import.meta.url),
  'utf8',
);

describe('Spanish trajectory page', () => {
  it('uses the approved editorial sections and content', () => {
    expect(pageSource).toContain('Producto, tecnología y negocio en un mismo recorrido.');
    expect(pageSource).toContain('De las ideas a productos funcionales');
    expect(pageSource).toContain('Compartir y acompañar también es parte de mi práctica');
    expect(pageSource).toContain('Hitos que han marcado el recorrido');
    expect(pageSource).toContain('Primer peruano reconocido como Bricks Builder Expert.');
    expect(pageSource).not.toContain('timeline');
  });

  it('keeps the approved project CTA route', () => {
    expect(getRoutePath('projects', 'es')).toBe('/proyectos');
    expect(pageSource).toContain("getRoutePath('projects', 'es')");
  });

  it('emits factual ProfilePage data for the visible identity', () => {
    const data = getProfilePageJsonLd({
      description: 'Approved trajectory introduction.',
      url: 'https://edhutech.com/sobre-mi',
    });

    expect(data['@type']).toBe('ProfilePage');
    expect(data.name).toBe('Sobre mí');
    expect(data.mainEntity).toMatchObject({
      '@type': 'Person',
      name: 'Edhú Nuñez',
      jobTitle: 'AI Product Builder',
    });
  });
});
