---
name: checkpoint
description: Write where a project stands so the human can catch up in a minute and any session or agent can pick it up cold. Use for "project status", "where are we", "checkpoint", "I'm stepping away", "pause this", or "pick up where we left off".
---

# Checkpoint

Two uses: telling the human where things are, and making sure the work survives a pause.

## Writing a checkpoint

1. Bring `.tstack/PLAN.md` up to date first, so the status is derived from it rather than from memory.
2. Write `.tstack/STATUS.md` (template in the `project` skill): where we are against "done when", what changed since the last checkpoint, what is next, anything that needs the human, risks, and exactly how to resume. Overwrite it.
3. Make sure anything in flight is recoverable: work committed to its branch, each running agent's branch and purpose noted under "To resume".
4. Give the human a short update: one line on progress, what merged since the last checkpoint, then only what needs them, each with options and your default. If nothing needs them, say so.
5. If gardening or rule changes are waiting for approval (`GARDEN.md`, `RULES.md`), ask for them in the same update as one batch: for each, what changes, what it fixes, how it was checked. Let the human approve or reject each, or all at once. Before landing an approved change, bring its branch up to date and re-run its checks. Delete rejected branches. Unanswered items keep waiting.

## Resuming

1. Read `.tstack/STATUS.md`, `PROJECT.md` and `PLAN.md`. Skim `DECISIONS.md` for anything recent.
2. Check reality against the notes: branches, open PRs, whether in-flight work actually landed. Trust what you can see over what was written.
3. On a machine or harness this project has not used before, check that the skills `AGENTS.md` names are there and the merge gate runs (the `verify` skill).
4. If the notes disagree with what you see, update them before carrying on.
5. Carry on from "Next". Do not re-ask the human questions already answered in `PROJECT.md` or `DECISIONS.md`.
