---
name: delegate
description: Hand work to other agents on the right-sized model - small models for well-defined bulk work, larger ones for judgement and the hardest problems. Covers choosing a model size and a role, writing the hand-off, answering worker questions, and when to escalate. Use when splitting work across agents, choosing a model for a piece of work, or delegated work comes back stuck.
---

# Delegate

Put the volume on smaller models and the decisions on larger ones. Make the design calls before work reaches a small model, so it executes rather than guesses.

## Size and role

Two separate choices for each piece: how big a model it needs, and what role the agent plays. Any role can run on any size.

**Size** (tier) follows how hard the piece is:

| Tier | Suits |
|---|---|
| S | Clear, mechanical work with an obvious way to check it: searching and gathering, applying a specified change across files, running tests and summarising |
| M | Building against a decided design, writing tests, focused reviews, quick prototypes |
| L | Complex work needing real judgement: hard implementation, design, leading |
| XL | The hardest problems, work L could not do, and hard-to-reverse calls |

- Nothing left to decide and an obvious check: **S**.
- Decisions are local and covered by the decision rules: **M**.
- Open decisions that affect other pieces, cross-cutting risk, or no precedent in the repo: make those decisions and split it so the pieces drop a size. What will not split goes to a worker on a larger model.
- Only work that is really quick stays with the lead.

**Role** says what the agent does. Give it the role card with the hand-off:

| Role | Does | Card |
|---|---|---|
| Worker | One piece of work | `roles/worker.md` |
| Lead | Coordinates a track of work for the lead who started it | `roles/lead.md` |
| Consult | Answers one question or makes one call, then hands back | `roles/consult.md` |

The session the user starts is the top lead (the `lead` skill).

## Models

Each tier lists model options from any providers (`references/models.md`). Use whichever suits the piece, mix providers freely, or use any `provider:family` that is not listed. Run each piece with whatever your harness offers; `references/models.md` covers models it cannot run.

## The hand-off

A worker cannot see this conversation. Give it what a capable stranger would need, and no more:

- **Goal.** One sentence.
- **Where.** Files or areas it may change, and anything it must not touch.
- **Decide.** What is already decided, and what the agent may decide itself.
- **Read.** The files to read first: `AGENTS.md`, the design or interfaces to build against, an example to copy, and anything from earlier pieces it depends on. Quote the decision rules that apply.
- **Reuse and remove.** What the repo already has for this job, and the old code that goes with the change. If you do not know, say so: the worker searches first and reports what it found.
- **Done.** How to tell it worked, the verification level (light, standard or thorough), and the command or steps to show it.
- **Branch.** Where to commit. Only a worker handed the merge merges.

A short piece gets a short hand-off. Do not pad.

## Questions and assumptions

Workers stop and ask rather than guess when they hit a decision the hand-off and rules do not cover. Answer by kind (the `project` skill, section 2), add a decision rule if it will recur, and send the worker on. Only human-kind questions go to the human.

When a worker lists assumptions it made, read them. Each is either fine (make it a rule), or the reason the work needs redoing.

## When work comes back wrong

Look at what happened before re-sending:

- **The hand-off was unclear or wrong.** Fix it and re-send at the same tier.
- **The worker is going in circles,** repeating similar fixes, or the failure is outside what it can see: move it to a larger model with a short summary of what was tried, the error, and its best guess. Not the whole transcript.
- **Two attempts failed for the same underlying reason,** at any tier: stop fixing symptoms and question the assumption they share. If you cannot see it, consult a larger model.
- **The design is wrong.** Redesign, then re-split. Do not ask workers to patch around it.

Escalate when the next attempt on the same model is unlikely to go differently.

## Running several at once

Run pieces in parallel when they are independent and touch different files or branches. If two pieces need the same file, sequence them or give one of them the file. Give parallel workers that change code their own checkout.

Read workers' reports and evidence, not their transcripts. Write your own summary for the human; do not forward theirs.

A review or consult from a different provider's model gives a more independent view than one from the same family, where the project allows that provider.
