import type {
  ActivityStatus,
  AgentRuntime,
  AIPattern,
  ArchitecturePattern,
  ChangeStatus,
  ChangeType,
  DecisionOutcome,
  DecisionType,
  EvidenceStatus,
  HostingSurface,
  Likelihood,
  MetricCategory,
  MetricMeasurement,
  ModelTier,
  Priority,
  RiskCategory,
  RiskStatus,
  RiskTier,
  Severity,
} from './types'

export const ACTIVITY_STATUS: Record<ActivityStatus, string> = {
  not_started: 'Not Started',
  in_progress: 'In Progress',
  blocked: 'Blocked',
  complete: 'Complete',
  not_applicable: 'Not Applicable',
}
export const ACTIVITY_STATUS_ORDER: ActivityStatus[] = ['not_started', 'in_progress', 'blocked', 'complete', 'not_applicable']

export const EVIDENCE_STATUS: Record<EvidenceStatus, string> = {
  missing: 'Missing',
  draft: 'Draft',
  in_review: 'In Review',
  approved: 'Approved',
  not_required: 'Not Required',
}
export const EVIDENCE_STATUS_ORDER: EvidenceStatus[] = ['missing', 'draft', 'in_review', 'approved', 'not_required']

export const PRIORITY: Record<Priority, string> = { high: 'High', medium: 'Medium', low: 'Low' }

export const RISK_TIER: Record<RiskTier, string> = { low: 'Low', moderate: 'Moderate', high: 'High' }

/** "Moderate and High risk": the tiers a gate criterion applies to, for its badge. */
/** Which risk tiers need a person's decision at a gate. */
export const decisionNote = (tiers: RiskTier[]) => (tiers.length === 3 ? 'Needs a formal decision at every risk tier.' : `Needs a formal decision for ${tiersPhrase(tiers)}.`)
export const tiersPhrase = (tiers: RiskTier[]) => `${tiers.map((t) => RISK_TIER[t]).join(' and ')} risk`

export const RISK_CATEGORY: Record<RiskCategory, string> = {
  data: 'Data',
  security: 'Security',
  privacy: 'Privacy',
  model: 'Model / AI',
  operational: 'Operational',
  business: 'Business',
  legal: 'Legal / Compliance',
  adoption: 'Adoption',
  financial: 'Financial',
  reputational: 'Reputational',
}
export const SEVERITY: Record<Severity, string> = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' }
export const SEVERITY_ORDER: Severity[] = ['low', 'medium', 'high', 'critical']
export const LIKELIHOOD: Record<Likelihood, string> = { unlikely: 'Unlikely', possible: 'Possible', likely: 'Likely' }
export const LIKELIHOOD_ORDER: Likelihood[] = ['unlikely', 'possible', 'likely']
export const RISK_STATUS: Record<RiskStatus, string> = { open: 'Open', mitigating: 'Mitigating', accepted: 'Accepted', closed: 'Closed' }

export const DECISION_OUTCOME: Record<DecisionOutcome, string> = {
  pending: 'Pending',
  approved: 'Approved',
  approved_with_conditions: 'Approved with conditions',
  rejected: 'Rejected',
  deferred: 'Deferred',
  on_hold: 'On hold',
  stopped: 'Stopped',
  resumed: 'Resumed',
}
export const DECISION_TYPE: Record<DecisionType, string> = {
  gate: 'Gate',
  scope: 'Scope',
  design: 'Design',
  risk: 'Risk',
  deployment: 'Deployment',
  other: 'Other',
}

export const METRIC_CATEGORY: Record<MetricCategory, string> = {
  business: 'Business',
  product: 'Product',
  adoption: 'Adoption',
  ai_performance: 'AI Performance',
  operational: 'Operational',
  financial: 'Financial',
}
export const METRIC_MEASUREMENT: Record<MetricMeasurement, string> = {
  not_applicable: 'Not Applicable',
  planned: 'Planned',
  baseline: 'Baseline captured',
  target: 'Target set',
  current: 'Measuring',
}

export const CHANGE_TYPE: Record<ChangeType, string> = {
  scope: 'Scope change',
  model: 'Model change',
  data_source: 'Data source change',
  prompt_config: 'Prompt / configuration change',
  workflow: 'Workflow change',
  risk: 'Risk change',
}
export const CHANGE_STATUS: Record<ChangeStatus, string> = { proposed: 'Proposed', approved: 'Approved', implemented: 'Implemented', rejected: 'Rejected' }

export const AI_PATTERN: Record<AIPattern, { label: string; hint: string }> = {
  knowledge_retrieval: { label: 'Knowledge Retrieval', hint: 'Find and summarize answers from documents' },
  automation: { label: 'Automation', hint: 'Perform steps in a workflow automatically' },
  classification: { label: 'Classification', hint: 'Sort, tag, or route items' },
  prediction: { label: 'Prediction', hint: 'Forecast an outcome or score likelihood' },
  generation: { label: 'Generation', hint: 'Draft text, summaries, or content' },
  decision_support: { label: 'Decision Support', hint: 'Recommend options to a human decision-maker' },
  agent: { label: 'Agent / Autonomous Action', hint: 'Takes actions on its own toward a goal' },
  other: { label: 'Other', hint: 'Something else' },
}

/* Architecture choices, simplest first where there is an order. */
type Choice = { label: string; hint: string }
export const ARCHITECTURE_PATTERN: Record<ArchitecturePattern, Choice> = {
  single_call: { label: 'Single model call', hint: 'One prompt, one answer' },
  augmented: { label: 'Model with retrieval or tools', hint: 'One model that can look things up' },
  workflow: { label: 'Fixed workflow', hint: 'Known steps, run in an order your code controls' },
  agent: { label: 'Agent', hint: 'The model decides its own next step' },
  multi_agent: { label: 'Multiple agents', hint: 'A lead agent hands independent parts to others' },
}
export const MODEL_TIER: Record<ModelTier, Choice> = {
  haiku: { label: 'Haiku', hint: 'High volume and low latency' },
  sonnet: { label: 'Sonnet', hint: 'Balance of speed and intelligence' },
  opus: { label: 'Opus', hint: 'Complex, long-running work' },
  fable: { label: 'Fable', hint: 'The most demanding reasoning' },
  mixed: { label: 'Mixed, routed by difficulty', hint: 'Easy cases go to a smaller model' },
  other: { label: 'Other model', hint: 'Not a Claude model' },
}
export const HOSTING_SURFACE: Record<HostingSurface, Choice> = {
  claude_api: { label: 'Claude API', hint: 'Run by Anthropic' },
  bedrock: { label: 'Amazon Bedrock', hint: 'Run through your AWS account' },
  google_cloud: { label: 'Google Cloud', hint: 'Run through your Google Cloud project' },
  foundry: { label: 'Microsoft Foundry', hint: 'Run through your Azure subscription' },
  other: { label: 'Other platform', hint: 'Another provider, or your own' },
}
export const AGENT_RUNTIME: Record<AgentRuntime, Choice> = {
  messages_api: { label: 'Direct API calls', hint: 'Your code runs the loop' },
  agent_sdk: { label: 'Agent SDK, self-hosted', hint: 'You host the agent and its state' },
  managed_agents: { label: 'Managed agents', hint: 'The provider hosts the agent and its state' },
  other: { label: 'Other runtime', hint: 'Something else' },
}
