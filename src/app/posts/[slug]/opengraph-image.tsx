import { renderOgImage, OG_SIZE } from '../../_og/template'
import { getAllSlugs, getPostBySlug, TAG_LABELS } from '@/lib/posts'

export const alt = 'Post de Nicolás Palavecino'
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  return renderOgImage({
    eyebrow: post ? TAG_LABELS[post.tag] : 'Blog',
    title: post?.title ?? 'Nicolás Palavecino',
    subtitle: post ? 'Nicolás Palavecino' : undefined,
    accentKey: post?.tag,
  })
}
