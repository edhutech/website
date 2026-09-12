import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  catalogNavigation,
  catalogNonNavigationDestinations,
  catalogViewIds,
} from '../../src/modules/ui-catalog/catalogNavigation';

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
  it('keeps the final Card System small and canonical', () => {
    const primitiveRoot = join(sourceRoot, 'shared/ui/primitives');
    const cardFiles = [
      'Card.astro',
      'CardContent.astro',
      'CardFooter.astro',
      'CardMedia.astro',
    ];
    const source = astroFiles(sourceRoot)
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');

    expect(
      cardFiles.every((file) => existsSync(join(primitiveRoot, file))),
    ).toBe(true);
    expect(existsSync(join(primitiveRoot, 'CardHeader.astro'))).toBe(false);
    expect(existsSync(join(primitiveRoot, 'CardTitle.astro'))).toBe(false);
    expect(existsSync(join(primitiveRoot, 'CardDescription.astro'))).toBe(
      false,
    );
    expect(
      existsSync(join(sourceRoot, 'shared/ui/compositions/ContentCard.astro')),
    ).toBe(false);
    expect(
      existsSync(join(sourceRoot, 'shared/ui/compositions/MediaCard.astro')),
    ).toBe(false);
    expect(source).not.toContain('ContentCard');
    expect(source).not.toContain('MediaCard');
  });

  it('keeps semantic cards on direct Card anatomy and module boundaries', () => {
    const product = readFileSync(
      join(sourceRoot, 'entities/product/ui/ProductCard.astro'),
      'utf8',
    );
    const service = readFileSync(
      join(sourceRoot, 'entities/service/ui/ServiceCard.astro'),
      'utf8',
    );
    const offer = readFileSync(
      join(sourceRoot, 'modules/services/OfferCard.astro'),
      'utf8',
    );

    expect(product).toMatch(
      /<Card>[\s\S]*<CardMedia[\s\S]*<CardContent>[\s\S]*<\/CardContent>[\s\S]*<CardFooter>/,
    );
    expect(service).not.toContain('{}');
    expect(offer).toContain(
      "import Card from '@shared/ui/primitives/Card.astro'",
    );
    expect(offer).not.toContain("from '@modules/");
  });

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

  it('keeps transparent component boundaries forwarding Astro scope attributes', () => {
    const container = readFileSync(
      join(sourceRoot, 'shared/ui/layout/Container.astro'),
      'utf8',
    );
    const button = readFileSync(
      join(sourceRoot, 'shared/ui/primitives/Button.astro'),
      'utf8',
    );
    const section = readFileSync(
      join(sourceRoot, 'shared/ui/layout/Section.astro'),
      'utf8',
    );
    const primaryHero = readFileSync(
      join(sourceRoot, 'shared/ui/patterns/PrimaryHero.astro'),
      'utf8',
    );
    const indexedItem = readFileSync(
      join(sourceRoot, 'modules/about/ui/IndexedItem.astro'),
      'utf8',
    );
    const icon = readFileSync(
      join(sourceRoot, 'shared/ui/primitives/Icon.astro'),
      'utf8',
    );

    expect(container).toContain('...rest');
    expect(container).toMatch(/<div class:list=\{[^\n]+\} \{\.\.\.rest\}>/);
    expect(button).toContain('...rest');
    expect(button).toMatch(/<button\n\s+\{\.\.\.rest\}/);
    expect(section).toMatch(/\.{3}rest[\s\S]*<section\n\s+\{\.\.\.rest\}/);
    expect(primaryHero).toMatch(/\.{3}rest[\s\S]*<section\n\s+\{\.\.\.rest\}/);
    expect(indexedItem).toMatch(/\.{3}rest[\s\S]*<li \{\.\.\.rest\}/);
    expect(indexedItem).toMatch(/\.{3}rest[\s\S]*<div \{\.\.\.rest\}/);
    expect(icon).toMatch(
      /\.\.\.rest[\s\S]*const iconProps = \{\n\s+\.\.\.rest/,
    );
  });

  it('keeps module-owned grid classes on module-authored elements', () => {
    const sourceFiles = [
      'modules/blog/BlogArticlePage.astro',
      'modules/projects/ProjectDetailPage.astro',
      'modules/services/ServicesPage.astro',
    ].map((file) => readFileSync(join(sourceRoot, file), 'utf8'));

    expect(sourceFiles.join('\n')).not.toContain('containerClass=');
    expect(sourceFiles[1]).toContain(
      '<div class="project-detail__body-layout">',
    );
    expect(sourceFiles[2]).toContain('<div class="services-approach__layout">');
  });

  it('keeps canonical component consumers connected', () => {
    const contactForm = readFileSync(
      join(sourceRoot, 'modules/contact/ContactForm.astro'),
      'utf8',
    );
    const catalog = readFileSync(
      join(sourceRoot, 'modules/ui-catalog/UiCatalogPage.astro'),
      'utf8',
    );

    expect(contactForm).toContain(
      "import Button from '@shared/ui/primitives/Button.astro'",
    );
    expect(contactForm).toMatch(/<Button[\s\S]*type="submit"/);
    expect(catalog).toContain(
      "import PrimaryHero from '@shared/ui/patterns/PrimaryHero.astro'",
    );
    expect(catalog).toContain('<PrimaryHero');
  });

  it('keeps the catalog organized by architecture and ownership', () => {
    const catalog = readFileSync(
      join(sourceRoot, 'modules/ui-catalog/UiCatalogPage.astro'),
      'utf8',
    );
    const serviceCard = readFileSync(
      join(sourceRoot, 'entities/service/ui/ServiceCard.astro'),
      'utf8',
    );
    const card = readFileSync(
      join(sourceRoot, 'shared/ui/primitives/Card.astro'),
      'utf8',
    );

    expect(catalog).toContain('data-catalog-view="shared-compositions"');
    expect(catalog).toContain('data-catalog-view="patterns"');
    expect(catalog).toContain('architecture={cardArchitecture}');
    expect(catalog).not.toContain('class="card-grid"');
    expect(serviceCard).toContain('orientation="horizontal"');
    expect(card).toContain('data-orientation={orientation}');
  });

  it('keeps the /ui route thin and catalog-owned', () => {
    const route = readFileSync(join(sourceRoot, 'pages/ui.astro'), 'utf8');
    const catalog = readFileSync(
      join(sourceRoot, 'modules/ui-catalog/UiCatalogPage.astro'),
      'utf8',
    );

    expect(route).toContain(
      "import UiCatalogPage from '@modules/ui-catalog/UiCatalogPage.astro'",
    );
    expect(route).toContain('noindex, nofollow');
    expect(route).not.toContain('@entities/');
    expect(catalog).toContain('<ContactForm submissionEnabled={false} />');
  });

  it('keeps ContactForm submission enabled by default and suppressible generically', () => {
    const form = readFileSync(
      join(sourceRoot, 'modules/contact/ContactForm.astro'),
      'utf8',
    );

    expect(form).toContain('submissionEnabled = true');
    expect(form).toContain("form.dataset.submissionEnabled !== 'false'");
    expect(form).toContain('if (!submissionEnabled) return;');
    expect(form).not.toContain('catalog');
    expect(form).not.toContain('ui-catalog');
  });

  it('keeps navigation destinations represented in the catalog markup', () => {
    const catalog = readFileSync(
      join(sourceRoot, 'modules/ui-catalog/UiCatalogPage.astro'),
      'utf8',
    );
    const renderedIds = new Set(
      [...catalog.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
    );
    const destinations = [
      ...catalogViewIds,
      ...catalogNavigation.flatMap((section) =>
        section.items.map((item) => item.id),
      ),
      ...catalogNonNavigationDestinations.map((destination) => destination.id),
    ];

    expect(destinations.every((id) => renderedIds.has(id))).toBe(true);
  });

  it('keeps project preview media owned by ProjectEntry', () => {
    const home = readFileSync(
      join(sourceRoot, 'modules/home/HomePage.astro'),
      'utf8',
    );
    const homeMedia = readFileSync(
      join(sourceRoot, 'modules/home/homeMedia.ts'),
      'utf8',
    );
    const contentConfig = readFileSync(
      join(sourceRoot, 'content.config.ts'),
      'utf8',
    );

    expect(home).toContain('media={project.data.previewImage}');
    expect(home).not.toContain('projectMedia');
    expect(homeMedia).not.toContain('projectMedia');
    expect(contentConfig).toContain('src: image()');
    expect(contentConfig).toContain("kind: z.literal('remote')");
  });

  it('keeps Contact form-first and Blog preview-only contracts explicit', () => {
    const contactPage = readFileSync(
      join(sourceRoot, 'modules/contact/ContactPage.astro'),
      'utf8',
    );
    const blogPreview = readFileSync(
      join(sourceRoot, 'pages/blog/preview/[slug].astro'),
      'utf8',
    );

    expect(contactPage).not.toContain('PrimaryHero');
    expect(contactPage).toContain('<h1 id="contact-title"');
    expect(contactPage).toContain('class="type-display"');
    expect(contactPage).toContain('<ContactForm />');
    expect(blogPreview).toContain('if (!import.meta.env.DEV) return []');
    expect(blogPreview).toContain('indexable={false}');
  });

  it('keeps production surface rhythms explicit', () => {
    const home = readFileSync(
      join(sourceRoot, 'modules/home/HomePage.astro'),
      'utf8',
    );
    const services = readFileSync(
      join(sourceRoot, 'modules/services/ServicesPage.astro'),
      'utf8',
    );
    const serviceDetail = readFileSync(
      join(sourceRoot, 'modules/services/ServiceDetailPage.astro'),
      'utf8',
    );
    const projectDetail = readFileSync(
      join(sourceRoot, 'modules/projects/ProjectDetailPage.astro'),
      'utf8',
    );
    const contact = readFileSync(
      join(sourceRoot, 'modules/contact/ContactPage.astro'),
      'utf8',
    );
    const article = readFileSync(
      join(sourceRoot, 'modules/blog/BlogArticlePage.astro'),
      'utf8',
    );
    const articleHeader = readFileSync(
      join(sourceRoot, 'modules/blog/ui/ArticleHeader.astro'),
      'utf8',
    );

    expect(home).toContain('surface="lavender-light"');
    expect(home).toContain('surface="ink"');
    expect(home).toContain('tone="inverse"');
    expect(services).toContain('surface="lavender-light"');
    expect(services).toContain('tone="inverse"');
    expect(serviceDetail).toContain('surface="lavender-light"');
    expect(serviceDetail).toContain('surface="paper"');
    expect(serviceDetail).toContain("service.kind === 'web'");
    expect(serviceDetail).toContain("service.kind === 'advisory'");
    expect(projectDetail).toContain('data-surface="lavender-light"');
    expect(projectDetail).toContain('tone="inverse"');
    expect(contact).toContain('surface="lavender-light"');
    expect(contact).toContain('background: var(--surface-paper);');
    expect(article).toContain('surface="lavender-light"');
    expect(articleHeader).toContain('data-surface={surface}');
  });

  it('keeps canonical typography roles connected to production consumers', () => {
    const globalStyles = readFileSync(
      join(sourceRoot, 'styles/global.css'),
      'utf8',
    );
    const catalog = readFileSync(
      join(sourceRoot, 'modules/ui-catalog/UiCatalogPage.astro'),
      'utf8',
    );
    const projectsPage = readFileSync(
      join(sourceRoot, 'modules/projects/ProjectsPage.astro'),
      'utf8',
    );
    const blogIndex = readFileSync(
      join(sourceRoot, 'modules/blog/BlogIndexPage.astro'),
      'utf8',
    );

    expect(globalStyles).toContain('--type-project-title-size');
    expect(globalStyles).toContain('.type-display');
    expect(globalStyles).toContain('.type-h1');
    expect(globalStyles).toContain('.type-body-lg');
    expect(catalog).toContain('Display / Chakra Petch 600');
    expect(catalog).toContain('class="type-project-title"');
    expect(catalog).not.toContain('ProjectSummary');
    expect(projectsPage).toContain('<ProjectCard');
    expect(projectsPage).toContain('class="type-h3"');
    expect(projectsPage).toContain('margin-top: clamp(3rem, 6vw, 5rem);');
    expect(blogIndex).toContain('class="editorial-heading type-display"');
  });

  it('keeps the shared surface and heading hierarchy token-driven', () => {
    const globalStyles = readFileSync(
      join(sourceRoot, 'styles/global.css'),
      'utf8',
    );

    expect(globalStyles).toContain('--color-lavender-100: #e8ebf1;');
    expect(globalStyles).toContain(
      '--surface-lavender-light: var(--color-lavender-100);',
    );
    expect(globalStyles).toContain(
      '--type-h2-size: clamp(2.25rem, 4.5vw, 4rem);',
    );
    expect(globalStyles).toContain(
      '--type-h3-size: clamp(1.75rem, 3vw, 2.75rem);',
    );
    expect(globalStyles.indexOf('--type-h2-size')).toBeLessThan(
      globalStyles.indexOf('--type-h3-size'),
    );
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

  it('keeps shell accessibility and semantic color contracts explicit', () => {
    const layout = readFileSync(
      join(sourceRoot, 'layouts/BaseLayout.astro'),
      'utf8',
    );
    const header = readFileSync(
      join(sourceRoot, 'shared/ui/shell/Header.astro'),
      'utf8',
    );
    const language = readFileSync(
      join(sourceRoot, 'shared/ui/shell/LocaleIndicator.astro'),
      'utf8',
    );
    const button = readFileSync(
      join(sourceRoot, 'shared/ui/primitives/Button.astro'),
      'utf8',
    );
    const styles = readFileSync(join(sourceRoot, 'styles/global.css'), 'utf8');

    expect(layout).toContain('href="#main-content"');
    expect(layout).toContain('<main id="main-content">');
    expect(header).toContain(
      "aria-current={item.id === currentRoute ? 'page' : undefined}",
    );
    expect(header).toContain('Navegación principal');
    expect(language).not.toContain('href={currentHref}');
    expect(language).not.toContain('<nav');
    expect(language).not.toContain('currentRoute');
    expect(language).not.toContain('language-switcher');
    expect(language).toContain('locale-indicator');
    expect(language).toContain('Idioma');
    expect(button).toContain('background: var(--accent-fill);');
    expect(button).toContain('color: var(--text-on-accent);');
    expect(button).toContain('background: var(--accent-fill-hover);');
    expect(styles).toContain('--accent-text');
    expect(styles).toContain('--accent-line');
    expect(styles).toContain('--focus-accent');
    expect(styles).toContain('--color-accent-text: #be3529');
    expect(styles).toContain('background: var(--accent-line);');
    expect(
      readFileSync(
        join(sourceRoot, 'shared/ui/primitives/Metadata.astro'),
        'utf8',
      ),
    ).toContain('background: var(--accent-line);');
  });

  it('keeps the JSON Turnstile form contract aligned with the endpoint', () => {
    const form = readFileSync(
      join(sourceRoot, 'modules/contact/ContactForm.astro'),
      'utf8',
    );
    const handler = readFileSync(
      join(sourceRoot, 'server/contact/handler.ts'),
      'utf8',
    );

    expect(form).toContain('data-submit-contract="json-turnstile"');
    expect(form).toContain("headers: { 'Content-Type': 'application/json' }");
    expect(form).not.toContain('action="/api/contact"');
    expect(handler).toContain('request.json()');
  });

  it('keeps production color ownership behind semantic tokens', () => {
    const productionFiles = astroFiles(sourceRoot).filter(
      (file) => !file.endsWith('/ui.astro') && !file.includes('/ui-catalog/'),
    );
    const rawDeclaration =
      /(?:color|background(?:-color)?|border(?:-[a-z-]+)?|outline|box-shadow|fill|stroke)\s*:[^;{}]*(?:#[0-9a-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\()/i;
    const primitiveUsage = /var\(--color-[^)]+\)/;
    const legacySignal = /var\(--signal\)/;

    expect(
      productionFiles.filter((file) => {
        const source = readFileSync(file, 'utf8');
        return (
          rawDeclaration.test(source) ||
          primitiveUsage.test(source) ||
          legacySignal.test(source)
        );
      }),
    ).toEqual([]);

    const ownedAssetDirectories = ['assets/editorial', 'assets/projects'];
    const ownedAssetSources = ownedAssetDirectories.flatMap((directory) =>
      readdirSync(join(sourceRoot, directory))
        .filter((file) => file.endsWith('.svg'))
        .map((file) => readFileSync(join(sourceRoot, directory, file), 'utf8')),
    );
    const ownedAssetPaletteLiteral =
      /#[0-9a-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\(/i;
    expect(
      ownedAssetSources.some((source) => ownedAssetPaletteLiteral.test(source)),
    ).toBe(false);
  });
});
