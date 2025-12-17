/**
 * E-commerce platform types for product links
 */
export type Platform = 'shopee' | 'tiki' | 'lazada' | 'tiktok' | 'amazon' | 'other';

/**
 * Product information for tagged items
 */
export interface ProductInfo {
  image?: string;        // Product image URL or base64
  platform?: Platform;   // E-commerce platform
  title?: string;        // Product title
  description?: string;  // Short description
  price?: string;        // Formatted price (e.g., "₫299.000")
  link?: string;         // Product link URL
}

/**
 * Represents a single tag/marker on an image
 */
export interface ImageTag {
  id: string;
  x: number; // 0-100 percentage from left
  y: number; // 0-100 percentage from top
  label: string;
  product?: ProductInfo; // Optional rich product info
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
