import { TAG_LABELS } from '@/lib/posts'
import type { Tag } from '@/lib/posts'

describe('posts lib', () => {
  describe('TAG_LABELS', () => {
    it('has label for sre', () => {
      expect(TAG_LABELS['sre']).toBe('SRE')
    })

    it('has label for leadership', () => {
      expect(TAG_LABELS['leadership']).toBe('Leadership')
    })

    it('has label for platform', () => {
      expect(TAG_LABELS['platform']).toBe('Platform')
    })

    it('has label for strategy', () => {
      expect(TAG_LABELS['strategy']).toBe('Strategy')
    })

    it('has exactly 4 tags', () => {
      expect(Object.keys(TAG_LABELS)).toHaveLength(4)
    })

    it('all tag values are non-empty strings', () => {
      Object.values(TAG_LABELS).forEach(label => {
        expect(typeof label).toBe('string')
        expect(label.length).toBeGreaterThan(0)
      })
    })

    it('SRE tag is uppercase', () => {
      expect(TAG_LABELS['sre']).toBe(TAG_LABELS['sre'].toUpperCase())
    })

    it('returns correct label for each valid tag', () => {
      const tags: Tag[] = ['sre', 'leadership', 'platform', 'strategy']
      const expected = ['SRE', 'Leadership', 'Platform', 'Strategy']
      tags.forEach((tag, i) => {
        expect(TAG_LABELS[tag]).toBe(expected[i])
      })
    })
  })
})
