import type { ImageMetadata } from 'astro';

export type MediaSource =
  | { kind: 'local'; src: ImageMetadata | string; alt: string }
  | { kind: 'remote'; src: string; alt: string };
