import { expect, test } from '@playwright/test'

/* The Sales Assistant is Moderate risk and in Build, a gate that needs no formal
   decision at that tier. With its requirements met, the team moves on itself. */

test('a gate that needs no decision moves on once its requirements are met', async ({ page }) => {
  await page.goto('/solutions/s_sales?tour=off')
  await page.getByRole('main').getByRole('button', { name: /favorites/i }).first().click() // any change saves the demo to this browser

  await page.waitForFunction(() => localStorage.getItem('ai-solution-navigator'))

  // Finish the Build work in the saved demo, then reload it.
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('ai-solution-navigator')!)
    const done = saved.state.activities.filter((a: { solutionId: string; stage: string; blocking: boolean }) => a.solutionId === 's_sales' && a.stage === 'build' && a.blocking)
    for (const a of done) a.status = 'complete'
    const ids = new Set(done.map((a: { id: string }) => a.id))
    for (const e of saved.state.evidence) if (ids.has(e.activityId)) e.status = 'approved'
    localStorage.setItem('ai-solution-navigator', JSON.stringify(saved))
  })
  await page.reload()

  await page.getByRole('button', { name: 'Move to Validate' }).first().click()
  const review = page.getByRole('dialog')
  await expect(review).toContainText('needs no formal decision at Moderate risk')
  await review.getByRole('button', { name: 'Move to Validate' }).click()

  await expect(review).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^Validate: current stage/ })).toBeVisible()

  // Validation does need a decision, and its gatekeeper is told Build passed without one.
  await page.getByRole('button', { name: /^Review gate/ }).first().click()
  await expect(page.getByRole('dialog')).toContainText('Build passed without a formal decision.')
})
