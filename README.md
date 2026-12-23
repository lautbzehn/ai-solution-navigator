<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
  <img alt="Forge Navigator: take AI from pilot to production, with proof. Three phases and eight stages, Discover to Improve, with a gate after every stage but the last." src="docs/assets/banner-light.svg">
</picture>

<p align="center">
  <a href="https://navigator.icarianforge.com"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-navigator.icarianforge.com-f97343?style=flat-square&labelColor=1c1917"></a>
  <a href="https://github.com/lautbzehn/ai-solution-navigator/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/lautbzehn/ai-solution-navigator/ci.yml?branch=main&style=flat-square&label=CI&labelColor=1c1917"></a>
  <img alt="Tests" src="https://img.shields.io/badge/tests-112_passing-34d399?style=flat-square&labelColor=1c1917">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&labelColor=1c1917&logo=typescript&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&labelColor=1c1917&logo=react&logoColor=61dafb">
  <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare-Workers-f38020?style=flat-square&labelColor=1c1917&logo=cloudflare&logoColor=f38020">
  <img alt="Claude" src="https://img.shields.io/badge/AI-Claude-d97757?style=flat-square&labelColor=1c1917&logo=anthropic&logoColor=d97757">
  <a href="LICENSE"><img alt="License: all rights reserved" src="https://img.shields.io/badge/license-all_rights_reserved-57534e?style=flat-square&labelColor=1c1917"></a>
</p>

<p align="center">
  <a href="https://navigator.icarianforge.com"><b>Try the live demo</b></a> ·
  <a href="docs/case-study_v1.6_12.22.2026.md">The story behind it</a> ·
  <a href="docs/architecture_v2.1_12.22.2026.md">Architecture</a> ·
  <a href="docs/adr">Decision records</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## In one minute

**The problem.** AI pilots go well, then stall somewhere between *"this works"* and *"this is live."* Nobody is quite sure what stage a project is in, what proof is still missing, or whose turn it is. Projects get waved through because someone said the work was done, while the evidence is still sitting in an email.

**What the Navigator does.** It's the product manager's workspace for an enterprise AI rollout. For every AI initiative at once, it shows **where it stands, what's next, who owns it, what proof is missing, and whether it's really ready.** Each project moves through three phases, Plan, Deliver, and Run, made up of eight stages. Every stage but the last ends in a gate with proof to show. At the gates its risk calls for, a named person decides: **Go**, **Hold**, or **Stop**.

**Why it's credible.** The lifecycle follows recognized practice rather than inventing its own: the AI system life cycle in **ISO/IEC 22989**, the **NIST AI Risk Management Framework**, and **Stage-Gate** decision points. The work inside each stage is checked against the skills in Anthropic's **Claude Certified Architect, Professional** exam guide ([mapping](docs/architect-skills-audit_v1.0_12.22.2026.md)). The product manager's view sits on top.

> Built by **[Dan West](https://www.icarianforge.com)**, an AI strategy and operations leader with nearly 20 years in IT. I designed it and directed Claude Code as the engineering team, the same way I'd lead a product team. All people, companies, and figures in the demo are fictional (Dunder Mifflin, with The Office cast).

<p>
  <img src="docs/screenshots/dashboard.png" alt="My Overview: what needs your attention, your work this week, and the decisions waiting on you" width="100%">
</p>
<p>
  <img src="docs/screenshots/workspace.png" width="49%" alt="One project's workspace: stage, readiness, the next best action with its owner, and the lifecycle bar above five tabs">
  <img src="docs/screenshots/gate-blocked.png" width="49%" alt="A blocked gate review: exactly what is blocking, who owns it, and Resolve next blocker to fix the first one">
</p>

## Highlights

| | What it means for a team | How it works |
|---|---|---|
| **"Done" means done** | A box ticked without signed-off proof doesn't count. | Gate criteria require approved evidence, not just completed tasks. |
| **The right person decides** | Gates can't be rubber-stamped by the person running the project. | Each gate names its gatekeeper roles; the solution owner is excluded (separation of duties). |
| **Go, Hold, or Stop** | Pausing or stopping early is a valid outcome, not a failure. | Holds keep every bit of progress; stops keep the record and the reason. Every call is logged. |
| **Rigor scales with risk** | Small, low-risk helpers stay light; high-risk systems get more care. | Changing the risk tier reshapes the plan: a high-risk solution picks up 25 extra controls and needs seven formal decisions instead of three. |
| **A score that tells you what to do** | Readiness comes with its why, its gaps, and the next move. | Seven weighted dimensions, including the ones that get skipped, like adoption. |
| **The AI advises, people decide** | The built-in advisor explains and recommends; it never approves. | Live Claude behind rate limits and a daily budget, with a free deterministic fallback. |
| **One methodology file** | Every company's process is a little different. | Stages, activities, evidence, gates, roles, and weights live in [`lifecycle.json`](src/config/lifecycle.json), not in code. |

## The lifecycle

```mermaid
flowchart TB
  subgraph Plan["Plan · is it worth doing?"]
    direction LR
    D[Discover] -->|Opportunity gate| A[Assess] -->|Feasibility & risk gate| S[Design]
  end
  subgraph Deliver["Deliver · build it, prove it, release it"]
    direction LR
    B[Build] -->|Build gate| V[Validate] -->|Validation gate| P[Deploy]
  end
  subgraph Run["Run · operate, learn, improve"]
    direction LR
    O[Operate] -->|Operational review| I[Improve / Retire]
  end
  Plan -->|Design gate| Deliver
  Deliver -->|Go-live gate| Run
```

Live solutions loop back: a material change (a new model, data, audience, or level of autonomy) re-enters the lifecycle at Assess.

The requirements apply at every gate. The risk tier sets which gates also need a person's decision, so a low-risk helper stops for three and a high-risk system for all seven. At the others, the project moves on once the requirements are met.

| Gate | Decided by | Needs a decision for | Maps to ISO/IEC 22989 |
|---|---|---|---|
| Opportunity | Executive Sponsor or Business Owner | High | Inception |
| Feasibility & Risk | Executive Sponsor or Governance / Risk | Moderate, High | Inception |
| Design | Executive Sponsor or AI / Solution Architect | All | Design and development |
| Build | AI / Solution Architect or QA / Evaluation | High | Design and development |
| Validation | Executive Sponsor or Governance / Risk | Moderate, High | Verification and validation |
| Go-Live | Executive Sponsor or Operations | All | Deployment |
| Operational Review | Executive Sponsor or Business Owner | All | Operation and monitoring, re-evaluation |

## Try it in five minutes

1. Open the **[live demo](https://navigator.icarianforge.com)**. A short note introduces the project; take the one-minute tour or explore on your own.
2. **My Overview** is yours as Jim Halpert: two solutions need attention (one blocked, one at risk), plus your work this week and the decisions waiting on you.
3. Open **AI Customer Support Resolution Assistant** (Validate, moderate risk, 80% ready). Its next best action is *Validate human oversight in practice*, owned by Dwight Schrute.
4. Click **Review gate · 3 open**. **Go** is locked: three requirements remain, each with an owner and a link, and **Resolve next blocker** opens the first one. Only the Executive Sponsor or Governance / Risk can decide this gate.
5. Close one. In **Work**, expand **Complete UAT**, then **Start draft** and **Submit for review** on Erin's UAT Sign-off. **Approve** it as Dwight Schrute with a one-line note, and mark the activity **Complete**. Readiness rises and the button reads **Review gate · 2 open**. Or have a gatekeeper choose **Hold** or **Stop** and watch the portfolio update.
6. Reset everything from **Settings → Reset demo data**. Your changes live only in your browser.

## Engineering

<details open>
<summary><b>Architecture at a glance</b></summary>

```mermaid
flowchart LR
  subgraph Browser["Browser · React 19 SPA"]
    UI["Screens and components"] --> Domain["Domain logic<br/>readiness · gates · decisions · next action"]
    Config[["lifecycle.json<br/>the methodology"]] --> Domain
    Domain <--> Store[("Zustand store<br/>audit trail · localStorage")]
    UI --> Mock["Built-in advisor<br/>deterministic · $0"]
  end
  UI -- "/api/advisor · JSON snapshot" --> Worker
  subgraph Edge["Cloudflare Worker"]
    Worker["worker/index.ts"] --> Guard{{"Guardrails<br/>app-only · rate limits · daily budget"}}
    Guard <--> DO[("Durable Object<br/>site-wide counters")]
  end
  Guard -- "within limits" --> Claude["Claude API<br/>structured output"]
```

Layers flow one way: UI → domain → data → AI integration. The domain is pure TypeScript with no React, so it is tested directly. Full detail in **[docs/architecture](docs/architecture_v2.1_12.22.2026.md)**.
</details>

<details>
<summary><b>Quality and security</b></summary>

- **Tests:** 112 Vitest tests across domain logic, the readiness, next-action and Portfolio calculators (checked against a hand-worked fixture portfolio), the store's rules, the gatekeeper and decision rules, the advisor areas, the sidebar memory, saved-data validation, tour placement, and the server guardrails. Five Playwright tests run the demo below, the architecture record, the work plan, the phase view, and a gate that needs no decision in a real browser. CI runs them, the type check, and a production build on every pull request.
- **Type safety:** TypeScript in strict mode end to end, including the Worker.
- **Server-side checks:** the store re-validates every gate decision; the UI is never trusted.
- **Advisor guardrails** (`server/guard.ts`): only the app's own pages may call it, requests over 64 KB are refused, each visitor (an anonymous hash, never a raw IP) gets 6 questions a minute and 20 a day, and the whole site has a daily spend cap (`ADVISOR_DAILY_BUDGET_USD`, default $5) enforced in a Durable Object.
- **Browser hardening:** a strict content security policy (only the app's own scripts run), HSTS, `nosniff`, framing restricted to the same origin, cross-origin window isolation, a strict referrer policy, and camera, microphone, location, and payment access turned off.
- **Secrets:** none in the repository. Deploy credentials are GitHub repository secrets; the Claude key is a Cloudflare secret. See [SECURITY.md](SECURITY.md).
- **Accessibility:** keyboard-first dialogs (Radix), visible focus, reduced-motion support, and hidden data tables behind charts for screen readers.
</details>

<details>
<summary><b>Run it locally</b></summary>

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # 112 tests
npm run test:e2e   # the demo in a browser (after npm run build; first run: npx playwright install chromium)
npm run typecheck
npm run build      # type check and production build
```

The advisor works out of the box in built-in mode. To use Claude locally, copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY` (server side only; never sent to the browser). Optionally set `ADVISOR_MODEL`.
</details>

<details>
<summary><b>Deploy</b></summary>

The app runs as a Cloudflare Worker at `navigator.icarianforge.com`. Static files come from `./dist`; only `/api/*` reaches the Worker.

- **Continuous delivery:** every pull request is tested and built; every merge to `main` is tested, built, deployed, and confirmed live by [`ci.yml`](.github/workflows/ci.yml) once the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets exist.
- **Manual:** `npm run deploy`. `npx wrangler secret put ANTHROPIC_API_KEY` turns on the live advisor.
</details>

<details>
<summary><b>Repository layout</b></summary>

```
src/config/lifecycle.json   The methodology: stages, activities, evidence, gates and gatekeepers, risk tiers, roles, weights
src/domain/                 Pure logic: readiness, gates, gatekeepers, health, next best action, plans, reports, validation
src/data/                   Zustand store (actions + audit trail), persistence adapter, seed data, derived hooks
src/ai/                     Advisor contract, context builder, deterministic advisor, client
src/components/             Design system: UI primitives, charts, lifecycle rail, readiness gauge
src/features/               Screens: overview, solutions, workspace, reports, framework, help, tour, settings
server/                     Claude integration and guardrails, shared by the dev server and the Worker
worker/                     Cloudflare Worker entry: serves the app and /api/advisor
docs/                       Case study, architecture, decision records, screenshots
```
</details>

## How it was built

I wrote the methodology first, then built the product around it by directing **Claude Code** as the engineering team: I set the rules up front, made every product call, and ran the full demo in a real browser before anything shipped. Claude Code wrote most of the code. The working agreement it follows is in [`CLAUDE.md`](CLAUDE.md); the reasoning behind the bigger choices is in the [decision records](docs/adr).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Radix UI · Recharts · Zustand · Vitest · Cloudflare Workers and Durable Objects · Anthropic TypeScript SDK (server only).

**Design credits:** the shell draws on the *Charcoal Ink dashboard sidebar* (arunjdass) and the chart conventions on the *Layro Charts & KPI Cards* kit (uvain), both from 21st.dev and adapted to the app's own tokens.

## About

<a href="https://www.icarianforge.com"><b>Icarian Forge</b></a> is my personal AI lab, where I build and test what I advise on. This repository is shared so you can see how the work is done. It is © 2026 Dan West, all rights reserved; see [LICENSE](LICENSE).

**Get in touch:** [LinkedIn](https://www.linkedin.com/in/dan-w-21b8a561/) · hello@icarianforge.com
