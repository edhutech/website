import type { MediaSource } from '@shared/media/source';

// The source remains empty until an approved local placeholder is added.
export const aboutMedia: MediaSource | undefined = undefined;

export const projectMedia: Partial<Record<string, MediaSource>> = {};
