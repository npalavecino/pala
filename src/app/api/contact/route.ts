import { validateContact, serviceLabel } from '@/lib/contact'

// Límite simple en memoria: 5 envíos por IP cada 10 minutos.
// Suficiente para un único contenedor; se reinicia con cada deploy.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

function json(body: unknown, status: number) {
  return Response.json(body, { status })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Solicitud inválida' }, 400)
  }

  const input = {
    service: String(body.service ?? ''),
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    message: String(body.message ?? ''),
  }

  // Honeypot: un campo oculto que solo completan los bots. Fingimos éxito.
  if (body.website) return json({ ok: true }, 200)

  const errors = validateContact(input)
  if (Object.keys(errors).length > 0) return json({ errors }, 400)

  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  if (isRateLimited(ip)) {
    return json({ error: 'Demasiados mensajes. Probá de nuevo en unos minutos.' }, 429)
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error('[contact] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL')
    return json({ error: 'El formulario no está disponible. Escribime directo por email.' }, 503)
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: input.email.trim(),
      subject: `[Web] ${serviceLabel(input.service)} — ${input.name.trim()}`,
      text: [
        `Servicio: ${serviceLabel(input.service)}`,
        `Nombre: ${input.name.trim()}`,
        `Email: ${input.email.trim()}`,
        '',
        input.message.trim(),
      ].join('\n'),
    }),
  })

  if (!res.ok) {
    console.error('[contact] Resend respondió', res.status, await res.text())
    return json({ error: 'No pude enviar el mensaje. Probá de nuevo o escribime por email.' }, 502)
  }

  return json({ ok: true }, 200)
}
