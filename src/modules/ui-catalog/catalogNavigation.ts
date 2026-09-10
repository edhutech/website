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
      { id: 'geometry', label: 'Borders / geometry' },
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
      { id: 'card', label: 'Card' },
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
    id: 'compositions',
    label: '04 COMPOSITIONS',
    items: [
      { id: 'info-card', label: 'InfoCard' },
      { id: 'route-card', label: 'RouteCard' },
      { id: 'service-card', label: 'ServiceCard' },
      { id: 'project-card', label: 'ProjectCard' },
      { id: 'product-card', label: 'ProductCard' },
      { id: 'article-card', label: 'ArticleCard' },
      { id: 'offer-card', label: 'OfferCard' },
    ],
  },
  {
    id: 'patterns',
    label: '05 PATTERNS',
    items: [
      { id: 'section-header', label: 'SectionHeader' },
      { id: 'primary-hero', label: 'PrimaryHero' },
      { id: 'cta-section', label: 'CTASection' },
      { id: 'header', label: 'Header' },
      { id: 'footer', label: 'Footer' },
      { id: 'locale-indicator', label: 'LocaleIndicator' },
      { id: 'contact-form', label: 'ContactForm' },
      { id: 'article-header', label: 'ArticleHeader' },
    ],
  },
  {
    id: 'contexts',
    label: '06 VERIFICATION CONTEXTS',
    items: [
      { id: 'theme-tone', label: 'Theme and tone' },
      { id: 'responsive', label: 'Responsive behavior' },
      { id: 'keyboard', label: 'Keyboard and focus' },
      { id: 'reduced-motion', label: 'Reduced motion' },
    ],
  },
];
