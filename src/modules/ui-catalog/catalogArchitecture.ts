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
): CatalogArchitectureMetadata => ({
  layer,
  owner,
  builtWith: [
    'Card',
    'CardMedia',
    'CardContent',
    'CardFooter',
    'Metadata',
    'TextLink',
  ],
});
