import { useState, useEffect, useCallback } from 'react';
import type { ImageTag, PendingTagPosition, ProductInfo } from '../types';
import { saveToStorage, loadFromStorage, clearStorage } from '../utils/storage';

/**
 * Custom hook for managing image tags with localStorage persistence
 */
export function useImageTags() {
  const [image, setImage] = useState<string | null>(null);
  const [tags, setTags] = useState<ImageTag[]>([]);
  const [pendingTag, setPendingTag] = useState<PendingTagPosition | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Load saved data on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      setImage(saved.image);
      setTags(saved.tags);
    }
  }, []);

  // Auto-save to localStorage on changes (debounced)
  useEffect(() => {
    const timeout = setTimeout(() => {
      saveToStorage(image, tags);
    }, 500);

    return () => clearTimeout(timeout);
  }, [image, tags]);

  // Start adding a new tag at position
  const startAddTag = useCallback((x: number, y: number) => {
    console.log(x, y);
    setEditingId(null); // Close any editing form
    setPendingTag({ x, y });
  }, []);

  // Confirm the pending tag with a label and optional product info
  const confirmTag = useCallback(
    (label: string, product?: ProductInfo) => {
      if (!pendingTag) return;

      const newTag: ImageTag = {
        id: crypto.randomUUID(),
        x: pendingTag.x,
        y: pendingTag.y,
        label,
        product,
        createdAt: Date.now(),
      };

      setTags((prev) => [...prev, newTag]);
      setPendingTag(null);
    },
    [pendingTag]
  );

  // Cancel adding new tag
  const cancelPendingTag = useCallback(() => {
    setPendingTag(null);
  }, []);

  // Start editing an existing tag
  const startEditTag = useCallback((id: string) => {
    setPendingTag(null); // Close any pending form
    setEditingId(id);
  }, []);

  // Update an existing tag's label and product info
  const updateTag = useCallback((id: string, label: string, product?: ProductInfo) => {
    setTags((prev) =>
      prev.map((tag) => (tag.id === id ? { ...tag, label, product } : tag))
    );
    setEditingId(null);
  }, []);

  // Cancel editing
  const cancelEditTag = useCallback(() => {
    setEditingId(null);
  }, []);

  // Delete a tag
  const deleteTag = useCallback((id: string) => {
    setTags((prev) => prev.filter((tag) => tag.id !== id));
    setEditingId(null);
  }, []);

  // Clear all data
  const clearAll = useCallback(() => {
    setImage(null);
    setTags([]);
    setPendingTag(null);
    setEditingId(null);
    clearStorage();
  }, []);

  // Set new image (clears existing tags)
  const setNewImage = useCallback((src: string) => {
    setImage(src);
    setTags([]);
    setPendingTag(null);
    setEditingId(null);
  }, []);

  // Import tags (replace current data)
  const importData = useCallback(
    (importedImage: string | null, importedTags: ImageTag[]) => {
      setImage(importedImage);
      setTags(importedTags);
      setPendingTag(null);
      setEditingId(null);
    },
    []
  );

  return {
    // State
    image,
    tags,
    pendingTag,
    editingId,
    // Actions
    setNewImage,
    startAddTag,
    confirmTag,
    cancelPendingTag,
    startEditTag,
    updateTag,
    cancelEditTag,
    deleteTag,
    clearAll,
    importData,
  };
}
