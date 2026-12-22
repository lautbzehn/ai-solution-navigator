import { beforeEach, describe, expect, test } from 'vitest'
import { decisionGates, lifecycle, needsDecision, STAGES, stageOrder } from '@/config'
import { buildSeed } from '@/data/seed'
import { useStore } from '@/data/store'
import { bundleFor } from '@/domain/db'
import { gatekeepers, stagesWithoutDecision, stateOf } from '@/domain/gatekeepers'
import { evaluateGate, gateActionLabel } from '@/domain/gates'
import type { RiskTier, StageId } from '@/domain/types'

/* The requirements hold at every gate. The risk tier only sets which gates also
   need a gatekeeper's decision: three for Low, five for Moderate, seven for High. */

const ID = 's_support'
const state = () => useStore.getState()
const solution = () => state().solutions.find((s) => s.id === ID)!

/** The demo solution at a stage and tier, with that stage's blocking work done and approved. */
function readyAt(stage: StageId, tier: RiskTier) {
  const db = buildSeed()
  db.solutions = db.solutions.map((s) => (s.id === ID ? { ...s, stage, riskTier: tier, stageHistory: [{ stage, enteredAt: new Date().toISOString() }] } : s))
  for (const a of db.activities.filter((x) => x.solutionId === ID && x.stage === stage && x.blocking)) {
    a.status = 'complete'
    for (const e of db.evidence.filter((x) => x.activityId === a.id)) e.status = 'approved'
  }
  useStore.setState({ ...db })
}
const move = (ownerId = '') => state().advanceStage(ID, { ownerId, conditions: '', rationale: '' })

beforeEach(() => {
  useStore.setState({ ...buildSeed() })
})

describe('which gates need a decision', () => {
  test('Low 3, Moderate 5, High 7, and a higher tier never drops one', () => {
    const stages = (t: RiskTier) => decisionGates(t).map((g) => g.stage)
    expect(stages('low')).toEqual(['design', 'deploy', 'operate'])
    expect(stages('moderate')).toEqual(['assess', 'design', 'validate', 'deploy', 'operate'])
    expect(stages('high')).toEqual(STAGES.slice(0, -1).map((s) => s.id))
    for (const s of stages('low')) expect(stages('moderate')).toContain(s)
    for (const s of stages('moderate')) expect(stages('high')).toContain(s)
  })

  test('every gate is decided at some tier', () => {
    for (const g of lifecycle.gates) expect(g.decisionTiers).toContain('high')
  })
})

describe('a gate that needs no decision', () => {
  test('moves on without a gatekeeper, logging the move and no decision', () => {
    readyAt('build', 'moderate')
    const before = state()
    expect(gateActionLabel(evaluateGate(bundleFor(before, ID)!))).toBe('Move to Validate')

    expect(move()).toEqual({ ok: true })
    expect(solution().stage).toBe('validate')
    expect(state().decisions).toHaveLength(before.decisions.length)
    expect(state().gateAttempts).toHaveLength(before.gateAttempts.length)
    expect(state().audit[0]).toMatchObject({ action: 'advanced', field: 'stage_no_decision', from: 'Build', to: 'Validate' })
  })

  test('still refuses while a requirement is open', () => {
    readyAt('build', 'moderate')
    const open = state().activities.find((a) => a.solutionId === ID && a.stage === 'build' && a.blocking)!
    useStore.setState({ activities: state().activities.map((a) => (a.id === open.id ? { ...a, status: 'in_progress' as const } : a)) })
    const r = move()
    expect(r.ok).toBe(false)
    expect(solution().stage).toBe('build')
  })

  test('can still be held by a gatekeeper, and only by one; it never counts toward pass rate', () => {
    readyAt('build', 'moderate')
    const attempts = state().gateAttempts.length
    expect(state().holdSolution(ID, { ownerId: solution().ownerId, rationale: 'Waiting on the vendor' }).ok).toBe(false)
    expect(state().holdSolution(ID, { ownerId: gatekeepers(solution())[0].personId, rationale: 'Waiting on the vendor' }).ok).toBe(true)
    expect(stateOf(solution())).toBe('on_hold')
    expect(state().gateAttempts).toHaveLength(attempts)
    expect(move().ok).toBe(false)
  })
})

describe('a gate that needs a decision', () => {
  test('the same gate at High risk refuses to move without a gatekeeper', () => {
    readyAt('build', 'high')
    expect(move().ok).toBe(false)
    expect(move(solution().ownerId).ok).toBe(false)
    expect(solution().stage).toBe('build')
  })
})

describe('stages passed without a decision', () => {
  test('are listed for the next gatekeeper, and cleared by their decision', () => {
    const history = (['discover', 'assess', 'design', 'build'] as StageId[]).map((stage) => ({ stage, enteredAt: '2026-01-01', exitedAt: '2026-01-02' }))
    const go = (stage: StageId) => ({ id: stage, solutionId: ID, stage, ts: '2026-01-02', passed: true, blockers: [], decision: 'go' as const })
    expect(stagesWithoutDecision({ id: ID, stageHistory: history.slice(0, 2) }, [])).toEqual(['discover', 'assess'])
    expect(stagesWithoutDecision({ id: ID, stageHistory: history }, [go('design')])).toEqual(['build'])
  })
})

test('the demo history follows the same rules', () => {
  const db = buildSeed()
  for (const s of db.solutions) {
    for (const d of db.decisions.filter((x) => x.solutionId === s.id && x.type === 'gate')) expect(needsDecision(d.stage, s.riskTier), `${s.name}: ${d.title}`).toBe(true)
    const decided = db.gateAttempts.filter((g) => g.solutionId === s.id && g.passed).map((g) => g.stage)
    expect(decided).toEqual(decisionGates(s.riskTier).map((g) => g.stage).filter((st) => stageOrder(st) < stageOrder(s.stage)))
  }
})
