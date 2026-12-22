import { describe, expect, test } from 'vitest'
import { DEFAULT_WEIGHTS } from '@/config'
import { buildSeed } from '@/data/seed'
import { bundleFor } from '@/domain/db'
import { insightFor } from '@/domain/insight'
import { buildSolutionContext } from '../context'
import { answerSolution, classify } from '../mockAdvisor'

/* The advisor used to answer "Who has to approve moving from Build to Validate?"
   with "No decisions are pending". */

const db = buildSeed()
const ask = (id: string, q: string) => answerSolution(q, buildSolutionContext(insightFor(bundleFor(db, id)!, DEFAULT_WEIGHTS), db.people)).summary

describe('who decides a gate', () => {
  test('recognizes the question however it is put, and leaves other questions alone', () => {
    for (const q of ['Who has to approve moving from Build to Validate?', 'Who decides this gate?', 'Who signs off on go-live?', 'Does this gate need a formal decision?']) expect(classify(q).intent, q).toBe('who_decides')
    expect(classify('What decisions are pending?').intent).toBe('decisions')
    expect(classify('Why can\'t I advance?').intent).toBe('blocked')
    expect(classify('How do I prepare for the gate review?').intent).toBe('gate')
    expect(classify('What should I discuss with security?').intent).toBe('stakeholder')
  })

  test('says no one has to approve where the risk tier needs no decision', () => {
    const answer = ask('s_sales', 'Who has to approve moving from Build to Validate?')
    expect(answer).toContain('No one has to approve this. At Moderate risk')
    expect(answer).toContain('5 of 8 requirements are still open')
  })

  test('names the people who can decide, and never the solution owner', () => {
    const answer = ask('s_support', 'Who decides this gate?')
    expect(answer).toContain('Executive Sponsor or Governance / Risk decides the Validation Gate')
    expect(answer).toContain('Michael Scott')
    expect(answer).not.toContain('Jim Halpert')
  })
})
