import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const POSTS_DIR = path.join(process.cwd(), 'src/content/posts')

export const SITE_URL = 'https://nmpalavecinov.com'
export const AUTHOR_NAME = 'Nicolás Palavecino'

export type Tag = 'sre' | 'leadership' | 'platform' | 'strategy'

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  date: string
  tag: Tag
  coverImage?: string
  readingTime: number
  published: boolean
}

export interface Post extends PostMeta {
  content: string
}

export const TAG_LABELS: Record<Tag, string> = {
  sre: 'SRE',
  leadership: 'Liderazgo',
  platform: 'Plataforma',
  strategy: 'Estrategia',
}

export const TAG_GRADIENTS: Record<Tag, string> = {
  sre: 'from-violet-100 via-violet-50 to-indigo-50 dark:from-violet-950 dark:via-violet-900 dark:to-indigo-950',
  leadership: 'from-emerald-100 via-emerald-50 to-teal-50 dark:from-emerald-950 dark:via-emerald-900 dark:to-teal-950',
  platform: 'from-blue-100 via-blue-50 to-cyan-50 dark:from-blue-950 dark:via-blue-900 dark:to-cyan-950',
  strategy: 'from-amber-100 via-amber-50 to-orange-50 dark:from-amber-950 dark:via-amber-900 dark:to-orange-950',
}

function parsePost(filename: string): Post | null {
  if (filename.startsWith('_')) return null

  const slug = filename.replace(/\.mdx$/, '')
  const fullPath = path.join(POSTS_DIR, filename)
  const raw = fs.readFileSync(fullPath, 'utf-8')
  const { data, content } = matter(raw)

  if (!data.published) return null

  const stats = readingTime(content)

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    tag: data.tag as Tag,
    coverImage: data.coverImage || undefined,
    readingTime: Math.ceil(stats.minutes),
    published: data.published,
    content,
  }
}

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.mdx'))

  return files
    .map(parsePost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(({ content: _content, ...meta }) => meta)
}

export function getPostBySlug(slug: string): Post | null {
  const filename = `${slug}.mdx`
  const fullPath = path.join(POSTS_DIR, filename)

  if (!fs.existsSync(fullPath)) return null

  return parsePost(filename)
}

export function getPostsByTag(tag: Tag): PostMeta[] {
  return getAllPosts().filter(p => p.tag === tag)
}

export function getAllTags(): Tag[] {
  const tags = getAllPosts().map(p => p.tag)
  return [...new Set(tags)]
}

export function getAllSlugs(): string[] {
  return getAllPosts().map(p => p.slug)
}

/**
 * Formatea una fecha `YYYY-MM-DD` del frontmatter.
 * Se interpreta y muestra en UTC: sin esto, en zonas horarias detrás de UTC
 * (ej. Chile) la fecha aparece un día antes.
 */
export function formatDate(dateStr: string, month: 'long' | 'short' = 'long'): string {
  return new Date(dateStr).toLocaleDateString('es-CL', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  })
}
