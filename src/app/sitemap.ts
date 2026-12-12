import type { MetadataRoute } from 'next'
import { getAllPosts, SITE_URL } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const latest = posts[0]?.date

  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/posts`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/hablemos`, changeFrequency: 'monthly', priority: 0.6 },
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
