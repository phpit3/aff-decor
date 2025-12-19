import type { ImageTag } from '@/types';

/**
 * Space details for post metadata
 */
export interface SpaceDetails {
  title: string;
  description?: string;
  author_name?: string;
  category?: string;
}

/**
 * Export data format v2.0 (with space details)
 */
interface ExportDataV2 {
  version: '2.0';
  exportedAt: string;
  space?: SpaceDetails;
  image: string | null;
  tags: ImageTag[];
}

/**
 * Export data format v1.0 (legacy, image + tags only)
 */
interface ExportDataV1 {
  version: '1.0';
  exportedAt: string;
  image: string | null;
  tags: ImageTag[];
}

type ExportData = ExportDataV1 | ExportDataV2;

/**
 * Import result with optional space details
 */
export interface ImportResult {
  image: string | null;
  tags: ImageTag[];
  space?: SpaceDetails;
}

/**
 * Export image, tags, and space details as a downloadable JSON file
 */
export function exportAsJson(
  image: string | null,
  tags: ImageTag[],
  space?: SpaceDetails
): void {
  const exportData: ExportDataV2 = {
    version: '2.0',
    exportedAt: new Date().toISOString(),
    space,
    image,
    tags,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);

  // Use space title for filename if available
  const filename = space?.title
    ? `gocdecor-${space.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.json`
    : `gocdecor-space-${Date.now()}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Import image, tags, and space details from a JSON file
 * Supports both v1.0 (legacy) and v2.0 formats
 */
export function importFromJson(file: File): Promise<ImportResult> {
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

        // Build result with optional space details (v2.0)
        const result: ImportResult = {
          image: data.image ?? null,
          tags: data.tags,
        };

        // Extract space details if v2.0 format
        if (data.version === '2.0' && 'space' in data && data.space) {
          // Validate space has required title field
          if (typeof data.space.title !== 'string' || !data.space.title.trim()) {
            throw new Error('Invalid space format: title is required');
          }
          result.space = data.space;
        }

        resolve(result);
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
