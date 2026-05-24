import path from 'path'
import { TAG_LABELS } from '@/lib/posts'
import type { Tag } from '@/lib/posts'

jest.mock('fs', () => ({
  readdirSync: () => [
    'el-futuro-del-sre-es-la-observabilidad-de-negocio.mdx',
    'el-liderazgo-tecnologico-es-un-juego-de-personas.mdx',
    '_template.mdx',
  ],
  readFileSync: (filePath: string) => {
    if (filePath.includes('_template')) return ''
    return `---
title: "Test post"
excerpt: "Test excerpt"
date: "2025-01-06"
tag: "sre"
readingTime: 5
published: true
---

## Test heading

Some content here for reading time calculation.
`
  },
  existsSync: () => true,
}))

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

describe('post functions', () => {
  const { getAllPosts, getPostBySlug, getPostsByTag, getAllTags, getAllSlugs } = require('@/lib/posts')

  it('getAllPosts returns array', () => {
    const posts = getAllPosts()
    expect(Array.isArray(posts)).toBe(true)
  })

  it('getAllPosts excludes template files', () => {
    const posts = getAllPosts()
    posts.forEach((p: any) => {
      expect(p.slug).not.toContain('_template')
    })
  })

  it('getAllPosts returns posts sorted by date descending', () => {
    const posts = getAllPosts()
    for (let i = 1; i < posts.length; i++) {
      expect(new Date(posts[i-1].date).getTime()).toBeGreaterThanOrEqual(new Date(posts[i].date).getTime())
    }
  })

  it('getPostBySlug returns a post', () => {
    const post = getPostBySlug('el-futuro-del-sre-es-la-observabilidad-de-negocio')
    expect(post).not.toBeNull()
    expect(post.title).toBe('Test post')
  })

  it('getPostBySlug returns content', () => {
    const post = getPostBySlug('el-futuro-del-sre-es-la-observabilidad-de-negocio')
    expect(post.content).toContain('Test heading')
  })

  it('getPostsByTag filters correctly', () => {
    const posts = getPostsByTag('sre')
    posts.forEach((p: any) => {
      expect(p.tag).toBe('sre')
    })
  })

  it('getAllTags returns unique tags', () => {
    const tags = getAllTags()
    const unique = [...new Set(tags)]
    expect(tags).toEqual(unique)
  })

  it('getAllSlugs returns array of strings', () => {
    const slugs = getAllSlugs()
    expect(Array.isArray(slugs)).toBe(true)
    slugs.forEach((s: any) => {
      expect(typeof s).toBe('string')
    })
  })

  it('getAllSlugs excludes template', () => {
    const slugs = getAllSlugs()
    slugs.forEach((s: any) => {
      expect(s).not.toContain('_template')
    })
  })
})
