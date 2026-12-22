# Architect skills audit

**v1.0 · 12.22.2026** · Forge Navigator against Anthropic's Claude Certified Architect, Professional exam guide

Source: [Claude Certified Architect - Professional Exam Guide, Version 1.1, effective December 7, 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf). Anthropic has not reviewed or endorsed this mapping.

## What the guide is

It lists 39 skills in seven domains. It describes owning a solution "from initial discovery through deployment and operationalization", but it does not define stages or gates. So this audit asks one question: does each skill have a place in the lifecycle?

## What was already sound

Stages and gates, gatekeepers who are never the owner, evidence approved by a second person, rigor that scales with risk, a measured feasibility threshold, and an advisor that never approves.

## What was missing, and what changed

| Gap | Change |
|---|---|
| Pattern, model, hosting, and runtime were never recorded | Architecture record, required at the Design Gate, with a decision record as evidence |
| Boundaries between AI and people applied to High risk only | Set at every tier, and blocking for Moderate and High |
| Nobody checked promises against what the design can do | Check promises and service levels |
| Tool and data permissions were part of a general security item | Design least-privilege access |
| Evaluation data and graders were assumed | Collect real examples; Build the evaluation set and check the graders |
| Prompts and context were only versioned | Engineer prompts and context |
| No retries, fallbacks, or protection against duplicate actions | Build in reliability controls |
| Monitoring was planned after the build, with no tracing | Instrument tracing and quality signals |
| Guardrails blocked the gate for High risk only | Now also blocking for Moderate |
| Nobody owned AI-written code | Review AI-written code |
| Operations got a runbook, not a handover | Hand over to the operating team |
| No cost tuning after launch | Tune cost and latency |
| No plan for model retirements | Plan model upgrades and retirements |

## Skill by skill

### 1. Solution Design and Architecture

| Skill | Where it happens |
|---|---|
| Task Delegation Between Claude and Humans | Assess: Define autonomy level and decision boundaries; Design: Design human oversight approach |
| End-to-End Architecture Evaluation | Design: Produce solution design; Validate: Performance and load testing |
| Architectural Pattern Selection | Design: Decide the architecture and record why **(new)** |
| Orchestrator and Subagent Decomposition | Design: Decide the architecture and record why **(new)**; Design: Produce solution design |
| Value-Based Architectural Decisions | Assess: Document initial value hypothesis; Design: Define success metrics and targets; Design: Decide the architecture and record why **(new)** |
| Deployment Surface and Agent Runtime Selection | Design: Decide the architecture and record why **(new)** |

### 2. Claude Models, Prompting, and Context Engineering

| Skill | Where it happens |
|---|---|
| Model Tier Selection | Design: Decide the architecture and record why **(new)** |
| System Prompt Diagnosis and Revision | Build: Engineer prompts and context **(new)**; Build: Record configuration and version information |
| Prompting Technique Selection | Build: Engineer prompts and context **(new)** |
| Context Composition and Token Economics | Build: Engineer prompts and context **(new)**; Operate: Tune cost and latency **(new)** |
| Cache Breakpoints and Reusable Packaging | Build: Engineer prompts and context **(new)** |
| Reasoning Effort and Context Lifecycle | Build: Engineer prompts and context **(new)** |

### 3. Integration

| Skill | Where it happens |
|---|---|
| Least-Privilege Tool Configuration | Design: Design least-privilege access **(new)** |
| Authentication and Authorization Posture | Design: Design least-privilege access **(new)**; Validate: Complete security review |
| Relieving the Binding Performance Constraint | Validate: Performance and load testing; Operate: Tune cost and latency **(new)** |
| Instrumentation and Monitoring Gaps | Build: Instrument tracing and quality signals **(new)**; Validate: Define production monitoring plan |
| Retrieval Architecture Selection | Design: Produce solution design; Build: Prepare data and knowledge sources |
| Connection Mechanism Selection | Design: Produce solution design; Build: Integrate with target systems |
| Progressive Discovery vs. Monolithic Context Loading | Build: Engineer prompts and context **(new)** |
| Production Reliability Controls | Build: Build in reliability controls **(new)** |

### 4. Evaluation, Testing, and Optimization

| Skill | Where it happens |
|---|---|
| Evaluation Coverage Gaps | Design: Define evaluation approach; Operate: Run periodic evaluation |
| Deriving Evaluations from Business Processes | Discover: Collect real examples of the work **(new)**; Design: Define evaluation approach |
| LLM-as-Judge Design and Bias | Build: Build the evaluation set and check the graders **(new)** |
| Experimental Design for Configuration Comparison | Validate: Run evaluation and document results; Operate: Tune cost and latency **(new)** |
| Root-Cause Isolation from Logs and Traces | Build: Instrument tracing and quality signals **(new)**; Operate: Operate incident management |
| Cost and Latency Optimization | Operate: Tune cost and latency **(new)** |
| Model Version Migration | Improve / Retire: Plan model upgrades and retirements **(new)** |

### 5. Governance, Safety, and Risk Management

| Skill | Where it happens |
|---|---|
| Guardrail Placement | Build: Implement guardrails and fallback behavior |
| Prompt Injection Surface and Controls | Design: Document security and privacy considerations; Build: Implement guardrails and fallback behavior; Validate: Complete security review |
| Risk Assessment and Ranking | Assess: Complete initial risk assessment; Validate: Conduct risk review |
| Human-in-the-Loop Checkpoints | Design: Design human oversight approach; Build: Implement human review and override controls; Validate: Validate human oversight in practice |
| Architectural Controls for Compliance Obligations | Assess: Privacy and legal screening; Design: Document security and privacy considerations; Validate: Complete privacy review |
| Bias Source Identification and Mitigation | Design: Plan expanded evaluation (adversarial and bias); Validate: Run adversarial and bias testing |

### 6. Stakeholder Communication and Lifecycle Management

| Skill | Where it happens |
|---|---|
| Unsupportable Commitments in Requirements and SLAs | Assess: Check promises and service levels **(new)** |
| Architecture Decision Records | Design: Decide the architecture and record why **(new)** |
| Operational Handoff Completeness | Deploy: Hand over to the operating team **(new)**; Deploy: Stand up support model and runbook |

### 7. Developer Productivity and Operational Enablement

| Skill | Where it happens |
|---|---|
| Packaging and Distributing Claude Code Workflows | Out of scope. A practice for the whole engineering organization, not a step in delivering one solution. |
| Agent SDK and Claude Code Configuration | Out of scope. A practice for the whole engineering organization, not a step in delivering one solution. |
| Accountability for AI-Generated Code | Build: Review AI-written code **(new)** |

## Not covered

- The live advisor has guardrail tests, but no evaluation set of its own. The app now asks other teams for one.
- Activities do not vary by pattern. A single model call gets the same reliability work as an agent at the same risk tier.
