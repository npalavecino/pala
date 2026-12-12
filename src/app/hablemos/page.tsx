import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hablemos',
  description: 'Asesoría, consultoría, mentoría y charlas con Nicolás Palavecino — Director de TI y líder de ingeniería.',
  alternates: { canonical: '/hablemos' },
}

const SERVICES_INFO = [
  {
    title: 'Asesoría',
    desc: 'Acompañamiento continuo para CTOs, IT Directors y founders técnicos. Foco en decisiones estratégicas, arquitectura organizacional y cultura de ingeniería.',
  },
  {
    title: 'Consultoría',
    desc: 'Proyectos puntuales con entregables claros. Diagnóstico de plataformas, definición de SLOs, procesos de SRE o modernización de infraestructura.',
  },
  {
    title: 'Mentoría',
    desc: 'Para ingenieros que quieren crecer hacia roles de liderazgo. Sesiones 1:1 con foco en habilidades de gestión, comunicación y toma de decisiones.',
  },
  {
    title: 'Charlas',
    desc: 'Charlas y keynotes sobre SRE, liderazgo de ingeniería, observabilidad y plataformas. Disponible para conferencias, meetups y eventos corporativos.',
  },
]

export default function HablemosPage() {
  return (
    <>
      <Nav />
      <main className="max-w-2xl mx-auto px-6">

        {/* Header */}
        <section className="pt-16 pb-12 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-4">
            Hablemos
          </p>
          <h1 className="text-3xl font-medium tracking-tight mb-4">
            Trabajemos juntos
          </h1>
          <p className="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-lg">
            Si estás construyendo un equipo de ingeniería, modernizando tu plataforma
            o querés crecer como líder técnico, puedo ayudarte.
          </p>
        </section>

        {/* Servicios */}
        <section className="py-14 border-b border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-6">
            Cómo puedo ayudarte
          </p>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {SERVICES_INFO.map((s) => (
              <div key={s.title} className="py-5">
                <p className="text-sm font-medium mb-1.5">{s.title}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Formulario */}
        <section className="py-14">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-8">
            Escribime
          </p>
          <ContactForm />
        </section>

        {/* Contacto directo */}
        <section className="pb-14 border-t border-zinc-100 dark:border-zinc-800 pt-10">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase mb-4">
            Contacto directo
          </p>
          <div className="flex flex-col gap-2">
            <a
              href="mailto:hola@nmpalavecinov.com"
              className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              hola@nmpalavecinov.com
            </a>
            <a
              href="https://linkedin.com/in/nmpalavecino"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              linkedin.com/in/nmpalavecino
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
