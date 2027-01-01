# tstack

Skills for running agent projects well, in any harness that reads Agent Skills (`SKILL.md` folders): Claude Code, Codex, Antigravity, Muse Code, T3 Code, OpenCode and others.

- **Frame once, then let the work run.** A short charter with numbered decision rules, and every human question asked up front in one batch.
- **Right-sized models, any provider.** Small models do the volume, larger models make the decisions that stop small ones guessing, the largest are kept for the hardest work.
- **Proportionate verification.** Light, standard or thorough, chosen per project and per change. Tests where they keep paying, not everywhere.
- **Quality has an owner.** A merge gate for what can be counted, a review that judges the code as well as whether it works, and a sign-off before more is built on an area.
- **Repo gardening.** Small, behaviour-preserving visits that keep the codebase a good example for the next agent to copy.
- **Rules that stay lean.** Corrections become checks where possible, written rules stay few and scoped, and team standards are shared across repos.

## Install

Point your harness at `skills/`, or copy or link it into the harness's skills folder. Manifests are included for harnesses with plugin installs:

- Claude Code: `.claude-plugin/` (`/plugin marketplace add <path-or-git-url>`, then `/plugin install tstack@tstack`)
- Codex: `.codex-plugin/` and `.agents/plugins/marketplace.json`

Then ask the agent to set up tstack in your project. Setup adds two lines to the repo's `AGENTS.md` so the session you start acts as the lead, and agents it starts act as workers.

## Skills

| Skill | Use it to |
|---|---|
| `lead` | Run the session the user starts: owns the outcome, decides, delegates, starts other leads for big work, asks for approvals |
| `project` | Frame, plan, run and close a piece of work bigger than a quick fix |
| `delegate` | Choose a model size and role, write hand-offs, answer worker questions, escalate |
| `verify` | Pick how much checking a change needs and show it works |
| `garden` | Tidy the repo for agents, or survey how agent-ready it is |
| `rules` | Capture, place and prune repo rules and shared team standards |
| `checkpoint` | Write status for the human, pause, or resume |
| `setup` | Create `.tstack/` in a repo and choose models |
| `principles` | Short working defaults for shape, proof and communication |

## Model sizes and roles

Each piece of work gets a model size by how hard it is (S, M, L, XL) and a role by what the agent does (worker, lead, consult). They are independent: a worker on hard work can run on L or XL. Each size lists model options from any provider by family (`skills/delegate/references/models.md`); role cards are in `skills/delegate/roles/`.

## Project state

The `setup` skill creates `.tstack/` in your repo:

| File | Holds |
|---|---|
| `PROJECT.md` | Outcome, done-when, scope, constraints, decision rules, verification level, models, open questions, what needs you |
| `PLAN.md` | The pieces of work, their model size, status and evidence, plus a "Later" list |
| `DECISIONS.md` | Append-only log of decisions worth explaining later |
| `STATUS.md` | The latest checkpoint and how to resume |
| `GARDEN.md` | Weeds noticed, changes waiting for your approval, and gardening visits |
| `RULES.md` | Rule candidates, and rule changes waiting for your approval |
