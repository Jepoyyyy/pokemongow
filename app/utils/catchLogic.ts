/**
 * Pokemon catch logic utilities
 * Handles RNG-based catch mechanics
 */

/**
 * Attempt to catch a pokemon
 * @returns true if catch succeeded (50% chance)
 */
export const attemptCatch = (): boolean => {
  return Math.random() < 0.5;
};

/**
 * Check if pokemon should flee after failed catches
 * @param attempts - Number of catch attempts so far
 * @returns true if pokemon should flee (>= 5 attempts)
 */
export const shouldPokemonFlee = (attempts: number): boolean => {
  return attempts >= 5;
};

/**
 * Get random pokemon from list
 * @param list - Array of pokemon to choose from
 * @returns Random pokemon or null if list empty
 */
export const getRandomPokemon = <T>(list: T[]): T | null => {
  if (!list || list.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * list.length);
  return list[randomIndex];
};
