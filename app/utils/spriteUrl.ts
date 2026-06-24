/**
 * Sprite URL — GIF only (animated showdown sprites)
 * No WebP CDN, no PNG fallback needed
 */

export function getSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;
}
