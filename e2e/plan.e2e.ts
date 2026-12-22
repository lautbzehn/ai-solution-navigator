import { expect, test } from '@playwright/test'

/* Open work comes first and finished work is folded, but a search still finds
   it. Each activity shows its architect skills, which lead to the full list. */

test('the plan leads with what is left, and skills link to the framework', async ({ page }) => {
  await page.goto('/solutions/s_support/work?tour=off')
  const main = page.getByRole('main')
  const finished = main.getByRole('button', { name: /^Finished \d+/ })
  const security = main.getByRole('button', { name: 'Complete security review', exact: true })

  await expect(main.getByRole('heading', { name: /^Needed for the gate 3/ })).toBeVisible()
  await expect(security).toHaveCount(0)
  await finished.click()
  await expect(security).toBeVisible()
  await finished.click()

  await main.getByRole('textbox', { name: 'Filter activities' }).fill('security review')
  await security.click()

  const drawer = page.getByRole('dialog', { name: 'Complete security review' })
  await expect(drawer).toContainText('Prompt Injection Surface and Controls')
  await drawer.getByRole('link', { name: 'See all the skills' }).click()
  await expect(page.getByRole('button', { name: /^Architect skills/ })).toHaveAttribute('aria-expanded', 'true')
  await page.locator('#skills').getByRole('button', { name: 'Build: Engineer prompts and context' }).first().click()
  await expect(page.getByRole('tab', { name: /Build/ })).toHaveAttribute('aria-selected', 'true')
})
