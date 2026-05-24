'use client'

import { useState } from 'react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

const SERVICES = [
  { id: 'advisory', label: 'Advisory', desc: 'Acompañamiento estratégico para líderes tech' },
  { id: 'consulting', label: 'Consulting', desc: 'Proyectos puntuales de arquitectura o procesos' },
  { id: 'mentoring', label: 'Mentoring', desc: 'Para ingenieros que quieren crecer a roles de liderazgo' },
  { id: 'speaking', label: 'Speaking', desc: 'Charlas y keynotes sobre SRE, liderazgo y plataformas' },
]

export default function ContactForm() {
  const [service, setService] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(data: FormData) {
    const e: Record<string, string> = {}
    if (!data.get('name')) e.name = 'Tu nombre es requerido'
    if (!data.get('email')) e.email = 'El email es requerido'
    else if (!/\S+@\S+\.\S+/.test(data.get('email') as string)) e.email = 'Email inválido'
    if (!data.get('message')) e.message = 'Contame de qué se trata'
    if (!service) e.service = 'Elegí un tipo de colaboración'
    return e
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs = validate(data)

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setState('loading')
    setErrors({})

    // Simulación — reemplazar con tu endpoint real
    await new Promise((r) => setTimeout(r, 1200))
    setState('success')
  }

  if (state === 'success') {
    return (
      <div className="py-16 text-center">
        <p className="text-2xl font-medium mb-3">Mensaje enviado</p>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm mx-auto">
          Gracias por escribirme. Te respondo en menos de 48 horas.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">

      {/* Servicio */}
      <div>
        <label className="block text-xs font-medium text-zinc-400 uppercase tracking-widest mb-3">
          Tipo de colaboración
        </label>
        <div className="grid grid-cols-2 gap-2">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => { setService(s.id); setErrors(p => ({ ...p, service: '' })) }}
              className={`text-left p-3 rounded-lg border transition-all ${
                service === s.id
                  ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-900'
                  : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <p className="text-sm font-medium mb-0.5">{s.label}</p>
              <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
            </button>
          ))}
        </div>
        {errors.service && (
          <p className="text-xs text-red-500 mt-2">{errors.service}</p>
        )}
      </div>

      {/* Nombre */}
      <div>
        <label htmlFor="name" className="block text-xs font-medium text-zinc-400 uppercase tracking-widest mb-2">
          Tu nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Nombre y apellido"
          onChange={() => setErrors(p => ({ ...p, name: '' }))}
          className={`w-full px-4 py-3 text-sm border rounded-lg bg-transparent outline-none transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:border-zinc-500 dark:focus:border-zinc-400 ${
            errors.name
              ? 'border-red-300 dark:border-red-800'
              : 'border-zinc-200 dark:border-zinc-800'
          }`}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-xs font-medium text-zinc-400 uppercase tracking-widest mb-2">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="tu@email.com"
          onChange={() => setErrors(p => ({ ...p, email: '' }))}
          className={`w-full px-4 py-3 text-sm border rounded-lg bg-transparent outline-none transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:border-zinc-500 dark:focus:border-zinc-400 ${
            errors.email
              ? 'border-red-300 dark:border-red-800'
              : 'border-zinc-200 dark:border-zinc-800'
          }`}
        />
        {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
      </div>

      {/* Mensaje */}
      <div>
        <label htmlFor="message" className="block text-xs font-medium text-zinc-400 uppercase tracking-widest mb-2">
          ¿De qué se trata?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Contame brevemente tu contexto y qué necesitás..."
          onChange={() => setErrors(p => ({ ...p, message: '' }))}
          className={`w-full px-4 py-3 text-sm border rounded-lg bg-transparent outline-none transition-colors resize-none placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:border-zinc-500 dark:focus:border-zinc-400 ${
            errors.message
              ? 'border-red-300 dark:border-red-800'
              : 'border-zinc-200 dark:border-zinc-800'
          }`}
        />
        {errors.message && <p className="text-xs text-red-500 mt-1.5">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={state === 'loading'}
        className="w-full py-3 text-sm font-medium border border-zinc-900 dark:border-zinc-100 rounded-lg hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {state === 'loading' ? 'Enviando...' : 'Enviar mensaje'}
      </button>

    </form>
  )
}
