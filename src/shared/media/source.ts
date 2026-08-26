import type { MediaSource } from './types';

export type { MediaSource } from './types';

export const getMediaUrl = (source: MediaSource): string =>
  typeof source.src === 'string' ? source.src : source.src.src;
