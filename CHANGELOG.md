# Changelog

All notable changes to Forge Navigator. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- **An architecture record.** Each solution records its pattern, model tier, hosting platform, runtime, and the trade-off accepted. The Design gate needs all of them. Changing a choice after Design is logged as a change that needs approval. ([ADR 0007](docs/adr/0007-architecture-record-and-architect-skills_v1.0_12.22.2026.md))
- **Twelve activities and six evidence types** for the architect's work: real examples, service levels, the architecture decision, least-privilege access, prompts and context, the evaluation set, reliability, tracing, AI-written code, operational handoff, cost tuning, and model upgrades. The lifecycle is now v1.3.0.
- **A skill-by-skill mapping** to Anthropic's Claude Certified Architect, Professional exam guide, checked by a test. ([Audit](docs/architect-skills-audit_v1.0_12.22.2026.md))
- Two Help answers on the architecture record and the exam guide.
- **Architect skills are visible in the app.** Each activity names the skills it uses, and Lifecycle Framework has a section listing all 39 and where each one happens.
- **Formal gate decisions scale with risk.** Low risk needs three (Design, Go-Live, Operational Review), Moderate five, and High all seven. The requirements still apply at every gate; where no decision is needed, the project moves on once they are met and the move is logged. The next gatekeeper sees which stages passed without a decision. ([ADR 0008](docs/adr/0008-gate-decisions-scale-with-risk_v1.0_12.22.2026.md))

### Changed
- **The architecture record has its own section** on a solution's Overview, with its own form. The gate review, the next best action, and the architecture activity all open it. It used to sit inside Edit.
- **A stage's plan leads with what's left.** Work groups each stage into what the gate needs, other open work, and finished work, which is folded. Finished means the evidence is approved too. Searching or filtering shows every match.
- **Three phases lead, stages follow.** A solution's lifecycle bar shows Plan, Deliver and Run, with the current phase open to its stages. The Solutions Hub list, board and filter use the phases too. The bar and board no longer scroll sideways.
- Gate pass rate counts only gates that need a decision, and the demo's past decisions follow the new rule.
- Deciding what the AI may do on its own now applies at every risk tier, and guardrails block the Build gate for Moderate risk too.
- Customer Support's demo readiness is 80%, up from 76%, because its earlier stages now include more approved work.
- Saved demo data starts fresh once, because its shape changed.

### Changed
- **The visit counter recognises a return visit.** The portfolio sets one more cookie, `if-id`, a random number so someone who comes back on another day is counted as the same person (never in the EU, the UK or Switzerland, nor with Global Privacy Control). Help's "Is my visit counted?" explains both cookies. `public/insights.js` stays an exact copy of the portfolio's.
- **The visit-count opt-out now sticks.** Opening a page with `?ignore-me` asks the portfolio for one cookie, `if-insights`, that keeps that browser out of the count on every icarianforge.com site for 13 months; a value saved by the page alone was wiped by some phone browsers after a week. Help's "Is my visit counted?" says so. `public/insights.js` stays an exact copy of the portfolio's.

### Fixed
- The built-in advisor answers "Who has to approve this?" with the gate's rule: who decides, or that no decision is needed at this risk tier. It used to reply that no decisions were pending.
- A solution's readiness list no longer pushes the page sideways on a tablet.
- **The Lifecycle Framework's picture fits a 1280 px laptop.** All eight stages show beside the sidebar; Improve / Retire used to be cut off until you scrolled sideways.

### Changed
- **The docs match 2.0.**
  - The README screenshots show the current app: My Overview, Customer Support's workspace, and a blocked gate review with "Resolve next blocker". Their descriptions say so too.
  - The architecture doc is now v2.0 (`docs/architecture_v2.0_10.29.2026.md`). It covers evidence approved by a second person, the readiness credit table, measured thresholds at gates, the five tabs, the store rules, the end-to-end test, and deploys on every merge.
  - The case study is now v1.5, with a short section on what a design review found and what changed in 2.0.

## [2.0.0] · 2026-10-29

### Added
- **Evidence is approved by a second person.** Approve works only on evidence that's in review, asks who is approving (anyone on the team but the owner) and for a one-line note, and logs the approval in history. Approved items read "Approved by {name} · {date}". The store refuses every other route to Approved, including the owner approving their own work. ([ADR 0006](docs/adr/0006-evidence-approved-by-a-second-person_v1.0_10.29.2026.md))
- A Help answer, "Who approves evidence?"
- Twelve tests for the readiness credit table and the approval rules (57 in total).
- Three tests for gate decisions: opening a blocked gate logs nothing, Hold logs an attempt that didn't pass, and Go logs one that did (60 in total).
- Three tests for the short create: step 1 alone lands in Discover as a Moderate placeholder with its Discover work open, enough answers set a confirmed tier, and passing Assess confirms a placeholder (63 in total).
- **A measured feasibility result at the Assess gate.** For Moderate and High risk, the Feasibility & Risk Gate now needs a result measured on sample data that meets a threshold the team set before running the spike. A new gate criterion type, `metric_threshold`, does the check and only applies to the tiers it names. The Framework page and the gate review show it with a tier badge, and the metric form gains a Feasibility result key. Low risk is unchanged.
- The Autonomous Customer Case Classifier's spike measured 78% routing accuracy against an 85% threshold, so its gate shows the new criterion open. The four solutions that already passed Assess at Moderate or High have a met result on record.
- A Help answer, "What does the Assess gate need from a feasibility spike?", and three tests for the new criterion (66 in total).
- Four tests for the workspace tabs, old tab links, and the navigation names, including /portfolio (70 in total).
- A test for the lifecycle bar's centering math (71 in total).
- **The numbers have tests.** The Delivery KPIs and the risk report are checked against a small, hand-worked fixture portfolio, along with the next best action's ranking, readiness weights, and a pass rate that counts decisions only (84 in total).
- **One end-to-end test runs the README demo in a real browser**: open Customer Support, take Erin's UAT Sign-off through review, approve it as Dwight, finish the activity, and see the gate go from 3 open to 2. It's a separate "End-to-end" job in CI, and a deploy waits for it. Run it locally with `npm run build && npm run test:e2e`.
- Anonymous visit counts for Dan, the same as on www.icarianforge.com: the pages you open, for how long, and links that take you out of the app. Never its buttons, and never anything you type or change. No cookies, nothing at all under Global Privacy Control, and a new Help answer, "Is my visit counted?", says so. The script is `public/insights.js`, reporting to www.icarianforge.com/api/i.

### Changed
- **The store checks every change, not just the screens.** Activity, evidence, and solution changes all go through one set of rules: required work can't be marked Not Applicable, evidence needs an approver who isn't its owner, and stage or lifecycle state only changes at the gate (Go, Hold, Stop, Resume). A refused change shows its reason as a toast.
- **The next best action ranks by time first.** Among gate blockers: blocked work and unmitigated high risks, then overdue, then the nearest due date, with priority breaking ties. No seeded solution's next action changes.
- **One AI button per page.** The sparkle on every section header and on the workspace tab bar is gone. Each page has one **Ask AI about this page** button next to its title, which opens the advisor on what that page shows. The sparkle on a solution's next best action stays, since that question is about one step.
- **The lifecycle bar on phones** opens centered on the current stage, shows "Stage 5 of 8 · Validate" above it, and fades at the edges that scroll.
- **Sections start open everywhere** (on phones, just the first). Only the sections you fold or open are remembered.
- **My Overview is about you; Portfolio is the portfolio.**
  - My Overview keeps the greeting, your three chips, and Needs your attention, and adds **My work this week** (your open activities, soonest first, one click to open) and **Decisions waiting on you** (gates you can decide and decisions you own). The portfolio tiles, charts, and solution list move out; Portfolio and the Solutions Hub already have them.
  - Reports is now **Portfolio** everywhere: sidebar, page title, breadcrumb, command palette, Help, and the tour. Its address stays /reports, and /portfolio leads there too.
  - Sections on both pages start open (on phones, just the first). Collapse all stays, and your choice is remembered.
- **The product is called Forge Navigator**, with "by Icarian Forge" under the name on larger screens. The tab title, intro, and README banner follow.
- **Five tabs instead of seven.** Overview, Work, Risks & decisions, Metrics, Team & history.
  - **Evidence lives inside Work.** Expand any activity to see its evidence and submit or approve it right there. A Show filter (All, Gaps, Missing) and the evidence tallies sit above the list, and evidence not tied to an activity has its own group, Other evidence.
  - **Stages open from the lifecycle bar.** Select a stage to see its purpose, progress, required activities, and gate in a side panel (a bottom sheet on phones).
  - Old links still work: a Lifecycle link opens that stage's panel on Overview, and an Evidence link opens Work showing the gaps.
  - Overview's gate section gains "Open in Work", and Help gains two answers on where evidence and stage details live now.
- **Creating a solution takes a name, a problem, and an owner.** "Create now, fill in later" sits right on step 1. Step 2, "Anything else you already know?", is optional and collapsed: users, outcome and value, how AI helps, data, sponsor. Whatever is left blank is Discover work, and answers typed at create no longer tick off Discover activities.
- **A placeholder risk tier says so.** Without enough answers to recommend one, a new solution starts as Moderate and its header reads "Risk tier is a placeholder until Assess confirms it." Passing the Assess gate confirms it.
- **The gate review puts fixing first.** While a gate is blocked, its main button is "Resolve next blocker", which opens the first open requirement. Hold and Stop sit inside the Gate decision section as secondary choices. Once every requirement is met, the review opens with Go selected, and Go no longer needs a rationale (Hold and Stop still do).
- **One name for the gate action**: "Review gate · 3 open" while blocked and "Request decision" once it can pass, in the header, the Overview, the next-action card and the gate-open toast. "Advance to {stage}" and "Check gate" are gone.
- **Gate pass rate counts decisions, not peeks.** Opening a gate to look no longer logs a failed attempt; only a gatekeeper's Go, Hold or Stop counts. Reports, its Delivery insight and the glossary say so.
- **Readiness tells the same story as the gate.** Finished work counts when its evidence is approved: in review earns 0.7, draft 0.4, and missing evidence earns nothing on a gate-blocking activity (0.3 on any other). It used to earn 0.6 even with no evidence at all. Work still in progress keeps its small bonus when its evidence is approved early, so approving never lowers the score. The readiness tooltip and the Readiness section say so.
- The Evidence tab and the activity drawer show a status pill and buttons for the next step (Start draft, Submit for review, Back to draft, Approve) instead of a free dropdown.
- Demo data: every seeded approval names its approver, two items finished their review so the scores hold steady, and three history entries that showed people approving their own evidence now show a teammate. Saved demo data starts fresh once.
- Dan's title reads "AI strategy and operations leader" in the README and Help, matching his résumé.
- The welcome note greets you from Dan and keeps to two points, why he built it and what it does, with roomier spacing, a note to check back for what's new, and a shorter Dwight disclaimer.

## [1.3.0] · 2026-10-13

### Changed
- Dependencies: Vite 8.3.4 and lucide-react 1.53.
- The guided tour is split by responsibility: the script (`tourSteps.tsx`), layout math (`tourGeometry.ts`, unit-tested), static panels (`TourPanels.tsx`), and the motion and state in `OnboardingTour.tsx`.
- In the sidebar, a category's name now opens and closes its sections on its own page, just like the arrow. From anywhere else it goes to that page with its sections showing.
- However the guided tour ends (finished, skipped, or Escape), it brings you back to where the app starts: My Overview, scrolled to the top, with its sections showing in the sidebar. Skipping on the welcome screen leaves you where you are.
- The welcome note reads like Dan talking to a friend: "Hi, I'm Dan West. Thanks for stopping by.", why he built it, what it does, who decides, what it's based on, and an invitation to explore.

### Security
- Saved demo data is validated on load (collections, record ids, known stages, settings); anything malformed falls back to a fresh demo instead of crashing the app.
- The advisor refuses oversized requests from their declared length, before reading the body, and its rate-limit storage deletes earlier days' counters.
- `.dev.vars` is gitignored, and `.env.example` documents every advisor setting.
- A strict Content Security Policy: the browser runs only the app's own scripts, and nothing can load from other sites except Cloudflare Web Analytics. Also adds `Cross-Origin-Opener-Policy` and extends HSTS to subdomains.

## [1.2.0] · 2026-10-10

### Added
- **Gatekeepers.** Every gate names the roles allowed to decide it, such as the Executive Sponsor or Governance / Risk. The solution owner never decides their own gate. ([ADR 0005](docs/adr/0005-gatekeepers-go-hold-stop_v1.0_10.11.2026.md))
- **Go, Hold, and Stop decisions** at every gate, each with a required rationale and logged in Decisions. Holds keep all progress and can be resumed; stops keep the record and the reason.
- Held and stopped solutions show their state in the header, the next-action card, and lists. Stopped work leaves portfolio totals; held work leaves Needs attention.
- "Decided by" on each gate in the Framework page, a glossary tip, and Help answers.
- Five tests for the decision rules (30 in total).

## [1.1.0] · 2026-10-10

### Changed
- **Back to the eight-stage lifecycle**, Discover to Improve / Retire, now grounded in ISO/IEC 22989, the NIST AI Risk Management Framework, and Stage-Gate, with a standards note on the Framework page and in Help. ([ADR 0004](docs/adr/0004-eight-stage-lifecycle_v1.0_10.11.2026.md))
- Case study v1.4 adds "What it's built on."

### Kept from a short-lived five-stage experiment
- **Live advisor guardrails:** app-only calls, per-visitor limits, and a site-wide daily budget in a Durable Object. ([ADR 0003](docs/adr/0003-advisor-recommends-people-decide_v1.0_10.11.2026.md))

### Removed
- The five-stage lifecycle and its proof-of-concept features. Saved five-stage demo data reseeds cleanly.

## [1.0.0] · 2026-10-09

### Added
- A welcome note from Dan on each new visit, with a clear disclaimer that all demo data is fictional.
- About page, product case study, README screenshots, and CI that tests and builds every pull request.
- Security headers on every page and file.

### Changed
- Wrangler 4.149, clearing three high-severity advisories in local tooling.

## [0.9.0] · 2026-10-09

### Added
- My Overview with a personal briefing, favorites, recently viewed, and a left-to-right framework diagram.
- Typo-tolerant Help search.

## [0.8.0] · 2026-10-08

### Added
- Help center and an eight-step guided tour.
- Icarian Forge branding and color-coded functional areas.

### Changed
- A simpler workspace: sections fold with one-line summaries, and the solution page went from ten tabs to seven.

## [0.1.0] · 2026-10-07

### Added
- First proof of concept: portfolio dashboard, solution workspace, gate validation, readiness scoring, and the built-in advisor.
- Deployed to Cloudflare Workers at navigator.icarianforge.com.
