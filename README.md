# tstack

A Claude Code plugin for running agent projects well.

- **Frame once, then let the work run.** A short charter with numbered decision rules, and every human question asked up front in one batch.
- **Right-sized models, any provider.** Small models do the volume, larger models make the decisions that stop small ones guessing, the largest is called only when stuck. Mix Anthropic, OpenAI, Google, Meta or any provider you add.
- **Proportionate verification.** Light, standard or thorough, chosen per project and per change. Tests where they keep paying, not everywhere.
- **Repo gardening.** Small, behaviour-preserving visits that keep the codebase a good example for the next agent to copy.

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
| `tstack:external` | any | haiku (bridge) | Runs a piece on another provider's model and checks the result |

The main session normally acts as the lead.

## Models across providers

Each tier lists model options from any providers, named by family so they stay current. Mix them freely.

| Tier | Default options |
|---|---|
| S | anthropic:haiku, openai:luna, google:flash-lite, meta:ember |
| M | anthropic:sonnet, openai:terra, google:hydrogen, meta:spark |
| L | anthropic:opus, openai:sol, google:neon, meta:wonder |
| XL | anthropic:fable, openai:astra, google:neon, meta:wonder |

The first option is used when only a tier is named. Change a project's options in `.tstack/models.json`:

```json
{ "tiers": { "M": ["google:flash", "openai:terra"], "L": ["anthropic:opus", "google:neon"] } }
```

Anthropic models run as native subagents. Other providers run through their own coding agent (`codex exec`, `gemini -p`) or their OpenAI-compatible API. Details: `skills/delegate/references/models.md`.

## Project state

`/tstack:setup` creates `.tstack/` in your repo:

| File | Holds |
|---|---|
| `PROJECT.md` | Outcome, done-when, scope, constraints, decision rules, verification level, open questions, what needs you |
| `PLAN.md` | The pieces of work, their tier, status and evidence, plus a "Later" list |
| `DECISIONS.md` | Append-only log of decisions worth explaining later |
| `STATUS.md` | The latest checkpoint and how to resume |
| `GARDEN.md` | Weeds noticed and gardening visits |

## Developing

```
node scripts/validate.mjs
node --test
```

CI runs both.
