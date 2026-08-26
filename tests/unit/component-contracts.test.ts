import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const sourceRoot = join(import.meta.dirname, '../../src');

const astroFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? astroFiles(path)
      : path.endsWith('.astro')
        ? [path]
        : [];
  });

describe('production component contracts', () => {
  it('keeps standard layout markup behind Container', () => {
    const files = astroFiles(sourceRoot).filter(
      (file) =>
        !file.endsWith('/Container.astro') &&
        !file.endsWith('/ui.astro') &&
        !file.includes('/pages/en/'),
    );
    const directMarkup = files.filter((file) =>
      /class(?:List)?=\{?[^>\n]*layout-container/.test(
        readFileSync(file, 'utf8'),
      ),
    );

    expect(directMarkup).toEqual([]);
  });

  it('keeps canonical component consumers connected', () => {
    const contactForm = readFileSync(
      join(sourceRoot, 'modules/contact/ContactForm.astro'),
      'utf8',
    );
    const catalog = readFileSync(join(sourceRoot, 'pages/ui.astro'), 'utf8');

    expect(contactForm).toContain(
      "import Button from '@shared/ui/Button.astro'",
    );
    expect(contactForm).toMatch(/<Button[\s\S]*type="submit"/);
    expect(catalog).toContain(
      "import PrimaryHero from '@shared/ui/PrimaryHero.astro'",
    );
    expect(catalog).toContain('<PrimaryHero');
  });

  it('keeps Lucide as the only functional icon dependency', () => {
    const packageJson = JSON.parse(
      readFileSync(join(sourceRoot, '../package.json'), 'utf8'),
    ) as { dependencies?: Record<string, string> };
    const iconDependencies = Object.keys(packageJson.dependencies ?? {}).filter(
      (dependency) =>
        dependency.includes('icon') || dependency.includes('lucide'),
    );

    expect(iconDependencies).toEqual(['@lucide/astro']);
  });
});
