import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

// Screenshots are kept as full-size PNG sources in src/assets and resized
// when the site is built. Inline, each page asks for a few WebP widths and
// lets the browser pick. This is the one for the full-size viewer: the
// whole screenshot at its own pixel size, so "Actual size" stays sharp.
export async function zoomSrc(source: ImageMetadata): Promise<string> {
  const full = await getImage({ src: source, format: 'webp', quality: 92 });
  return full.src;
}

// Inline quality. Screenshots are mostly flat colour and small type;
// below this the type starts to fringe.
export const SHOT_QUALITY = 86;
