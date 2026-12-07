import { test, expect } from '@playwright/test'

test('renders the Vue welcome page and navigates between the starter routes', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'You did it!', exact: true })).toBeVisible()

  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { name: 'This is an about page' })).toBeVisible()

  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { name: 'Documentation', exact: true })).toBeVisible()
})
