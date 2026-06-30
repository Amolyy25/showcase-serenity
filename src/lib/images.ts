/**
 * Pont entre les chemins « /image/<nom> » stockés dans les données
 * et les images importées de src/assets (optimisées par astro:assets).
 *
 * Les fichiers présents dans src/assets/image sont optimisés (WebP/AVIF,
 * dimensions, lazy) via le composant <Image>. Ceux qui n'y sont pas
 * (encore) restent servis tels quels depuis /public/image.
 */
import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/image/*.{jpeg,jpg,png,webp}',
  { eager: true }
);

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(assets)) {
  const name = path.split('/').pop();
  if (name) byName.set(name, mod.default);
}

/** Renvoie l'image optimisée pour un chemin « /image/xxx.jpeg », ou null si absente de src/assets. */
export function asset(path: string): ImageMetadata | null {
  const name = path.split('/').pop();
  return (name && byName.get(name)) || null;
}
