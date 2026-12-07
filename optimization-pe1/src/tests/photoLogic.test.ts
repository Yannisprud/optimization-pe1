import { describe, it, expect } from 'vitest'
import { filterAndSortPhotos, validateFile } from '@/logic/photoLogic'
import type { Photo } from '@//logic/photoStore'

const photos: Photo[] = [
  {
    name: 'Beach.jpg',
    src: 'beach-data',
    type: 'image/jpeg',
    dateAdded: 1000,
  },
  {
    name: 'Mountain.png',
    src: 'mountain-data',
    type: 'image/png',
    dateAdded: 2000,
  },
  {
    name: 'Forest.webp',
    src: 'forest-data',
    type: 'image/webp',
    dateAdded: 3000,
  },
]

describe('photoLogic', () => {
  describe('filterAndSortPhotos', () => {
    it('searches filenames without considering letter case or surrounding whitespace', () => {
      const result = filterAndSortPhotos(
        photos,
        '  BEACH  ',
        'all',
        'newest',
      )

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Beach.jpg')
    })

    it('returns an empty array when no filename matches the search', () => {
      const result = filterAndSortPhotos(
        photos,
        'desert',
        'all',
        'newest',
      )

      expect(result).toHaveLength(0)
    })

    it('filters photos by file type', () => {
      const result = filterAndSortPhotos(
        photos,
        '',
        'image/png',
        'newest',
      )

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Mountain.png')
    })

    it('combines filename search and file type filtering', () => {
      const result = filterAndSortPhotos(
        photos,
        'mountain',
        'image/png',
        'newest',
      )

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Mountain.png')
    })

    it('sorts filenames in ascending order', () => {
      const result = filterAndSortPhotos(
        photos,
        '',
        'all',
        'name-asc',
      )

      expect(result.map(photo => photo.name)).toEqual([
        'Beach.jpg',
        'Forest.webp',
        'Mountain.png',
      ])
    })

    it('sorts filenames in descending order', () => {
      const result = filterAndSortPhotos(
        photos,
        '',
        'all',
        'name-desc',
      )

      expect(result.map(photo => photo.name)).toEqual([
        'Mountain.png',
        'Forest.webp',
        'Beach.jpg',
      ])
    })

    it('sorts photos by newest first', () => {
      const result = filterAndSortPhotos(
        photos,
        '',
        'all',
        'newest',
      )

      expect(result.map(photo => photo.dateAdded)).toEqual([
        3000,
        2000,
        1000,
      ])
    })

    it('sorts photos by oldest first', () => {
      const result = filterAndSortPhotos(
        photos,
        '',
        'all',
        'oldest',
      )

      expect(result.map(photo => photo.dateAdded)).toEqual([
        1000,
        2000,
        3000,
      ])
    })
  })

    describe('validateFile', () => {
    it('accepts a supported image below the 10 MB limit', () => {
      const file = new File(['image'], 'photo.jpg', {
        type: 'image/jpeg',
      })

      expect(validateFile(file)).toBeUndefined()
    })

    it('accepts a supported image exactly at the 10 MB limit', () => {
      const file = new File(
        [new Uint8Array(10 * 1024 * 1024)],
        'photo.jpg',
        { type: 'image/jpeg' },
      )

      expect(validateFile(file)).toBeUndefined()
    })

    it('rejects an image larger than 10 MB', () => {
      const file = new File(
        [new Uint8Array(10 * 1024 * 1024 + 1)],
        'photo.jpg',
        { type: 'image/jpeg' },
      )

      expect(validateFile(file)).toBe(
        'is larger than the 10 MB limit.',
      )
    })

    it('rejects unsupported image types', () => {
      const file = new File(['document'], 'document.pdf', {
        type: 'application/pdf',
      })

      expect(validateFile(file)).toBe(
        'is not a supported image type (JPEG, PNG, or WebP).',
      )
    })
  })
  })