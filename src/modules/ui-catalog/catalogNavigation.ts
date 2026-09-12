export interface CatalogNavigationItem {
  id: string;
  label: string;
  viewId: string;
}

export interface CatalogNavigationSection {
  id: string;
  label: string;
  viewId: string;
  items: CatalogNavigationItem[];
}

export interface CatalogDestination {
  id: string;
  label: string;
  viewId: string;
  navigation: boolean;
}

export const catalogDocumentationViews = [
  { id: 'overview', label: 'UI System' },
  { id: 'building-ui', label: 'Building UI' },
] as const;

export const catalogNavigation: CatalogNavigationSection[] = [
  {
    id: 'overview-group',
    label: 'OVERVIEW',
    viewId: 'overview',
    items: [{ id: 'building-ui', label: 'Building UI', viewId: 'building-ui' }],
  },
  {
    id: 'foundations-group',
    label: '01 FOUNDATIONS',
    viewId: 'foundations',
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
    id: 'primitives-group',
    label: '02 UI PRIMITIVES',
    viewId: 'primitives',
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
    id: 'layout-group',
    label: '03 LAYOUT PRIMITIVES',
    viewId: 'layout',
    items: [
      { id: 'container', label: 'Container', viewId: 'layout' },
      { id: 'section', label: 'Section', viewId: 'layout' },
    ],
  },
  {
    id: 'shared-compositions-group',
    label: '04 SHARED COMPOSITIONS',
    viewId: 'shared-compositions',
    items: [
      { id: 'info-card', label: 'InfoCard', viewId: 'shared-compositions' },
      { id: 'route-card', label: 'RouteCard', viewId: 'shared-compositions' },
    ],
  },
  {
    id: 'patterns-group',
    label: '05 SHARED PATTERNS',
    viewId: 'patterns',
    items: [
      { id: 'section-header', label: 'SectionHeader', viewId: 'patterns' },
      { id: 'primary-hero', label: 'PrimaryHero', viewId: 'patterns' },
      { id: 'cta-section', label: 'CTASection', viewId: 'patterns' },
    ],
  },
  {
    id: 'shell-group',
    label: '06 SHELL',
    viewId: 'shell',
    items: [
      { id: 'header', label: 'Header', viewId: 'shell' },
      { id: 'footer', label: 'Footer', viewId: 'shell' },
      { id: 'locale-indicator', label: 'LocaleIndicator', viewId: 'shell' },
    ],
  },
  {
    id: 'domain-group',
    label: '07 DOMAIN UI',
    viewId: 'domain',
    items: [
      { id: 'service-card', label: 'ServiceCard', viewId: 'domain' },
      { id: 'project-card', label: 'ProjectCard', viewId: 'domain' },
      { id: 'product-card', label: 'ProductCard', viewId: 'domain' },
    ],
  },
  {
    id: 'modules-group',
    label: '08 MODULE UI',
    viewId: 'modules',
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
    id: 'contexts-group',
    label: '09 VERIFICATION CONTEXTS',
    viewId: 'contexts',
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

export const catalogNonNavigationDestinations: CatalogDestination[] = [
  {
    id: 'card-anatomy',
    label: 'Card System anatomy',
    viewId: 'primitives',
    navigation: false,
  },
  {
    id: 'equal-height',
    label: 'Card equal-height verification',
    viewId: 'primitives',
    navigation: false,
  },
];

export const catalogViewIds = [
  ...new Set([
    ...catalogDocumentationViews.map((view) => view.id),
    ...catalogNavigation.map((section) => section.viewId),
  ]),
];

export const isCatalogView = (id: string): boolean =>
  catalogViewIds.includes(id);

export const getCatalogViewId = (id: string): string => {
  const documentationView = catalogDocumentationViews.find(
    (view) => view.id === id,
  );
  if (documentationView) return documentationView.id;
  const nonNavigationDestination = catalogNonNavigationDestinations.find(
    (destination) => destination.id === id,
  );
  if (nonNavigationDestination) return nonNavigationDestination.viewId;
  for (const section of catalogNavigation) {
    if (section.viewId === id) return section.viewId;
    const item = section.items.find((entry) => entry.id === id);
    if (item) return item.viewId;
  }
  return 'overview';
};

export const isCatalogDestination = (id: string): boolean =>
  catalogDocumentationViews.some((view) => view.id === id) ||
  catalogNavigation.some(
    (section) =>
      section.viewId === id || section.items.some((item) => item.id === id),
  );

export const catalogDestinationViewMap = Object.fromEntries([
  ...catalogDocumentationViews.map((view) => [view.id, view.id]),
  ...catalogNavigation.flatMap((section) => [
    [section.viewId, section.viewId],
    ...section.items.map((item) => [item.id, item.viewId]),
  ]),
  ...catalogNonNavigationDestinations.map((destination) => [
    destination.id,
    destination.viewId,
  ]),
]) as Record<string, string>;
