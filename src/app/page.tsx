import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getAllPosts, TAG_LABELS } from '@/lib/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nicolás Palavecino — Director de TI',
  description: 'Construyendo plataformas confiables, equipos de alto rendimiento y el futuro del liderazgo tecnológico.',
}

const TAG_LABELS_LOCAL: Record<string, string> = {
  sre: 'SRE',
  leadership: 'Liderazgo',
  platform: 'Plataforma',
  strategy: 'Estrategia',
}

const CREENCIAS = [
  {
    title: 'La confiabilidad es un resultado de negocio',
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

const ESPECIALIDADES = [
  { name: 'Ingeniería de Confiabilidad (SRE)', tags: ['SLOs', 'Observabilidad', 'Gestión de incidentes'] },
  { name: 'Ingeniería de Plataformas', tags: ['Docker', 'Kubernetes', 'IaC'] },
  { name: 'Liderazgo de Ingeniería', tags: ['Formación de equipos', 'Contratación', 'Cultura'] },
  { name: 'Estrategia Tecnológica', tags: ['Roadmaps', 'Stakeholders', 'OKRs'] },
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
            ./nmpalavecino
          </p>
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-medium tracking-tight leading-tight mb-4">
                Nicolás<br />Palavecino
              </h1>
              <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5 max-w-md">
                Construyendo plataformas confiables, equipos de alto rendimiento y el futuro del liderazgo tecnológico.
              </p>
              <div className="flex gap-2 flex-wrap mb-6">
                {['VP of Engineering', 'Platform Strategy', 'Operational Excellence'].map((r) => (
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
                  Leer el blog
                </Link>
                <Link
                  href="/hablemos"
                  className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1"
                >
                  Hablemos →
                </Link>
              </div>
            </div>
            <img src="/images/profile.jpg" alt="Nicolás Palavecino" className="w-36 h-36 rounded-full flex-shrink-0 object-cover" />
          </div>
        </section>

        {/* ── Lo que creo ── */}
        <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-6">
            Lo que creo
          </p>
          <div className="grid grid-cols-2 gap-px bg-zinc-100 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 rounded-xl overflow-hidden">
            {CREENCIAS.map((b) => (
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

        {/* ── Especialidades ── */}
        <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-6">
            Áreas de especialización
          </p>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {ESPECIALIDADES.map((e) => (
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

        {/* ── Posts recientes ── */}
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
                    <p className="text-xs text-zinc-400 mt-1">{post.excerpt?.slice(0, 80)}...</p>
                  </div>
                  <span className="text-xs text-zinc-400 ml-4 whitespace-nowrap">
                    {post.readingTime} min
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section className="py-14">
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-8 flex items-center justify-between gap-6">
            <div>
              <p className="text-base font-medium mb-1">Trabajemos juntos</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Asesoría · Consultoría · Mentoría · Charlas
              </p>
            </div>
            <Link
              href="/hablemos"
              className="text-sm font-medium px-5 py-2.5 border border-zinc-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
            >
              Hablemos
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
