'use client'

import { useState } from 'react'
import { SERVICES, validateContact } from '@/lib/contact'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [service, setService] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = {
      service,
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
      website: String(data.get('website') ?? ''),
    }
    const errs = validateContact(payload)

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setState('loading')
    setErrors({})
    setSubmitError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = await res.json().catch(() => ({}))

      if (!res.ok) {
        if (body.errors) setErrors(body.errors)
        setSubmitError(body.error ?? 'No pude enviar el mensaje. Probá de nuevo.')
        setState('error')
        return
      }

      setState('success')
    } catch {
      setSubmitError('Sin conexión. Revisá tu red y probá de nuevo.')
      setState('error')
    }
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

      {/* Honeypot anti-spam: oculto para personas, los bots lo completan */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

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

      {submitError && (
        <p role="alert" className="text-sm text-red-500">{submitError}</p>
      )}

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
