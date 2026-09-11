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
  representativeConsumers?: string[];
}

export const buttonArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/Button.astro',
  purpose: 'Primary action and navigation control.',
  representativeConsumers: [
    'Header',
    'PrimaryHero',
    'CTASection',
    'ContactForm',
  ],
};

export const containerArchitecture: CatalogArchitectureMetadata = {
  layer: 'Layout Primitive',
  owner: 'src/shared/ui/layout/Container.astro',
  purpose: 'Readable measure and responsive side margins.',
  representativeConsumers: [
    'PrimaryHero',
    'CTASection',
    'Header',
    'Footer',
    'ArticleHeader',
  ],
};

export const sectionArchitecture: CatalogArchitectureMetadata = {
  layer: 'Layout Primitive',
  owner: 'src/shared/ui/layout/Section.astro',
  purpose: 'Owns a labelled section boundary and vertical rhythm.',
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
  builtWith: ['Container', 'Logo', 'Icon', 'LocaleIndicator', 'Button'],
};

export const footerArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shell',
  owner: 'src/shared/ui/shell/Footer.astro',
  purpose: 'Site-wide closing navigation and identity.',
  builtWith: ['Container', 'Logo'],
};

export const localeIndicatorArchitecture: CatalogArchitectureMetadata = {
  layer: 'Shell',
  owner: 'src/shared/ui/shell/LocaleIndicator.astro',
  purpose: 'Displays the currently available locale context.',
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

export const serviceCardArchitecture: CatalogArchitectureMetadata = {
  layer: 'Domain UI',
  owner: 'src/entities/service/ui/ServiceCard.astro',
  purpose:
    'Media-first service presentation with a horizontal content contract.',
  builtWith: [
    'Card',
    'CardContent',
    'CardFooter',
    'CardMedia',
    'Metadata',
    'TextLink',
  ],
};

export const projectCardArchitecture: CatalogArchitectureMetadata = {
  layer: 'Domain UI',
  owner: 'src/entities/project/ui/ProjectCard.astro',
  purpose: 'Project evidence and context.',
  builtWith: [
    'Card',
    'CardContent',
    'CardFooter',
    'CardMedia',
    'IdentityPlaceholder',
    'Metadata',
    'TextLink',
  ],
};

export const productCardArchitecture: CatalogArchitectureMetadata = {
  layer: 'Domain UI',
  owner: 'src/entities/product/ui/ProductCard.astro',
  purpose: 'Product catalog presentation.',
  builtWith: [
    'Card',
    'CardContent',
    'CardFooter',
    'CardMedia',
    'Metadata',
    'TextLink',
  ],
};

export const cardArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/Card.astro',
  purpose: 'Structural surface and row fill for composed cards.',
  representativeConsumers: [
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
  representativeConsumers: [
    'ServiceCard',
    'ProjectCard',
    'ProductCard',
    'ArticleCard',
  ],
};

export const cardContentArchitecture: CatalogArchitectureMetadata = {
  layer: 'UI Primitive',
  owner: 'src/shared/ui/primitives/CardContent.astro',
  purpose: 'Flexible content region that grows within Card.',
  representativeConsumers: [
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
  representativeConsumers: [
    'RouteCard',
    'ServiceCard',
    'ProjectCard',
    'ProductCard',
    'ArticleCard',
    'OfferCard',
  ],
};
