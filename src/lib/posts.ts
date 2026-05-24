import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const POSTS_DIR = path.join(process.cwd(), 'src/content/posts')

export type Tag = 'sre' | 'leadership' | 'platform' | 'strategy'

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  date: string
  tag: Tag
  readingTime: number
  published: boolean
}

export interface Post extends PostMeta {
  content: string
}

export const TAG_LABELS: Record<Tag, string> = {
  sre: 'SRE',
  leadership: 'Leadership',
  platform: 'Platform',
  strategy: 'Strategy',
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
  return fs
    .readdirSync(POSTS_DIR)
    .filter(f => f.endsWith('.mdx') && !f.startsWith('_'))
    .map(f => f.replace(/\.mdx$/, ''))
}
