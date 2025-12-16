/**
 * Represents a single tag/marker on an image
 */
export interface ImageTag {
  id: string;
  x: number; // 0-100 percentage from left
  y: number; // 0-100 percentage from top
  label: string;
  createdAt: number;
}

/**
 * Represents an image with its associated tags
 */
export interface TaggedImage {
  id: string;
  src: string; // base64 data URL
  tags: ImageTag[];
}

/**
 * Data structure for localStorage persistence
 */
export interface StoredData {
  image: string | null;
  tags: ImageTag[];
  updatedAt: number;
}

/**
 * Position for pending tag (before label is entered)
 */
export interface PendingTagPosition {
  x: number;
  y: number;
}
