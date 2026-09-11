export type CatalogLayer =
  | 'Foundation'
  | 'UI Primitive'
  | 'Layout Primitive'
  | 'Shared Composition'
  | 'Shared Pattern'
  | 'Shell'
  | 'Domain UI'
  | 'Module UI';

export interface CatalogArchitectureMetadata {
  layer: CatalogLayer;
  owner: string;
  purpose?: string;
  builtWith?: string[];
  usedBy?: string[];
}

export const buttonArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/Button.astro',
  purpose: 'Primary action and navigation control.',
  usedBy: ['Header', 'PrimaryHero', 'CTASection', 'ContactForm'],
};

export const containerArchitecture: CatalogArchitectureMetadata = {
  layer: 'Layout Primitive',
  owner: 'src/shared/ui/layout/Container.astro',
  purpose: 'Readable measure and responsive side margins.',
  usedBy: ['PrimaryHero', 'CTASection', 'Header', 'Footer', 'ArticleHeader'],
};

export const primaryHeroArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shared Pattern',
  owner: 'src/shared/ui/patterns/PrimaryHero.astro',
  purpose: 'Global hero shell with an optional visual slot.',
  builtWith: ['Container', 'Metadata', 'Button'],
};

export const ctaSectionArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shared Pattern',
  owner: 'src/shared/ui/patterns/CTASection.astro',
  purpose: 'Focused section-level call to action.',
  builtWith: ['Container', 'Button'],
};

export const headerArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shell',
  owner: 'src/shared/ui/shell/Header.astro',
  purpose: 'Primary site navigation and identity.',
  builtWith: ['Container', 'Logo', 'Icon', 'Button'],
};

export const footerArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shell',
  owner: 'src/shared/ui/shell/Footer.astro',
  purpose: 'Site-wide closing navigation and identity.',
  builtWith: ['Container', 'Logo'],
};

export const articleCardArchitecture: CatalogArchitectureMetadata = {
  layer: 'Module UI',
  owner: 'src/modules/blog/ui/ArticleCard.astro',
  purpose: 'Editorial listing card.',
  builtWith: [
    'Card',
    'CardMedia',
    'CardContent',
    'CardFooter',
    'Metadata',
    'TextLink',
  ],
};

export const offerCardArchitecture: CatalogArchitectureMetadata = {
  layer: 'Module UI',
  owner: 'src/modules/services/OfferCard.astro',
  purpose: 'Service workflow offer with terms and action.',
  builtWith: [
    'Card',
    'CardContent',
    'CardFooter',
    'Metadata',
    'Icon',
    'TextLink',
  ],
};

export const contactFormArchitecture: CatalogArchitectureMetadata = {
  layer: 'Module UI',
  owner: 'src/modules/contact/ContactForm.astro',
  purpose: 'Contact workflow form with production fields.',
  builtWith: ['Button'],
};

export const cardArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/Card.astro',
  purpose: 'Structural surface and row fill for composed cards.',
  usedBy: [
    'InfoCard',
    'RouteCard',
    'ServiceCard',
    'ProjectCard',
    'ProductCard',
    'ArticleCard',
    'OfferCard',
  ],
};

export const cardMediaArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/CardMedia.astro',
  purpose: 'Media footprint and neutral media fallback inside Card.',
  usedBy: ['ServiceCard', 'ProjectCard', 'ProductCard', 'ArticleCard'],
};

export const cardContentArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/CardContent.astro',
  purpose: 'Flexible content region that grows within Card.',
  usedBy: [
    'InfoCard',
    'RouteCard',
    'ServiceCard',
    'ProjectCard',
    'ProductCard',
    'ArticleCard',
    'OfferCard',
  ],
};

export const cardFooterArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/CardFooter.astro',
  purpose: 'Bottom action placement inside Card.',
  usedBy: [
    'RouteCard',
    'ServiceCard',
    'ProjectCard',
    'ProductCard',
    'ArticleCard',
    'OfferCard',
  ],
};

export const cardConsumerArchitecture = (
  owner: string,
  layer: CatalogLayer,
  builtWith: string[],
): CatalogArchitectureMetadata => ({
  layer,
  owner,
  builtWith,
});
