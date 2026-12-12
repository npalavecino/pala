export const SERVICES = [
  { id: 'advisory', label: 'Asesoría', desc: 'Acompañamiento estratégico para líderes tech' },
  { id: 'consulting', label: 'Consultoría', desc: 'Proyectos puntuales de arquitectura o procesos' },
  { id: 'mentoring', label: 'Mentoría', desc: 'Para ingenieros que quieren crecer a roles de liderazgo' },
  { id: 'speaking', label: 'Charlas', desc: 'Charlas y keynotes sobre SRE, liderazgo y plataformas' },
] as const

export type ServiceId = (typeof SERVICES)[number]['id']

export interface ContactInput {
  service: string
  name: string
  email: string
  message: string
}

export const MAX_LENGTHS = { name: 120, email: 200, message: 5000 } as const

/** Validación compartida entre el formulario (cliente) y la API (servidor). */
export function validateContact(input: ContactInput): Record<string, string> {
  const errors: Record<string, string> = {}
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()

  if (!name) errors.name = 'Tu nombre es requerido'
  else if (name.length > MAX_LENGTHS.name) errors.name = 'El nombre es demasiado largo'

  if (!email) errors.email = 'El email es requerido'
  else if (email.length > MAX_LENGTHS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Email inválido'

  if (!message) errors.message = 'Contame de qué se trata'
  else if (message.length > MAX_LENGTHS.message) errors.message = 'El mensaje es demasiado largo'

  if (!SERVICES.some((s) => s.id === input.service)) errors.service = 'Elegí un tipo de colaboración'

  return errors
}

export function serviceLabel(id: string): string {
  return SERVICES.find((s) => s.id === id)?.label ?? id
}
