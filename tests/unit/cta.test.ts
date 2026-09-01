import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const ctaSource = readFileSync(
  new URL('../../src/shared/ui/CTASection.astro', import.meta.url),
  'utf8',
);

describe('CTA artwork layout contract', () => {
  it('keeps artwork in an independent responsive grid column', () => {
    expect(ctaSource).toContain(
      'grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);',
    );
    expect(ctaSource).toContain('object-fit: contain;');
    expect(ctaSource).toContain('width: 110%;');
    expect(ctaSource).toContain(".cta-section[data-tone='inverse']");
    expect(ctaSource).toContain('width: 120%;');
    expect(ctaSource).toContain('overflow: visible;');
    expect(ctaSource).toContain('grid-template-columns: 1fr;');
    expect(ctaSource).not.toContain('inset: 0;');
    expect(ctaSource).not.toContain('object-fit: cover;');
  });

  it('preserves tone-based artwork selection and decorative behavior', () => {
    expect(ctaSource).toContain(
      "tone === 'inverse' ? ctaConnectorDark : ctaConnectorLight",
    );
    expect(ctaSource).toContain('alt=""');
    expect(ctaSource).toContain('aria-hidden="true"');
    expect(ctaSource).toContain('pointer-events: none;');
  });
});
