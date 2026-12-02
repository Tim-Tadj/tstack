# Design notes

Why tstack is shaped the way it is, and what it deliberately does not do.

## Goals

1. Get projects landed with few human interruptions, by deciding up front and letting the work run.
2. Put most token spend on smaller models, and use larger models where their decisions save the smaller ones from rework.
3. Verify in proportion to risk.
4. Keep the repo a good example for agents to copy.
5. Stay small. Every always-loaded line costs tokens in every session, and every rule is something an agent can follow badly.

## Taken from pstack

| pstack idea | In tstack |
|---|---|
| Never block on the human for reversible work | `project`, `principles` |
| Encode lessons in structure (checks over instructions) | `garden` plot 3, `principles` |
| Prove it works on the real artefact | `verify` |
| Test behaviour, not implementation | `verify` ("Is this test worth it?") |
| Migrate callers then delete legacy APIs | `garden` plot 2, `principles` |
| Separate before serialising shared state | `delegate`, `principles` |
| Attack the premise after repeated failures | `delegate` escalation, `consult` agent |
| Orchestrate's brief, gates and status | `project` templates, `delegate` hand-off |
| Subtract before you add, laziness protocol | `principles` |
| Guard the context window | `delegate` (reports, not transcripts) |

From the talk "All Code Is Slop (Except Mine)": the codebase is the widest layer of trust and the agent's main input; bad patterns get copied so they must be removed, not just discouraged; corrections become deterministic checks; prose is the thinnest layer.

## Left out, and why

- **23 playbooks.** Useful as reference, but most tasks do not need a fixed procedure, and a long router costs every session. `project` covers the lifecycle; the lead adapts.
- **23 principle skills.** Collapsed into one short `principles` skill to keep the skill list small.
- **Mandatory multi-model panels.** On Claude Code the models share a family, so several reviewers with the same prompt add cost more than independence. `verify` uses distinct review angles, only when the change warrants it.
- **Hard limits.** No retry caps, budgets or agent counts. These were meant to stop runaway loops, but fixed numbers are wrong for most projects. The skills describe the signals (going in circles, same failure twice) and leave the call to the lead.
- **Prose style rules.** Personal style belongs in the user's own settings, not a shared plugin.
- **Host plumbing.** No Cursor or cross-host compatibility layer.

## Model tiers

Per-agent `model` fields set the defaults. Claude Code resolves a subagent's model from the spawn parameter first, then the agent file, then `CLAUDE_CODE_SUBAGENT_MODEL`, then the parent's model. `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` overrides all of them, which is why `setup` checks for it.

## Ideas not yet built

- A small script to summarise `PLAN.md` (counts by status and tier) for checkpoints.
- An optional `SessionStart` hook that surfaces `.tstack/STATUS.md` when a session opens in a repo that has one.
- A scheduled gardening visit template.

Add these when real use shows the need.
