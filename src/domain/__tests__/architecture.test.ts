import { beforeEach, describe, expect, test } from 'vitest'
import { lifecycle } from '@/config'
import skills from '@/config/architect-skills.json'
import { useStore } from '@/data/store'
import { buildSeed } from '@/data/seed'
import { architectureGaps, architectureNotes, cleanArchitecture } from '@/domain/architecture'
import { bundleFor } from '@/domain/db'
import { evaluateGate } from '@/domain/gates'
import type { ArchitectureRecord } from '@/domain/types'

const COMPLETE: ArchitectureRecord = { pattern: 'augmented', modelTier: 'haiku', surface: 'claude_api', runtime: 'messages_api', tradeoff: 'A smaller model costs less and misses some rare questions.' }

describe('the methodology covers the architect skills', () => {
  const all = skills.domains.flatMap((d) => d.skills)
  const ids = new Set(lifecycle.activityTemplates.map((a) => a.id))

  test('every skill maps to real activities, or says why it is out of scope', () => {
    expect(all).toHaveLength(39)
    for (const s of all) {
      if ('outOfScope' in s) expect(s.outOfScope, s.name).toBeTruthy()
      else expect(s.activities.length, s.name).toBeGreaterThan(0)
      for (const id of s.activities) expect(ids.has(id), `${s.name}: ${id}`).toBe(true)
    }
  })

  test('template ids are unique, and every evidence reference resolves', () => {
    expect(ids.size).toBe(lifecycle.activityTemplates.length)
    const evidence = lifecycle.evidenceTemplates.map((e) => e.id)
    expect(new Set(evidence).size).toBe(evidence.length)
    for (const a of lifecycle.activityTemplates) if (a.evidence) expect(evidence, a.id).toContain(a.evidence)
  })

  test('work that blocks a tier is also required for it', () => {
    for (const a of lifecycle.activityTemplates) for (const t of a.blockingFor) expect(a.requiredFor, a.id).toContain(t)
  })
})

describe('architecture at the Design gate', () => {
  const criterion = (architecture?: ArchitectureRecord) => {
    const b = bundleFor(buildSeed(), 's_knowledge')!
    b.solution = { ...b.solution, architecture }
    return evaluateGate(b).criteria.find((c) => c.kind === 'architecture')!
  }

  test('names every open choice', () => {
    expect(criterion(undefined)).toMatchObject({ met: false, detail: 'Still open: pattern, model tier, hosting platform, runtime, trade-off' })
    expect(criterion({ ...COMPLETE, surface: undefined })).toMatchObject({ met: false, detail: 'Still open: hosting platform' })
  })

  test('needs a real trade-off, then passes', () => {
    expect(criterion({ ...COMPLETE, tradeoff: 'tbd' }).met).toBe(false)
    expect(criterion(COMPLETE).met).toBe(true)
  })

  test('a value the app does not know counts as open', () => {
    expect(architectureGaps({ ...COMPLETE, modelTier: 'mystery' as never })).toEqual(['model tier'])
  })

  test('an untouched form saves nothing', () => {
    expect(cleanArchitecture({ tradeoff: '  ' })).toBeUndefined()
    expect(cleanArchitecture({ pattern: 'agent', tradeoff: ' x ' })).toEqual({ pattern: 'agent', tradeoff: 'x' })
  })

  test('every demo solution past Design has a complete record', () => {
    for (const s of buildSeed().solutions) if (!['discover', 'assess', 'design'].includes(s.stage)) expect(architectureGaps(s.architecture), s.id).toEqual([])
  })

  test('an agent below High risk, or a hosted runtime on a cloud platform, asks for a check', () => {
    expect(architectureNotes({ riskTier: 'low', architecture: COMPLETE })).toEqual([])
    expect(architectureNotes({ riskTier: 'moderate', architecture: { ...COMPLETE, pattern: 'agent', runtime: 'managed_agents', surface: 'bedrock' } })).toHaveLength(2)
    expect(architectureNotes({ riskTier: 'high', architecture: { ...COMPLETE, pattern: 'agent' } })).toEqual([])
  })
})

describe('changing the architecture', () => {
  beforeEach(() => useStore.getState().resetDemo())
  const changes = (id: string) => useStore.getState().changes.filter((c) => c.solutionId === id)
  const arch = (id: string) => useStore.getState().solutions.find((s) => s.id === id)!.architecture!

  test('after Design, a new model tier is logged as a model change that needs approval', () => {
    const before = changes('s_sales').length
    useStore.getState().updateSolution('s_sales', { architecture: { ...arch('s_sales'), modelTier: 'opus' } })
    expect(changes('s_sales')).toHaveLength(before + 1)
    expect(changes('s_sales')[0]).toMatchObject({ type: 'model', approvalRequired: true, status: 'proposed', description: 'Architecture changed. Model tier: Sonnet → Opus' })
  })

  test('with a new risk tier in the same edit, both changes are kept', () => {
    const before = changes('s_sales').length
    useStore.getState().updateSolution('s_sales', { riskTier: 'high', architecture: { ...arch('s_sales'), pattern: 'agent' } })
    expect(changes('s_sales').slice(0, changes('s_sales').length - before).map((c) => c.type).sort()).toEqual(['risk', 'workflow'])
  })

  test('during Design, choosing is the work itself and logs no change', () => {
    const before = changes('s_knowledge').length
    useStore.getState().updateSolution('s_knowledge', { architecture: COMPLETE })
    expect(changes('s_knowledge')).toHaveLength(before)
  })

  test('saving the same record again writes nothing to history', () => {
    const audit = useStore.getState().audit.length
    useStore.getState().updateSolution('s_sales', { architecture: { ...arch('s_sales') } })
    expect(useStore.getState().audit).toHaveLength(audit)
    expect(useStore.getState().audit.every((e) => !String(e.to).includes('[object'))).toBe(true)
  })
})
