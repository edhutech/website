import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const footerSource = readFileSync(
  new URL('../../src/shared/ui/shell/Footer.astro', import.meta.url),
  'utf8',
);

describe('Footer theme contract', () => {
  it('follows the selected theme by default', () => {
    expect(footerSource).toContain("tone = 'default'");
    expect(footerSource).toContain('background: var(--surface-page)');
    expect(footerSource).toContain('color: var(--text-primary)');
  });

  it('keeps the explicit tone contract available', () => {
    expect(footerSource).toContain("tone?: 'default' | 'inverse'");
    expect(footerSource).toContain(
      "data-tone={tone === 'inverse' ? 'inverse' : undefined}",
    );
  });
});

describe('Footer navigation contract', () => {
  it('uses the approved navigation groups and removes the generic handle', () => {
    expect(footerSource).toContain("'EXPLORA'");
    expect(footerSource).toContain("'CONECTA'");
    expect(footerSource).toContain("getRoutePath('contact', currentLocale)");
    expect(footerSource).toContain("getRoutePath('blog', currentLocale)");
    expect(footerSource).not.toContain('@edhutech');
  });

  it('marks only external profile links with an accessible external indicator', () => {
    expect(footerSource).toContain('profileLinks.github');
    expect(footerSource).toContain('profileLinks.linkedin');
    expect(footerSource).toContain('GitHub <span aria-hidden="true">↗</span>');
    expect(footerSource).toContain(
      'LinkedIn <span aria-hidden="true">↗</span>',
    );
  });

  it('opens external profiles securely and announces new-tab behavior', () => {
    expect(footerSource).toContain('target="_blank"');
    expect(footerSource).toContain('rel="noopener noreferrer"');
    expect(footerSource).toContain('(se abre en una nueva pestaña)');
    expect(footerSource).not.toContain('nofollow');
  });

  it('keeps internal footer destinations free of external-link attributes', () => {
    expect(footerSource).toContain(
      "<a href={getRoutePath('blog', currentLocale)}>{blogLabel}</a>",
    );
    expect(footerSource).toContain(
      "<a href={getRoutePath('contact', currentLocale)}>{contactLabel}</a>",
    );
    expect(footerSource).not.toContain('profileLinks.blog');
  });
});
