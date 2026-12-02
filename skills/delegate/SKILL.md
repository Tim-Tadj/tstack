---
name: delegate
description: Hand work to subagents on the right-sized model - small models for well-defined bulk work, larger ones for judgment, the largest only when stuck. Covers choosing a tier, writing the hand-off, answering worker questions, and when to escalate. Use when fanning out work, choosing a model for a subagent, or a delegated task comes back stuck.
---

# Delegate

Put the volume on smaller models and the decisions on larger ones. Make the design calls before work reaches a small model, so it executes rather than guesses.

## Tiers

The tier belongs to the piece of work, not to the skill or the project. These are defaults; use judgment.

| Tier | Suits | Native agent |
|---|---|---|
| S | Clear, mechanical work with an obvious way to check it: searching and gathering, applying a specified change across files, running tests and summarising, status and bookkeeping | `tstack:worker-s` |
| M | Building against a design that is already decided, writing tests, focused reviews, quick prototypes to settle a question | `tstack:worker-m` |
| L | Framing, planning, designing interfaces, writing hand-offs, answering workers' questions, judging results | `tstack:lead` (or you, as the main session) |
| XL | When L is stuck, keeps failing on the same assumption, or faces a hard-to-reverse design call. Returns a decision or a sketch, not bulk code | `tstack:consult` |

Each tier lists model options from any providers (Anthropic, OpenAI, Google, Meta, or any you add). Mix them however suits the work: any option in a tier, or any `provider:family` outside the list. See them with `node scripts/tiers.mjs show` from this skill's folder. Anthropic models run as native subagents. Other providers' models run through `tstack:external`: give it the target (`openai:M`, `google:flash`), the hand-off, the working directory, and the full path to `scripts/tiers.mjs` in this skill's folder. Routes and keys: `references/models.md`.

Picking a tier is a question of how much deciding the piece still needs:

- Nothing left to decide and an obvious check: **S**.
- Decisions are local and covered by the project's decision rules: **M**.
- Open decisions that affect other pieces, cross-cutting risk, or no precedent in the repo: **L**. Your first move is usually to make those decisions and split it, so the pieces drop to M or S. Build directly only the part that will not split.
- If writing the hand-off would take longer than doing it, just do it.

## The hand-off

A worker cannot see this conversation. Give it what a capable stranger would need, and no more:

- **Goal.** One sentence.
- **Where.** Files or areas it may change, and anything it must not touch.
- **Context.** Pointers to files, the design or interfaces to build against, an existing example to copy, results from earlier pieces it depends on.
- **Rules.** Which decision rules (D1, D4...) apply.
- **Done.** How to tell it worked, and the command or steps to show it.
- **Report.** What to send back (the worker agents already know their report shape).

A short piece gets a short hand-off. Do not pad.

## Questions and assumptions

Workers are told to stop and ask rather than guess when they hit a decision the hand-off and rules do not cover. That is cheap and it is the system working. Answer by kind (see `/tstack:project`, section 2), add a decision rule if it will recur, and send the worker on. Only human-kind questions go to the human.

When an M worker lists assumptions it made, read them. Each is either fine (make it a rule), or the reason the work needs redoing.

## When work comes back wrong

Look at what happened before re-sending. Signals and usual responses:

- **The hand-off was unclear or wrong.** Fix the hand-off, re-send at the same tier.
- **The worker is going in circles,** repeating similar fixes, or the failure is outside what it can see: move it up a tier with a short summary of what was tried, the error, and its best guess. Not the whole transcript.
- **Two attempts failed for the same underlying reason,** at any tier: stop fixing symptoms and question the assumption they share. If you cannot see it, ask `tstack:consult`.
- **The design is wrong.** Redesign, then re-split. Do not ask workers to patch around it.

There is no fixed retry count. Escalate when the next attempt at the current tier is unlikely to go differently.

## Running several at once

Parallelise pieces that are independent and touch different files or branches. If two pieces need the same file, sequence them or give one of them the file. When parallel workers change code, spawn them with worktree isolation so each has its own checkout.

Read workers' reports and evidence, not their transcripts. Write your own summary for the human; do not forward theirs.

## Notes

- `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` makes Claude Code ignore per-agent models, which flattens the native tiers. `/tstack:setup` checks for it.
- A review or consult from a different provider's model is a cheap way to get an independent view. Use `tstack:external` with the api route and the diff in the brief.
- A family alias such as `opus` can resolve to the parent's own version. Use a full model ID in an agent file if you need to pin one.
