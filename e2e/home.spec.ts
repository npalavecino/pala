import { test, expect } from '@playwright/test'

test('home page loads correctly', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('body')).toBeVisible()
})

test('navigation links are present', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /posts/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /hablemos/i })).toBeVisible()
})

test('hero section renders name', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Nicolás')).toBeVisible()
  await expect(page.getByText('Palavecino')).toBeVisible()
})
