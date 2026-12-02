# tstack

A Claude Code plugin for running agent projects well.

- **Frame once, then let the work run.** A short charter with numbered decision rules, and every human question asked up front in one batch.
- **Right-sized models.** Small models do the volume, larger models make the decisions that stop small ones guessing, the largest is called only when stuck.
- **Proportionate verification.** Light, standard or thorough, chosen per project and per change. Tests where they keep paying, not everywhere.
- **Repo gardening.** Small, behaviour-preserving visits that keep the codebase a good example for the next agent to copy.

tstack offers defaults, not limits. Nothing in it caps retries, budgets or agent counts; it tells the lead what to look for and leaves the call to judgment.

## Install

From a clone or a pushed copy of this repo:

```
/plugin marketplace add <path-or-git-url-to-this-repo>
/plugin install tstack@tstack
```

Then in a project: `/tstack:setup`.

## What's in it

| Skill | Use it to |
|---|---|
| `/tstack:project` | Frame, plan, run and close a piece of work bigger than a quick fix |
| `/tstack:delegate` | Choose a model tier, write hand-offs, answer worker questions, escalate |
| `/tstack:verify` | Pick how much checking a change needs and show it works |
| `/tstack:garden` | Tidy the repo for agents, or survey how agent-ready it is |
| `/tstack:checkpoint` | Write status for the human, pause, or resume |
| `/tstack:setup` | Create `.tstack/` in a repo and check model tiers apply |
| `/tstack:principles` | Short working defaults for shape, proof, flow and communication |

| Agent | Tier | Default model | For |
|---|---|---|---|
| `tstack:worker-s` | S | haiku | Mechanical, fully specified work with an obvious check |
| `tstack:worker-m` | M | sonnet | Building to a decided design, tests, single-angle reviews, prototypes |
| `tstack:lead` | L | opus | Sub-lead on big projects, resolving questions, diagnosing stuck work |
| `tstack:consult` | XL | fable | Used sparingly when L is stuck or a decision is hard to reverse |
| `tstack:gardener` | M | sonnet | A gardening visit in its own worktree |

The main session normally acts as the lead. Change a tier's model per spawn with the `model` parameter, per project under "Models" in `.tstack/PROJECT.md`, or by editing the agent file.

## Project state

`/tstack:setup` creates `.tstack/` in your repo:

| File | Holds |
|---|---|
| `PROJECT.md` | Outcome, done-when, scope, constraints, decision rules, verification level, open questions, what needs you |
| `PLAN.md` | The pieces of work, their tier, status and evidence, plus a "Later" list |
| `DECISIONS.md` | Append-only log of decisions worth explaining later |
| `STATUS.md` | The latest checkpoint and how to resume |
| `GARDEN.md` | Weeds noticed and gardening visits |

## Where this comes from

tstack takes the ideas that travel well from [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT), and from her talk on keeping agent-written codebases healthy: treat the codebase as the agent's main input, turn repeated corrections into checks rather than instructions, verify on the real thing, and keep prose the thinnest layer.

What it leaves out on purpose: fixed playbooks for every task type, mandatory multi-model panels, hard retry and budget limits, house style rules for prose, and host-specific plumbing. See `docs/design.md`.

## Developing

```
node scripts/validate.mjs
```

Checks manifests, skill and agent frontmatter, and the house style (no long dashes). CI runs the same script.
