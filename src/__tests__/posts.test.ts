import { TAG_LABELS } from '@/lib/posts'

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
  })
})
