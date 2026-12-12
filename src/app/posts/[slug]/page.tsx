import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import PostCover from '@/components/PostCover'
import { getPostBySlug, getAllSlugs, formatDate, TAG_LABELS, SITE_URL, AUTHOR_NAME } from '@/lib/posts'
import type { Tag } from '@/lib/posts'
import type { Metadata } from 'next'

const TAG_STYLES: Record<Tag, string> = {
  sre: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
  leadership: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  platform: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  strategy: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
}

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Post no encontrado' }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `/posts/${post.slug}`,
      publishedTime: post.date,
      authors: [AUTHOR_NAME],
    },
  }
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: 'es',
    url: `${SITE_URL}/posts/${post.slug}`,
    image: `${SITE_URL}/posts/${post.slug}/opengraph-image`,
    author: { '@type': 'Person', name: AUTHOR_NAME, url: SITE_URL },
  }

  return (
    <>
      {/* JSON-LD con datos propios del frontmatter; `<` se escapa para impedir cerrar el <script>. */}
      <script
        type="application/ld+json"
        // nosemgrep
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main className="max-w-2xl mx-auto px-6">

        <div className="pt-10 pb-2">
          <Link
            href="/posts"
            className="text-sm text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1.5"
          >
            ← Todos los posts
          </Link>
        </div>

        <div className="mt-6 rounded-xl overflow-hidden border border-zinc-100 dark:border-zinc-800">
          <PostCover
            tag={post.tag}
            coverImage={post.coverImage}
            title={post.title}
            size="lg"
          />
        </div>

        <header className="pt-8 pb-10 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs px-2.5 py-0.5 rounded-md font-medium ${TAG_STYLES[post.tag]}`}>
              {TAG_LABELS[post.tag]}
            </span>
          </div>
          <h1 className="text-3xl font-medium tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readingTime} min de lectura</span>
            <span>·</span>
            <span>Nicolás Palavecino</span>
          </div>
        </header>

        <article className="py-10 prose prose-zinc dark:prose-invert prose-headings:font-medium prose-headings:tracking-tight prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-base prose-p:leading-relaxed prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-pre:bg-zinc-50 dark:prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-zinc-800 prose-pre:rounded-lg prose-code:text-sm prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100 prose-a:text-zinc-900 dark:prose-a:text-zinc-100 prose-a:underline prose-a:underline-offset-2 prose-img:rounded-lg prose-img:border prose-img:border-zinc-200 dark:prose-img:border-zinc-800 max-w-none">
          <MDXRemote source={post.content} />
        </article>

        <div className="py-10 border-t border-zinc-100 dark:border-zinc-800">
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-8 flex items-center justify-between gap-6">
            <div>
              <p className="text-base font-medium mb-1">¿Te resultó útil?</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Escribime si querés hablar más sobre este tema.
              </p>
            </div>
            <Link
              href="/hablemos"
              className="text-sm font-medium px-5 py-2.5 border border-zinc-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
            >
              Hablemos
            </Link>
          </div>
        </div>

      </main>
      <Footer />
    </>
  )
}
