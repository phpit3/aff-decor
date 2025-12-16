import type { ImageTag } from '../types';

interface ExportData {
  version: string;
  exportedAt: string;
  image: string | null;
  tags: ImageTag[];
}

/**
 * Export image and tags as a downloadable JSON file
 */
export function exportAsJson(image: string | null, tags: ImageTag[]): void {
  const exportData: ExportData = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    image,
    tags,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `gocdecor-tags-${Date.now()}.json`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Import image and tags from a JSON file
 */
export function importFromJson(
  file: File
): Promise<{ image: string | null; tags: ImageTag[] }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string) as ExportData;

        // Validate the imported data
        if (!data.tags || !Array.isArray(data.tags)) {
          throw new Error('Invalid format: tags array is required');
        }

        // Validate each tag has required fields
        for (const tag of data.tags) {
          if (
            typeof tag.id !== 'string' ||
            typeof tag.x !== 'number' ||
            typeof tag.y !== 'number' ||
            typeof tag.label !== 'string'
          ) {
            throw new Error('Invalid tag format');
          }
        }

        resolve({
          image: data.image ?? null,
          tags: data.tags,
        });
      } catch (error) {
        reject(
          new Error(
            `Failed to parse JSON: ${error instanceof Error ? error.message : 'Unknown error'}`
          )
        );
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
