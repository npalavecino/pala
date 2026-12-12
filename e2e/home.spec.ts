import { test, expect } from '@playwright/test'

test('home page loads correctly', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('body')).toBeVisible()
})

test('navigation links are present', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation')
  await expect(nav.getByRole('link', { name: 'Posts' })).toBeVisible()
  await expect(nav.getByRole('link', { name: 'Hablemos', exact: true })).toBeVisible()
})

test('hero section renders name', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Nicolás Palavecino/i })).toBeVisible()
})

test('version endpoint reports the deployed image and is not cached', async ({ request }) => {
  const res = await request.get('/api/version')
  expect(res.status()).toBe(200)
  expect(res.headers()['cache-control']).toContain('no-store')
  expect(await res.json()).toEqual({ version: expect.any(String) })
})
