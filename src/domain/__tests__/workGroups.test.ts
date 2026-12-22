import { describe, expect, test } from 'vitest'
import { lifecycle } from '@/config'
import { ALL_SKILLS, skillsFor } from '@/config/architectSkills'
import { buildSeed } from '@/data/seed'
import { bundleFor, evidenceForActivity } from '@/domain/db'
import { groupWork, isFinished } from '@/domain/workGroups'

const db = buildSeed()

describe('grouping a stage’s plan', () => {
  test('every activity lands in exactly one group, with open gate work first', () => {
    for (const s of db.solutions) {
      const b = bundleFor(db, s.id)!
      const g = groupWork(b, b.activities)
      expect([...g.gate, ...g.other, ...g.finished].map((a) => a.id).sort(), s.id).toEqual(b.activities.map((a) => a.id).sort())
      expect(g.gate.every((a) => a.blocking), s.id).toBe(true)
      expect(g.other.some((a) => a.blocking), s.id).toBe(false)
    }
  })

  test('a checked box is not finished until its evidence is approved', () => {
    const b = bundleFor(db, 's_support')!
    const done = b.activities.find((a) => a.status === 'complete' && evidenceForActivity(b, a)?.status === 'approved')!
    expect(isFinished(b, done)).toBe(true)
    const waiting = { ...b, evidence: b.evidence.map((e) => (e.id === evidenceForActivity(b, done)!.id ? { ...e, status: 'in_review' as const } : e)) }
    expect(isFinished(waiting, done)).toBe(false)
    expect(isFinished(b, { ...done, status: 'in_progress' })).toBe(false)
  })
})

describe('skills on an activity', () => {
  test('each in-scope skill can be found from its activities, and team-added work has none', () => {
    for (const s of ALL_SKILLS) for (const id of s.activities) expect(skillsFor(id).map((x) => x.name)).toContain(s.name)
    expect(lifecycle.activityTemplates.filter((a) => skillsFor(a.id).length).length).toBeGreaterThan(30)
    expect(skillsFor(undefined)).toEqual([])
  })
})
