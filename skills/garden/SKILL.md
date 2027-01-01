---
name: garden
description: Tend the repo so the next agent copies good patterns instead of bad ones - pull dead code, finish half-done migrations, turn repeated corrections into checks, keep agent instructions short and true, and fix drifted docs. Small, behaviour-preserving visits. Use for "garden", "tidy the repo", "clean up after this project", or a periodic maintenance pass.
---

# Garden

Keep the repo a good example to copy: agents reproduce whatever patterns are already there. A visit pulls a few weeds and leaves; it does not redesign the garden.

Gardening never changes behaviour. If a fix would, it is a project item, not a weed.

## When to visit

- At the end of a project, over the areas it touched.
- When you have corrected an agent for the same thing twice.
- Before starting work in an area that is messy.
- On a schedule, if the human wants one. Offer to set up a recurring task; do not assume.
- When an agent got confused and the cause was the repo, not the agent.

## Plots to walk

Look for what would mislead or slow the next agent. Not everything every visit; pick what matters most.

1. **Dead and duplicate code.** Unused exports, files, flags, branches that can never run. Two helpers doing the same job: keep one, move callers, delete the other.
2. **Half-finished migrations.** Old and new ways of doing the same thing side by side. Agents will pick whichever they find first. Move the remaining callers, then delete the old way.
3. **Repeated corrections.** Anything you or the human keep telling agents. Hand it to the `rules` skill; rule changes wait in `RULES.md`, not here.
4. **Agent instructions** (`AGENTS.md` and anything that points to it, skills). Prune them with the `rules` skill. Shorter and true beats complete.
5. **Docs that drifted.** Commands that no longer run, paths that moved, setup steps that are wrong. Leave decision records, changelogs and other append-only history alone.
6. **Tests that cost more than they catch.** Flaky, implementation-mirroring or duplicated tests: fix or delete. A bug that came back twice with no test: add one.
7. **Noise.** Comments that narrate what the code says, commented-out code, leftover debug output, stale TODOs nobody owns.
8. **Dependencies and config.** Unused packages, dead scripts, config for tools no longer used.
9. **Can an agent check its own work here?** Is there an obvious way to build, run and observe the app? If not, adding one is often the most valuable weed of all.

## A visit

1. **Look.** Survey the chosen plots. Workers on small models can do the searching (unused exports, duplicate helpers, stale paths in docs) and report back findings with locations. Add anything you notice but will not fix today to `.tstack/GARDEN.md`.
2. **Pick.** Choose by value: how often agents work in that area, times how badly the weed misleads them. A duplicated helper in a hot path beats a stale comment in a file nobody opens.
3. **Pull.** On its own branch, separate from feature work. Keep each change easy to review: one weed, or a handful of the same kind.
4. **Check.** Prove behaviour is unchanged at the project's usual verification level: build, typecheck, lint, the tests that cover it, and a run of the real thing if the area is user-facing.
5. **Ask.** Add each change to "Waiting for approval" in `.tstack/GARDEN.md`. The lead asks the human to approve them (see the `checkpoint` skill). Land what is approved; move rejected weeds back to the noticed list marked as rejected, so they are not pulled again.
6. **Log.** One line under Visits for each change that landed: what was pulled, how it was checked, the commit.

A whole visit can be handed to a worker with this skill as its brief.

## Area sign-off

After a redesign, or before a run of fixes in an area, tidy it first and then have it signed off: a worker that built none of it reads the whole area, not the diffs, against the quality list in the `verify` skill's review step, and asks whether a newcomer could change it correctly without a guide.

It returns signed off, or the weeds that stand in the way with their locations. Fixes in the area normally wait for the sign-off; the lead decides what cannot.

## Scorecard

Reviews see one change at a time; duplication and growth show only across the repo. On a schedule, or at checkpoints while much is landing, measure the main branch and compare with last time: product and test lines added and removed, comment lines, copied blocks, oversized files, and old ways still waiting to go. Keep it in `.tstack/GARDEN.md`. A number that keeps getting worse needs a cause and an owner, not a note.

## Agent-readiness survey

For a repo you are about to work in heavily, or on request, do a survey instead of a visit and report rather than fix:

- How does an agent build, test, run and observe this app? Is that written down and does it work?
- For the common tasks, is there one obvious way, or several competing ones?
- Which mistakes are caught by types, lint or tests, and which rely on someone remembering?
- Are the agent instructions short, current and consistent with the code?
- Where are the biggest weeds?

Give the human a short list ordered by payoff, and offer to start pulling.
