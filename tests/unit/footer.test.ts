import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const footerSource = readFileSync(
  new URL('../../src/shared/ui/Footer.astro', import.meta.url),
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
