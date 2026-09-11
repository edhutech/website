export interface CatalogNavigationItem {
  id: string;
  label: string;
  viewId?: string;
}

export interface CatalogNavigationSection {
  id: string;
  label: string;
  items: CatalogNavigationItem[];
}

export const catalogNavigation: CatalogNavigationSection[] = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    items: [
      { id: 'overview', label: 'UI System' },
      { id: 'building-ui', label: 'Building UI' },
    ],
  },
  {
    id: 'foundations',
    label: '01 FOUNDATIONS',
    items: [
      { id: 'colors', label: 'Colors & Surfaces', viewId: 'foundations' },
      { id: 'typography', label: 'Typography', viewId: 'foundations' },
      { id: 'spacing', label: 'Spacing', viewId: 'foundations' },
      { id: 'geometry', label: 'Geometry', viewId: 'foundations' },
      {
        id: 'foundation-theme',
        label: 'Theme foundations',
        viewId: 'foundations',
      },
    ],
  },
  {
    id: 'primitives',
    label: '02 UI PRIMITIVES',
    items: [
      { id: 'button', label: 'Button', viewId: 'primitives' },
      { id: 'text-link', label: 'TextLink', viewId: 'primitives' },
      { id: 'metadata', label: 'Metadata', viewId: 'primitives' },
      { id: 'icon', label: 'Icon', viewId: 'primitives' },
      { id: 'logo', label: 'Logo', viewId: 'primitives' },
      {
        id: 'media-placeholder',
        label: 'MediaPlaceholder',
        viewId: 'primitives',
      },
      {
        id: 'identity-placeholder',
        label: 'IdentityPlaceholder',
        viewId: 'primitives',
      },
      { id: 'card', label: 'Card', viewId: 'primitives' },
      { id: 'card-media', label: 'CardMedia', viewId: 'primitives' },
      { id: 'card-content', label: 'CardContent', viewId: 'primitives' },
      { id: 'card-footer', label: 'CardFooter', viewId: 'primitives' },
    ],
  },
  {
    id: 'layout',
    label: '03 LAYOUT PRIMITIVES',
    items: [
      { id: 'container', label: 'Container', viewId: 'layout' },
      { id: 'section', label: 'Section', viewId: 'layout' },
    ],
  },
  {
    id: 'shared-compositions',
    label: '04 SHARED COMPOSITIONS',
    items: [
      { id: 'info-card', label: 'InfoCard', viewId: 'shared-compositions' },
      { id: 'route-card', label: 'RouteCard', viewId: 'shared-compositions' },
    ],
  },
  {
    id: 'patterns',
    label: '05 SHARED PATTERNS',
    items: [
      { id: 'section-header', label: 'SectionHeader', viewId: 'patterns' },
      { id: 'primary-hero', label: 'PrimaryHero', viewId: 'patterns' },
      { id: 'cta-section', label: 'CTASection', viewId: 'patterns' },
    ],
  },
  {
    id: 'shell',
    label: '06 SHELL',
    items: [
      { id: 'header', label: 'Header', viewId: 'shell' },
      { id: 'footer', label: 'Footer', viewId: 'shell' },
      { id: 'locale-indicator', label: 'LocaleIndicator', viewId: 'shell' },
    ],
  },
  {
    id: 'domain',
    label: '07 DOMAIN UI',
    items: [
      { id: 'service-card', label: 'ServiceCard', viewId: 'domain' },
      { id: 'project-card', label: 'ProjectCard', viewId: 'domain' },
      { id: 'product-card', label: 'ProductCard', viewId: 'domain' },
    ],
  },
  {
    id: 'modules',
    label: '08 MODULE UI',
    items: [
      { id: 'article-card', label: 'ArticleCard', viewId: 'modules' },
      { id: 'article-header', label: 'ArticleHeader', viewId: 'modules' },
      { id: 'offer-card', label: 'OfferCard', viewId: 'modules' },
      { id: 'contact-form', label: 'ContactForm', viewId: 'modules' },
      { id: 'home-hero-visual', label: 'HomeHeroVisual', viewId: 'modules' },
      { id: 'indexed-item', label: 'IndexedItem', viewId: 'modules' },
    ],
  },
  {
    id: 'contexts',
    label: '09 VERIFICATION CONTEXTS',
    items: [
      { id: 'responsive', label: 'Responsive behavior', viewId: 'contexts' },
      { id: 'keyboard', label: 'Keyboard and focus', viewId: 'contexts' },
      { id: 'reduced-motion', label: 'Reduced motion', viewId: 'contexts' },
      {
        id: 'verification-theme-tone',
        label: 'Theme and tone',
        viewId: 'contexts',
      },
    ],
  },
];
