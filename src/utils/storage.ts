import type { StoredData, ImageTag } from '../types';

const STORAGE_KEY = 'gocdecor-image-tags';

/**
 * Save image and tags to localStorage
 */
export function saveToStorage(image: string | null, tags: ImageTag[]): void {
  try {
    const data: StoredData = {
      image,
      tags,
      updatedAt: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

/**
 * Load image and tags from localStorage
 */
export function loadFromStorage(): StoredData | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as StoredData;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
}

/**
 * Clear all stored data
 */
export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
