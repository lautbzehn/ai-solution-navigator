import { expect, test } from '@playwright/test'

/* The Knowledge Assistant is in Design with its hosting and runtime undecided.
   Record them, and the Design gate stops asking. */

test('recording the architecture meets the Design gate requirement', async ({ page }) => {
  await page.goto('/solutions/s_knowledge?tour=off')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI Employee Knowledge Assistant')

  await page.getByRole('button', { name: /^Review gate · 5 open/ }).first().click()
  await expect(page.getByRole('dialog')).toContainText('Still open: hosting platform, runtime, trade-off')
  await page.keyboard.press('Escape')

  // The record has its own section on the Overview, with its own form.
  await page.getByRole('button', { name: 'Record the architecture' }).last().click()
  const sheet = page.getByRole('dialog', { name: 'Architecture record' })
  await sheet.getByLabel('Hosting platform').selectOption('claude_api')
  await sheet.getByLabel('Runtime').selectOption('messages_api')
  await sheet.getByLabel('Trade-off accepted').fill('A smaller model is cheaper and misses some rare policy questions.')
  await sheet.getByRole('button', { name: 'Save record' }).click()
  await expect(sheet).toHaveCount(0)
  await expect(page.locator('#architecture')).toContainText('misses some rare policy questions')

  await page.getByRole('button', { name: /^Review gate · 4 open/ }).first().click()
  await expect(page.getByRole('dialog')).toContainText('Architecture choices recorded')
  await expect(page.getByRole('dialog')).not.toContainText('Still open:')
})
