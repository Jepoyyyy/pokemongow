/**
 * Sprite URL utilities with WebP optimization
 * WebP is 5-10x smaller than GIF (20 KB vs 150 KB)
 * Uses free image CDN for on-the-fly conversion
 * Falls back to direct GIF if CDN is down
 */

const CDN_BASE = 'https://wsrv.nl';

export function getSpriteUrls(id: number) {
  const gifUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;

  // WebP via free image CDN
  const webpUrl = `${CDN_BASE}/?url=${encodeURIComponent(gifUrl)}&output=webp`;

  // Static PNG fallback (last resort)
  const pngUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return { gifUrl, webpUrl, pngUrl };
}
