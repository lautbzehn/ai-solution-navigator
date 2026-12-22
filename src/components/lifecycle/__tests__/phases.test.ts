import { expect, test } from 'vitest'
import { PHASES, phaseFor, STAGE_IDS } from '@/config'

test('the phases cover every stage once, in lifecycle order', () => {
  expect(PHASES.flatMap((p) => p.stages)).toEqual(STAGE_IDS)
  expect(phaseFor('design').name).toBe('Plan')
  expect(phaseFor('deploy').name).toBe('Deliver')
  expect(phaseFor('operate').name).toBe('Run')
})

test('a phase filter value can never be mistaken for a stage', () => {
  for (const p of PHASES) expect(STAGE_IDS as string[]).not.toContain(p.id)
})
