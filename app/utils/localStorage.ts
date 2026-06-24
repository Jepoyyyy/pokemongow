/**
 * LocalStorage utilities with SSR safety guards
 * Prevents crashes in environments without window object
 */

const isClient = typeof window !== 'undefined';

/**
 * Get item from localStorage
 * @param key - Storage key
 * @returns Parsed value or null if not found/error
 */
export const getItem = <T = any>(key: string): T | null => {
  if (!isClient) return null;

  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    // Handle parse errors or private browsing blocking storage
    return null;
  }
};

/**
 * Set item in localStorage
 * @param key - Storage key
 * @param value - Value to store (will be JSON stringified)
 */
export const setItem = <T = any>(key: string, value: T): void => {
  if (!isClient) return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silent fail on storage full or private browsing
    console.warn(`Failed to save to localStorage: ${key}`);
  }
};

/**
 * Remove item from localStorage
 * @param key - Storage key
 */
export const removeItem = (key: string): void => {
  if (!isClient) return;

  try {
    localStorage.removeItem(key);
  } catch {
    // Silent fail
    console.warn(`Failed to remove from localStorage: ${key}`);
  }
};

/**
 * Clear all items from localStorage
 */
export const clear = (): void => {
  if (!isClient) return;

  try {
    localStorage.clear();
  } catch {
    console.warn('Failed to clear localStorage');
  }
};
