export interface CatalogNavigationItem {
  id: string;
  label: string;
}

export interface CatalogNavigationSection {
  id: string;
  label: string;
  items: CatalogNavigationItem[];
}

export const catalogNavigation: CatalogNavigationSection[] = [
  {
    id: 'foundations',
    label: '01 FOUNDATIONS',
    items: [
      { id: 'colors', label: 'Colors & Surfaces' },
      { id: 'typography', label: 'Typography' },
      { id: 'spacing', label: 'Spacing' },
      { id: 'geometry', label: 'Geometry' },
      { id: 'foundation-theme', label: 'Theme foundations' },
    ],
  },
  {
    id: 'primitives',
    label: '02 UI PRIMITIVES',
    items: [
      { id: 'button', label: 'Button' },
      { id: 'text-link', label: 'TextLink' },
      { id: 'metadata', label: 'Metadata' },
      { id: 'icon', label: 'Icon' },
      { id: 'logo', label: 'Logo' },
      { id: 'media-placeholder', label: 'MediaPlaceholder' },
      { id: 'identity-placeholder', label: 'IdentityPlaceholder' },
      { id: 'card', label: 'Card' },
      { id: 'card-media', label: 'CardMedia' },
      { id: 'card-content', label: 'CardContent' },
      { id: 'card-footer', label: 'CardFooter' },
    ],
  },
  {
    id: 'layout',
    label: '03 LAYOUT PRIMITIVES',
    items: [
      { id: 'container', label: 'Container' },
      { id: 'section', label: 'Section' },
    ],
  },
  {
    id: 'shared-compositions',
    label: '04 SHARED COMPOSITIONS',
    items: [
      { id: 'info-card', label: 'InfoCard' },
      { id: 'route-card', label: 'RouteCard' },
    ],
  },
  {
    id: 'patterns',
    label: '05 SHARED PATTERNS',
    items: [
      { id: 'section-header', label: 'SectionHeader' },
      { id: 'primary-hero', label: 'PrimaryHero' },
      { id: 'cta-section', label: 'CTASection' },
    ],
  },
  {
    id: 'shell',
    label: '06 SHELL',
    items: [
      { id: 'header', label: 'Header' },
      { id: 'footer', label: 'Footer' },
      { id: 'locale-indicator', label: 'LocaleIndicator' },
    ],
  },
  {
    id: 'domain',
    label: '07 DOMAIN UI',
    items: [
      { id: 'service-card', label: 'ServiceCard' },
      { id: 'project-card', label: 'ProjectCard' },
      { id: 'product-card', label: 'ProductCard' },
    ],
  },
  {
    id: 'modules',
    label: '08 MODULE UI',
    items: [
      { id: 'article-card', label: 'ArticleCard' },
      { id: 'article-header', label: 'ArticleHeader' },
      { id: 'offer-card', label: 'OfferCard' },
      { id: 'contact-form', label: 'ContactForm' },
      { id: 'home-hero-visual', label: 'HomeHeroVisual' },
      { id: 'indexed-item', label: 'IndexedItem' },
    ],
  },
  {
    id: 'contexts',
    label: '09 VERIFICATION CONTEXTS',
    items: [
      { id: 'responsive', label: 'Responsive behavior' },
      { id: 'keyboard', label: 'Keyboard and focus' },
      { id: 'reduced-motion', label: 'Reduced motion' },
      { id: 'verification-theme-tone', label: 'Theme and tone' },
    ],
  },
];
