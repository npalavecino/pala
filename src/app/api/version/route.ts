// Versión desplegada (tag de la imagen, ej. "sha-1a2b3c4").
// El pipeline la consulta para confirmar que el VPS ya tomó la imagen nueva.
export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json(
    { version: process.env.APP_VERSION ?? 'dev' },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
