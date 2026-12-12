import { validateContact, serviceLabel } from '@/lib/contact'

// Límite simple en memoria: 5 envíos por IP cada 10 minutos.
// Suficiente para un único contenedor; se reinicia con cada deploy.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MAX_TRACKED_IPS = 10_000
const MAX_BODY_BYTES = 16 * 1024
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  // Evita que el Map crezca sin límite (DoS por memoria con IPs distintas)
  if (hits.size >= MAX_TRACKED_IPS) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
    if (hits.size >= MAX_TRACKED_IPS) return true
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

/** Quita saltos de línea y caracteres de control (usado en el asunto del email). */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()
}

function json(body: unknown, status: number) {
  return Response.json(body, { status })
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Solicitud inválida' }, 415)
  }

  // Rechaza cuerpos grandes antes de leerlos (si el cliente declara el tamaño)
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return json({ error: 'Mensaje demasiado grande' }, 413)
  }

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return json({ error: 'Mensaje demasiado grande' }, 413)
    body = JSON.parse(raw)
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('not an object')
  } catch {
    return json({ error: 'Solicitud inválida' }, 400)
  }

  const input = {
    service: String(body.service ?? ''),
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    message: String(body.message ?? ''),
  }

  // El límite va antes de todo, para que también cuente los intentos inválidos y de bots.
  // cf-connecting-ip lo fija Cloudflare; solo es confiable si el origen acepta tráfico
  // únicamente desde Cloudflare (ver docs/SECURITY_ASSESSMENT.md).
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  if (isRateLimited(ip)) {
    return json({ error: 'Demasiados mensajes. Probá de nuevo en unos minutos.' }, 429)
  }

  // Honeypot: un campo oculto que solo completan los bots. Fingimos éxito.
  if (body.website) return json({ ok: true }, 200)

  const errors = validateContact(input)
  if (Object.keys(errors).length > 0) return json({ errors }, 400)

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
      subject: singleLine(`[Web] ${serviceLabel(input.service)} — ${input.name}`),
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
    // No se loguea el cuerpo: podría incluir datos personales del remitente
    console.error('[contact] Resend respondió', res.status)
    return json({ error: 'No pude enviar el mensaje. Probá de nuevo o escribime por email.' }, 502)
  }

  return json({ ok: true }, 200)
}
