import { test, expect } from '@playwright/test'

// Protege contra regresiones: si alguien quita un header en next.config.ts, el pipeline falla.
const REQUIRED_HEADERS: Record<string, RegExp> = {
  'content-security-policy': /frame-ancestors 'none'.*object-src 'none'/,
  'strict-transport-security': /max-age=\d{8,}/,
  'x-content-type-options': /^nosniff$/,
  'x-frame-options': /^DENY$/,
  'referrer-policy': /^strict-origin-when-cross-origin$/,
  'permissions-policy': /camera=\(\)/,
}

for (const path of ['/', '/posts', '/hablemos']) {
  test(`security headers on ${path}`, async ({ request }) => {
    const res = await request.get(path)
    expect(res.status()).toBe(200)
    const headers = res.headers()
    for (const [name, pattern] of Object.entries(REQUIRED_HEADERS)) {
      expect(headers[name], `${name} en ${path}`).toMatch(pattern)
    }
    expect(headers['x-powered-by']).toBeUndefined()
  })
}

test('contact API rejects non-JSON and oversized bodies', async ({ request }) => {
  const notJson = await request.post('/api/contact', {
    headers: { 'content-type': 'text/plain' },
    data: 'hola',
  })
  expect(notJson.status()).toBe(415)

  const huge = await request.post('/api/contact', {
    headers: { 'content-type': 'application/json' },
    data: JSON.stringify({ message: 'a'.repeat(20_000) }),
  })
  expect(huge.status()).toBe(413)
})

// La CSP no debe bloquear nada propio del sitio (hidratación, estilos, imágenes, fuentes)
for (const path of ['/', '/posts', '/posts/el-futuro-del-sre-es-la-observabilidad-de-negocio', '/hablemos']) {
  test(`no CSP violations on ${path}`, async ({ page }) => {
    const violations: string[] = []
    page.on('console', (msg) => {
      if (/Content Security Policy|Refused to/i.test(msg.text())) violations.push(msg.text())
    })
    await page.goto(path, { waitUntil: 'networkidle' })
    expect(violations).toEqual([])
  })
}
