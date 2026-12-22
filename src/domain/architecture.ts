import { stageOrder } from '@/config'
import { AGENT_RUNTIME, ARCHITECTURE_PATTERN, HOSTING_SURFACE, MODEL_TIER } from './labels'
import type { ArchitectureRecord, Solution } from './types'
import { meaningful } from './validation'

/* The architecture record
   -----------------------
   Four choices and one trade-off, decided in Design. The Design gate needs all
   of them. After that gate, changing a choice is a material change, so the
   store logs it for approval and re-assessment. */

export const ARCHITECTURE_CHOICES = [
  { key: 'pattern', label: 'Pattern', options: ARCHITECTURE_PATTERN },
  { key: 'modelTier', label: 'Model tier', options: MODEL_TIER },
  { key: 'surface', label: 'Hosting platform', options: HOSTING_SURFACE },
  { key: 'runtime', label: 'Runtime', options: AGENT_RUNTIME },
] as const

/** The display name of one choice, or undefined while it's open. */
export function choiceLabel(a: ArchitectureRecord | undefined, key: (typeof ARCHITECTURE_CHOICES)[number]['key']): string | undefined {
  const value = a?.[key]
  const options = ARCHITECTURE_CHOICES.find((c) => c.key === key)!.options as Record<string, { label: string }>
  return value ? options[value]?.label : undefined
}

/** One line on what a choice means, or undefined while it's open. */
export function choiceHint(a: ArchitectureRecord | undefined, key: (typeof ARCHITECTURE_CHOICES)[number]['key']): string | undefined {
  const options = ARCHITECTURE_CHOICES.find((c) => c.key === key)!.options as Record<string, { hint: string }>
  return a?.[key] && options[a[key]!]?.hint
}

/** What the record still needs, in plain words. Empty when it's complete. */
export function architectureGaps(a: ArchitectureRecord | undefined): string[] {
  const gaps: string[] = ARCHITECTURE_CHOICES.filter((c) => !choiceLabel(a, c.key)).map((c) => c.label.toLowerCase())
  if (meaningful(a?.tradeoff, 'Trade-off', 20)) gaps.push('trade-off')
  return gaps
}

/** Things to check about a choice. Prompts for a person, never a verdict: platform features change often. */
export function architectureNotes(s: Pick<Solution, 'architecture' | 'riskTier'>): string[] {
  const a = s.architecture
  const notes: string[] = []
  if ((a?.pattern === 'agent' || a?.pattern === 'multi_agent') && s.riskTier !== 'high') notes.push('An agent chooses its own steps. Confirm the risk tier still fits, and that a fixed workflow would not do.')
  if (a?.runtime === 'managed_agents' && a.surface && a.surface !== 'claude_api') notes.push('Confirm the hosted runtime is available on this platform, and which features differ.')
  return notes
}

/** "Model tier: Haiku → Sonnet", for each choice that differs. */
export function architectureChanges(before: ArchitectureRecord | undefined, after: ArchitectureRecord | undefined): string[] {
  return ARCHITECTURE_CHOICES.filter((c) => before?.[c.key] !== after?.[c.key]).map((c) => `${c.label}: ${choiceLabel(before, c.key) ?? 'not set'} → ${choiceLabel(after, c.key) ?? 'not set'}`)
}

/** Once a solution has passed Design, its architecture is agreed and a new choice is a change. */
export const architectureIsAgreed = (s: Pick<Solution, 'stage'>) => stageOrder(s.stage) > stageOrder('design')

/** One line for the history feed. */
export function architectureSummary(a: ArchitectureRecord | undefined): string {
  const parts: string[] = ARCHITECTURE_CHOICES.flatMap((c) => choiceLabel(a, c.key) ?? [])
  if (a?.tradeoff.trim()) parts.push(`Trade-off: ${a.tradeoff.trim()}`)
  return parts.join(' · ') || '–'
}

/** A trimmed record ready to save, or undefined while nothing has been decided, so an untouched form changes nothing. */
export function cleanArchitecture(a: ArchitectureRecord): ArchitectureRecord | undefined {
  const tradeoff = a.tradeoff.trim()
  return tradeoff || ARCHITECTURE_CHOICES.some((c) => a[c.key]) ? { ...a, tradeoff } : undefined
}
