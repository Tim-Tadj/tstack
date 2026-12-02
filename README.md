# tstack

Skills for running agent projects well, in any harness that reads Agent Skills (`SKILL.md` folders): Claude Code, Codex, Antigravity, Muse Code, T3 Code, OpenCode and others.

- **Frame once, then let the work run.** A short charter with numbered decision rules, and every human question asked up front in one batch.
- **Right-sized models, any provider.** Small models do the volume, larger models make the decisions that stop small ones guessing, the largest is called only when stuck.
- **Proportionate verification.** Light, standard or thorough, chosen per project and per change. Tests where they keep paying, not everywhere.
- **Repo gardening.** Small, behaviour-preserving visits that keep the codebase a good example for the next agent to copy.
- **Rules that stay lean.** Corrections become checks where possible, written rules stay few and scoped, and team standards are shared across repos.

## Install

Point your harness at `skills/`, or copy or link it into the harness's skills folder. Manifests are included for harnesses with plugin installs:

- Claude Code: `.claude-plugin/` (`/plugin marketplace add <path-or-git-url>`, then `/plugin install tstack@tstack`)
- Codex: `.codex-plugin/` and `.agents/plugins/marketplace.json`

Then ask the agent to set up tstack in your project. Setup adds two lines to the repo's `AGENTS.md` so that, in any harness, the session you start acts as the lead and workers follow their role cards.

## Skills

| Skill | Use it to |
|---|---|
| `lead` | Run the session the user starts: owns the outcome, decides, delegates, asks for approvals |
| `project` | Frame, plan, run and close a piece of work bigger than a quick fix |
| `delegate` | Choose a tier and model, write hand-offs, answer worker questions, escalate |
| `verify` | Pick how much checking a change needs and show it works |
| `garden` | Tidy the repo for agents, or survey how agent-ready it is |
| `rules` | Capture, place and prune repo rules and shared team standards |
| `checkpoint` | Write status for the human, pause, or resume |
| `setup` | Create `.tstack/` in a repo and choose models |
| `principles` | Short working defaults for shape, proof, flow and communication |

## Tiers

| Tier | For | Model options |
|---|---|---|
| S | Mechanical, fully specified work with an obvious check | anthropic:haiku, openai:luna, google:flash-lite, meta:ember |
| M | Building to a decided design, tests, single-angle reviews, prototypes | anthropic:sonnet, openai:terra, google:hydrogen, meta:spark |
| L | Leading: framing, planning, hand-offs, resolving questions, judging results | anthropic:opus, openai:sol, google:neon, meta:wonder |
| XL | When L is stuck or a decision is hard to reverse | anthropic:fable, openai:astra, google:neon, meta:wonder |

Models are named by family, meaning the newest model in it. Mix providers freely. Each tier has a role card in `skills/delegate/roles/` to give the worker along with its hand-off.

## Project state

The `setup` skill creates `.tstack/` in your repo:

| File | Holds |
|---|---|
| `PROJECT.md` | Outcome, done-when, scope, constraints, decision rules, verification level, models, open questions, what needs you |
| `PLAN.md` | The pieces of work, their tier, status and evidence, plus a "Later" list |
| `DECISIONS.md` | Append-only log of decisions worth explaining later |
| `STATUS.md` | The latest checkpoint and how to resume |
| `GARDEN.md` | Weeds noticed, changes waiting for your approval, and gardening visits |
| `RULES.md` | Rule candidates, and rule changes waiting for your approval |
