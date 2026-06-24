/**
 * Sprite URL utilities — Game Boy Gen II Crystal sprites (3-8 KB)
 * Smallest sprite available from PokeAPI. No external CDN needed.
 * Falls back to official-artwork PNG, then showdown GIF as last resort.
 */

const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export function getSpriteUrls(id: number) {
  // Game Boy Crystal sprite — 3-8 KB, pixel art
  const gbUrl = `${BASE}/versions/generation-ii/crystal/${id}.png`;

  // Official artwork — 25 KB, static PNG
  const artworkUrl = `${BASE}/other/official-artwork/${id}.png`;

  // Showdown GIF — 150 KB, animated (last resort fallback)
  const gifUrl = `${BASE}/other/showdown/${id}.gif`;

  return { gbUrl, artworkUrl, gifUrl };
}
