import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'nerv',
    name: 'Nerv',
    category: 'Developer Tool',
    type: 'Open Source',
    status: 'Activo',
    description:
      'Agent Work Harness local-first para desarrolladores que construyen software con coding agents.',
    externalLink: 'https://github.com/edhutech/nerv',
  },
];

export const getProduct = (id: string): Product | undefined =>
  products.find((product) => product.id === id);
