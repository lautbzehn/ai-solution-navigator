# 0007 · The architecture is recorded, and the work follows the architect skills

**Status:** Accepted · **v1.0 · 12.22.2026** · Refines [ADR 0004](0004-eight-stage-lifecycle_v1.0_10.11.2026.md)

## Context
The stages and gates were sound, but the architect's work inside them was thin. Pattern, model, and hosting were one line in "Produce solution design". Reliability, tracing, operational handoff, and model upgrades had no activity at all. Anthropic's Claude Certified Architect, Professional exam guide (v1.1, effective 12.07.2026) sets out what an architect is expected to do across the life of a solution.

The guide lists skills in seven domains. It does not define a lifecycle, so it gives no reason to change the stages.

## Decision
- **Keep the eight stages and seven gates.** They already run from discovery through operation.
- **Add 12 activities and 6 evidence types, and sharpen 11 existing activities,** so each skill that belongs to one solution has a home. The mapping is `src/config/architect-skills.json`, and a test fails if a skill loses its activity.
- **Record the architecture as data:** pattern, model tier, hosting platform, runtime, and the trade-off accepted. The Design Gate needs all five.
- **After Design, a changed choice is a change.** The store logs it as proposed and needing approval.
- **Notes, not verdicts.** The app asks a person to confirm platform availability. It does not encode which features each platform supports, because that changes often.
- **Stay vendor neutral.** Every choice has an "Other" option.

## Consequences
- Decision boundaries are now set at every risk tier, and block the gate for Moderate and High. They used to apply to High only.
- Required activities went from 37 to 44 for Low, 50 to 63 for Moderate, and 57 to 69 for High. Low gained one gate-blocking activity.
- Two skills are left out on purpose: packaging Claude Code workflows and configuring Claude Code or the Agent SDK for a team. They belong to an engineering organization, not to one solution.
- The saved-data version went up, so each browser's demo starts fresh once, including anything a visitor added (ADR 0002).
- Anthropic has not reviewed or endorsed this mapping.
