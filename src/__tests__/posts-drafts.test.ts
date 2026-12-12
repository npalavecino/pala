import { getAllSlugs, getAllPosts, formatDate } from '@/lib/posts'

const FILES: Record<string, string> = {
  'publicado.mdx': '---\ntitle: "A"\nexcerpt: "a"\ndate: "2025-01-06"\ntag: "sre"\npublished: true\n---\nTexto',
  'borrador.mdx': '---\ntitle: "B"\nexcerpt: "b"\ndate: "2025-01-13"\ntag: "sre"\npublished: false\n---\nTexto',
}

jest.mock('fs', () => ({
  readdirSync: () => ['publicado.mdx', 'borrador.mdx', '_template.mdx'],
  readFileSync: (p: string) => FILES[p.split('/').pop() as string] ?? '',
  existsSync: () => true,
}))

describe('drafts', () => {
  it('getAllSlugs excludes unpublished posts', () => {
    expect(getAllSlugs()).toEqual(['publicado'])
  })

  it('getAllPosts excludes unpublished posts', () => {
    expect(getAllPosts().map((p) => p.slug)).toEqual(['publicado'])
  })
})

describe('formatDate', () => {
  // jest.config.ts fija TZ=America/Santiago (detrás de UTC) para detectar el bug también en CI
  it('shows the frontmatter day regardless of local timezone', () => {
    // El bug original mostraba "5 de enero" para "2025-01-06" en Chile (UTC-3)
    expect(formatDate('2025-01-06')).toBe('6 de enero de 2025')
  })

  it('supports short month format', () => {
    expect(formatDate('2025-01-06', 'short')).toMatch(/^6 (de )?ene/)
  })
})
