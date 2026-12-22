import { evidenceForActivity, type SolutionBundle } from './db'
import type { Activity, ActivityStatus } from './types'

/* How a stage's plan is grouped, so what's left is always on top:
   what the gate needs, then everything else open, then finished work. */

export interface WorkGroups {
  gate: Activity[]
  other: Activity[]
  finished: Activity[]
}

/** Nothing left to do: complete with its evidence approved, or not applicable. A checked box alone isn't finished. */
export function isFinished(bundle: SolutionBundle, a: Activity): boolean {
  if (a.status === 'not_applicable') return true
  if (a.status !== 'complete') return false
  const ev = evidenceForActivity(bundle, a)
  return !ev || ev.status === 'approved' || ev.status === 'not_required'
}

const STATUS_RANK: Record<ActivityStatus, number> = { blocked: 0, in_progress: 1, not_started: 2, complete: 3, not_applicable: 4 }
const byUrgency = (a: Activity, b: Activity) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || (a.dueDate ?? '9').localeCompare(b.dueDate ?? '9')

export function groupWork(bundle: SolutionBundle, items: Activity[]): WorkGroups {
  const sorted = [...items].sort(byUrgency)
  const open = sorted.filter((a) => !isFinished(bundle, a))
  return { gate: open.filter((a) => a.blocking), other: open.filter((a) => !a.blocking), finished: sorted.filter((a) => isFinished(bundle, a)) }
}
