import type { Photo } from './photoStore'

export type SortOrder = 'newest' | 'oldest' | 'name-asc' | 'name-desc'

export function filterAndSortPhotos(
  photos: Photo[],
  query: string,
  typeFilter: string,
  sortOrder: SortOrder,
): Photo[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()

    return photos
    .filter((photo) =>
      photo.name.toLocaleLowerCase().includes(normalizedQuery),
    )
    .filter((photo) =>
      typeFilter === 'all' || photo.type === typeFilter,
    )
    .toSorted((a, b) => {
      if (sortOrder === 'name-asc') {
        return a.name.localeCompare(
          b.name, undefined, { sensitivity: 'base' },
        )
      }

      if (sortOrder === 'name-desc') {
        return b.name.localeCompare(
          a.name, undefined, { sensitivity: 'base' },
        )
      }

      return sortOrder === 'newest'
        ? b.dateAdded - a.dateAdded
        : a.dateAdded - b.dateAdded
    })
}

const MAX_FILE_SIZE = 10 * 1024 * 1024
const SUPPORTED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
])

export function validateFile(file: File): string | undefined {
  if (!SUPPORTED_TYPES.has(file.type.toLowerCase())) {
    return 'is not a supported image type (JPEG, PNG, or WebP).'
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'is larger than the 10 MB limit.'
  }

  return undefined
}