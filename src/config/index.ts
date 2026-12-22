import raw from './lifecycle.json'
import type {
  ActivityTemplate,
  DimensionDef,
  DimensionId,
  GateDef,
  LifecycleConfig,
  PhaseDef,
  RiskTier,
  StageDef,
  StageId,
} from '@/domain/types'

/** The lifecycle methodology. Everything stage-, gate-, and readiness-related
    is read from here so the methodology can evolve without touching UI. */
export const lifecycle = raw as LifecycleConfig

export const STAGES: StageDef[] = lifecycle.stages
export const PHASES: PhaseDef[] = lifecycle.phases
/** The phase a stage belongs to: Plan, Deliver, or Run. */
export const phaseFor = (stage: StageId): PhaseDef => PHASES.find((p) => p.stages.includes(stage))!
export const STAGE_IDS: StageId[] = STAGES.map((s) => s.id)

const stageIndex = new Map(STAGE_IDS.map((id, i) => [id, i]))
export const stageOrder = (id: StageId) => stageIndex.get(id) ?? 0
export const stageDef = (id: StageId) => STAGES[stageOrder(id)]
export const nextStage = (id: StageId): StageId | undefined => STAGE_IDS[stageOrder(id) + 1]
export const isFinalStage = (id: StageId) => stageOrder(id) === STAGE_IDS.length - 1

export const gateFor = (stage: StageId): GateDef | undefined => lifecycle.gates.find((g) => g.stage === stage)

/** Whether a gatekeeper must decide this stage's gate at this risk tier. The requirements apply either way. */
export const needsDecision = (stage: StageId, tier: RiskTier) => !!gateFor(stage)?.decisionTiers.includes(tier)
/** The gates a gatekeeper decides at this risk tier, in order. */
export const decisionGates = (tier: RiskTier): GateDef[] => lifecycle.gates.filter((g) => g.decisionTiers.includes(tier))
/** "Design, Go-Live, Operational Review" */
export const decisionGateNames = (tier: RiskTier) => decisionGates(tier).map((g) => g.name.replace(/ Gate$/, '')).join(', ')

export const riskTierDef = (id: RiskTier) => lifecycle.riskTiers.find((t) => t.id === id)!
export const roleDef = (id: string) => lifecycle.roles.find((r) => r.id === id)
export const roleName = (id: string) => roleDef(id)?.name ?? id
export const evidenceTemplate = (id: string) => lifecycle.evidenceTemplates.find((e) => e.id === id)
export const activityTemplate = (id: string) => lifecycle.activityTemplates.find((a) => a.id === id)

export const isRequired = (t: ActivityTemplate, tier: RiskTier) => t.requiredFor.includes(tier)
export const isBlocking = (t: ActivityTemplate, tier: RiskTier) => t.blockingFor.includes(tier)

/** Controls that apply only because of a higher risk tier (vs. Low). */
export const riskBasedControls = (tier: RiskTier) =>
  lifecycle.activityTemplates.filter((t) => isRequired(t, tier) && !isRequired(t, 'low'))

export const DEFAULT_WEIGHTS: Record<DimensionId, number> = Object.fromEntries(
  lifecycle.readinessDimensions.map((d) => [d.id, d.weight]),
) as Record<DimensionId, number>

export const DIMENSIONS: DimensionDef[] = lifecycle.readinessDimensions
export const dimensionDef = (id: DimensionId) => DIMENSIONS.find((d) => d.id === id)!

/** Readiness scope: through Deploy until a solution is in production, then
    through its current stage. Readiness means "ready to reach and run in production". */
export const readinessScopeEnd = (stage: StageId): StageId =>
  stageOrder(stage) > stageOrder('deploy') ? stage : 'deploy'
