import { expect, test } from '@playwright/test'

/* A solution opens on its own phase; the others open to show their stages. */

test('phases lead, and open to show their stages', async ({ page }) => {
  await page.goto('/solutions/s_support?tour=off')
  const deliver = page.getByRole('button', { name: 'Deliver phase: Validate · 2 of 3' })
  await expect(deliver).toHaveAttribute('aria-expanded', 'true')

  await page.getByRole('button', { name: 'Plan phase: Complete' }).click()
  await expect(deliver).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('button', { name: 'Design: complete' }).click()
  await expect(page.getByRole('dialog')).toContainText('Design stage')

  // The Hub filters by phase.
  await page.goto('/solutions?stage=plan&tour=off')
  await expect(page.getByText('3 of 8 solutions')).toBeVisible()
})
