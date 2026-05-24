import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getAllPosts } from '@/lib/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nicolás Palavecino — IT Director',
  description: 'Building reliable platforms, high-performing teams, and the future of technology leadership.',
}

const TAG_STYLES: Record<string, string> = {
  sre: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
  leadership: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  platform: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  strategy: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
}

const TAG_LABELS: Record<string, string> = {
  sre: 'SRE',
  leadership: 'Leadership',
  platform: 'Platform',
  strategy: 'Strategy',
}

const BELIEFS = [
  {
    title: 'Reliability es un resultado de negocio',
    desc: 'No una métrica técnica. El uptime no significa nada si tus usuarios no confían en la plataforma.',
  },
  {
    title: 'Equipos sobre herramientas',
    desc: 'La mejor arquitectura falla sin las personas correctas. Construyo las dos cosas.',
  },
  {
    title: 'Observabilidad antes que automatización',
    desc: 'No podés automatizar lo que no podés medir. Instrumentá primero.',
  },
  {
    title: 'Despacio es suave, suave es rápido',
    desc: 'Apurarse crea deuda técnica. La ejecución deliberada se acumula con el tiempo.',
  },
]

const EXPERTISE = [
  { name: 'Site Reliability Engineering', tags: ['SLOs', 'Observabilidad', 'Incident Mgmt'] },
  { name: 'Platform Engineering', tags: ['Docker', 'Kubernetes', 'IaC'] },
  { name: 'Engineering Leadership', tags: ['Team Building', 'Hiring', 'Cultura'] },
  { name: 'Technology Strategy', tags: ['Roadmaps', 'Stakeholders', 'OKRs'] },
]

export default function HomePage() {
  const posts = getAllPosts().slice(0, 4)

  return (
    <>
      <Nav />
      <main className="max-w-2xl mx-auto px-6">

        {/* ── Hero ── */}
        <section className="pt-16 pb-12 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-5">
            #nmpalavecino
          </p>
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-medium tracking-tight leading-tight mb-4">
                Nicolás<br />Palavecino
              </h1>
              <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5 max-w-md">
                Building reliable platforms, high-performing teams, and the future of technology leadership.
              </p>
              <div className="flex gap-2 flex-wrap mb-6">
                {['IT Director', 'Engineer', 'SRE'].map((r) => (
                  <span
                    key={r}
                    className="text-xs px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 font-medium tracking-wide uppercase"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/posts"
                  className="text-sm font-medium px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                >
                  leer el blog
                </Link>
                <Link
                  href="/hablemos"
                  className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1"
                >
                  work with me →
                </Link>
              </div>
            </div>
            <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-xl font-medium text-zinc-400 flex-shrink-0">
              NP
            </div>
          </div>
        </section>

        {/* ── What I believe ── */}
        <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-6">
            What I believe
          </p>
          <div className="grid grid-cols-2 gap-px bg-zinc-100 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 rounded-xl overflow-hidden">
            {BELIEFS.map((b) => (
              <div
                key={b.title}
                className="bg-white dark:bg-zinc-950 p-5"
              >
                <p className="text-sm font-medium mb-1.5">{b.title}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Expertise ── */}
        <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-6">
            Areas of expertise
          </p>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {EXPERTISE.map((e) => (
              <div key={e.name} className="flex items-baseline justify-between py-4">
                <span className="text-sm font-medium">{e.name}</span>
                <div className="flex gap-3">
                  {e.tags.map((t) => (
                    <span key={t} className="text-xs text-zinc-400">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Recent posts ── */}
        {posts.length > 0 && (
          <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-baseline justify-between mb-6">
              <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase">
                Posts recientes
              </p>
              <Link
                href="/posts"
                className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                ver todos →
              </Link>
            </div>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/posts/${post.slug}`}
                  className="flex items-baseline justify-between py-4 hover:opacity-60 transition-opacity group"
                >
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-wide mb-1">
                      {TAG_LABELS[post.tag] ?? post.tag}
                    </p>
                    <p className="text-sm font-medium">{post.title}</p>
                  </div>
                  <span className="text-xs text-zinc-400 ml-4 whitespace-nowrap">
                    {post.readingTime} min
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA contacto ── */}
        <section className="py-14">
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-8 flex items-center justify-between gap-6">
            <div>
              <p className="text-base font-medium mb-1">Trabajemos juntos</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Advisory · Consulting · Mentoring · Speaking
              </p>
            </div>
            <Link
              href="/hablemos"
              className="text-sm font-medium px-5 py-2.5 border border-zinc-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
            >
              escribime
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
