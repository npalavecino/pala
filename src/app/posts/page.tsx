import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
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

function formatDate(dateStr: string): string {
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

          <div className="flex flex-col gap-1">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group flex items-start gap-4 py-5 border-b border-zinc-100 dark:border-zinc-800 hover:opacity-70 transition-opacity"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs px-2.5 py-0.5 rounded-md font-medium ${TAG_STYLES[post.tag]}`}>
                      {TAG_LABELS[post.tag]}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {formatDate(post.date)}
                    </span>
                  </div>
                  <p className="text-base font-medium mb-1.5">
                    {post.title}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <span className="text-xs text-zinc-400 whitespace-nowrap mt-7">
                  {post.readingTime} min
                </span>
              </Link>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
