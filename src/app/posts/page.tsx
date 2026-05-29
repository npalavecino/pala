import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import PostCover from '@/components/PostCover'
import { getAllPosts, TAG_LABELS } from '@/lib/posts'
import type { Tag } from '@/lib/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Posts',
  description: 'Ideas y reflexiones sobre SRE, liderazgo tecnológico, plataformas y estrategia — por Nicolás Palavecino.',
}

const TAG_STYLES: Record<Tag, string> = {
  sre: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
  leadership: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  platform: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  strategy: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
}

function formatearFecha(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function PostsPage() {
  const posts = getAllPosts()

  return (
    <>
      <Nav />
      <main className="max-w-2xl mx-auto px-6">

        <section className="pt-16 pb-10 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-4">
            Blog
          </p>
          <h1 className="text-3xl font-medium tracking-tight mb-3">
            Posts
          </h1>
          <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Ideas y reflexiones sobre tecnología, liderazgo y plataformas.
          </p>
        </section>

        <section className="py-10">
          {posts.length === 0 && (
            <p className="text-sm text-zinc-400">No hay posts publicados todavía.</p>
          )}

          <div className="flex flex-col gap-5">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group block border border-zinc-100 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-200 hover:shadow-sm"
              >
                <PostCover
                  tag={post.tag}
                  coverImage={post.coverImage}
                  title={post.title}
                />

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-md font-medium ${TAG_STYLES[post.tag]}`}>
                      {TAG_LABELS[post.tag]}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {formatearFecha(post.date)}
                    </span>
                  </div>

                  <h2 className="text-lg font-medium mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400">
                      {post.readingTime} min de lectura
                    </span>
                    <span className="text-xs text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                      leer →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
