import type { MediaSource } from '@shared/media/source';

export type Product = {
  id: string;
  name: string;
  category: string;
  type: string;
  status: string;
  description: string;
  externalLink?: string;
  media?: MediaSource | null;
  detail?: {
    title: string;
    description: string;
    actionLabel: string;
  };
};
