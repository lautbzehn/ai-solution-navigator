# 0008 · Formal gate decisions scale with risk

**Status:** Accepted · **v1.0 · 12.22.2026** · Refines [ADR 0005](0005-gatekeepers-go-hold-stop_v1.0_10.11.2026.md)

## Context
Every project stopped for seven gatekeeper decisions, whatever its risk. For a low-risk internal helper, that many sign-offs gets rubber-stamped or worked around, and then the decisions that matter carry less weight.

Merging stages was the other option. We kept all eight: Build asks whether it exists and Validate asks whether it is proven, and different people answer.

## Decision
- **The requirements do not change.** Every gate still needs its blocking work complete with approved evidence, at every tier.
- **The risk tier sets which gates also need a gatekeeper's decision.** `decisionTiers` on each gate in `lifecycle.json` holds the rule.

| Risk | Decisions | Gates |
|---|---|---|
| Low | 3 | Design, Go-Live, Operational Review |
| Moderate | 5 | Adds Feasibility & Risk and Validation |
| High | 7 | Adds Opportunity and Build |

- **At the other gates the project moves on** once every requirement is met. The store re-checks the requirements and logs the move, but writes no decision, because nobody made one.
- **A gatekeeper can still hold or stop** a project at any stage.
- **The next decision covers the gap.** The gate review names the stages passed since the last decision, so the gatekeeper knows the call covers that work too.

## Consequences
- Low-risk projects have fewer moments when someone can say no, so the Design decision carries more weight.
- Lowering a tier removes decisions. That edit is still logged as a risk change, and the Edit form lists the decisions the new tier needs.
- Gate pass rate counts only gates that need a decision.
- A solution whose tier is still a placeholder is treated as Moderate, so Feasibility & Risk is always decided before its tier is confirmed.
