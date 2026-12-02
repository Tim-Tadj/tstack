---
name: delegate
description: Hand work to other agents on the right-sized model - small models for well-defined bulk work, larger ones for judgement, the largest only when stuck. Covers choosing a tier and model, writing the hand-off, answering worker questions, and when to escalate. Use when splitting work across agents, choosing a model for a piece of work, or delegated work comes back stuck.
---

# Delegate

Put the volume on smaller models and the decisions on larger ones. Make the design calls before work reaches a small model, so it executes rather than guesses.

## Tiers

The tier belongs to the piece of work, not to the skill or the project.

| Tier | Suits | Role card |
|---|---|---|
| S | Clear, mechanical work with an obvious way to check it: searching and gathering, applying a specified change across files, running tests and summarising | `roles/s.md` |
| M | Building against a design that is already decided, writing tests, focused reviews, quick prototypes to settle a question | `roles/m.md` |
| L | Framing, planning, designing interfaces, writing hand-offs, answering workers' questions, judging results. The session the user starts is the lead (the `lead` skill); `roles/l.md` is for leading one track under it | `roles/l.md` |
| XL | When L is stuck, keeps failing on the same assumption, or faces a hard-to-reverse design call. Returns a decision or a sketch, not bulk code | `roles/xl.md` |

Give each worker its tier's role card along with the hand-off. A lead can start other leads; see the `lead` skill.

Picking a tier is a question of how much deciding the piece still needs:

- Nothing left to decide and an obvious check: **S**.
- Decisions are local and covered by the project's decision rules: **M**.
- Open decisions that affect other pieces, cross-cutting risk, or no precedent in the repo: **L**. Make those decisions and split it, so the pieces drop to M or S. A part that will not split goes to an L worker of its own.
- Only work that is really quick stays with the lead.

## Models

Each tier lists model options from any providers (`references/models.md`). Use whichever suits the piece, mix providers freely, or use any `provider:family` that is not listed. Run each piece with whatever your harness offers; `references/models.md` covers models it cannot run.

## The hand-off

A worker cannot see this conversation. Give it what a capable stranger would need, and no more:

- **Goal.** One sentence.
- **Where.** Files or areas it may change, and anything it must not touch.
- **Read.** The files to read first: `AGENTS.md`, the design or interfaces to build against, an example to copy, and anything from earlier pieces it depends on. Quote the decision rules that apply.
- **Done.** How to tell it worked, the verification level (light, standard or thorough), and the command or steps to show it.
- **Branch.** Where to commit. Workers never merge or push shared branches.

A short piece gets a short hand-off. Do not pad.

## Questions and assumptions

Workers stop and ask rather than guess when they hit a decision the hand-off and rules do not cover. Answer by kind (the `project` skill, section 2), add a decision rule if it will recur, and send the worker on. Only human-kind questions go to the human.

When a worker lists assumptions it made, read them. Each is either fine (make it a rule), or the reason the work needs redoing.

## When work comes back wrong

Look at what happened before re-sending:

- **The hand-off was unclear or wrong.** Fix it and re-send at the same tier.
- **The worker is going in circles,** repeating similar fixes, or the failure is outside what it can see: move it up a tier with a short summary of what was tried, the error, and its best guess. Not the whole transcript.
- **Two attempts failed for the same underlying reason,** at any tier: stop fixing symptoms and question the assumption they share. If you cannot see it, take it to XL.
- **The design is wrong.** Redesign, then re-split. Do not ask workers to patch around it.

Escalate when the next attempt at the current tier is unlikely to go differently.

## Running several at once

Run pieces in parallel when they are independent and touch different files or branches. If two pieces need the same file, sequence them or give one of them the file. Give parallel workers that change code their own checkout.

Read workers' reports and evidence, not their transcripts. Write your own summary for the human; do not forward theirs.

A review or consult from a different provider's model gives a more independent view than one from the same family, where the project allows that provider.
