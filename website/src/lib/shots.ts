import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.jpg', { eager: true });

/** The screenshot for a project, by the stem its data names. */
export function shot(stem: string): ImageMetadata {
  const found = files[`../assets/shots/${stem}.jpg`];
  if (!found) throw new Error(`No screenshot at src/assets/shots/${stem}.jpg`);
  return found.default;
}
