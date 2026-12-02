---
name: garden
description: Tend the repo so the next agent copies good patterns instead of bad ones - pull dead code, finish half-done migrations, turn repeated corrections into checks, keep agent instructions short and true, and fix drifted docs. Small, behaviour-preserving visits. Use for "garden", "tidy the repo", "clean up after this project", "why do agents keep doing X", or a periodic maintenance pass.
---

# Garden

Agents learn the codebase by copying it. Whatever is already there, good or bad, is what they reproduce: a hack left in one place becomes the pattern in ten. Gardening keeps the repo a good example to copy. It is small, steady and boring on purpose. A visit pulls a few weeds and leaves; it does not redesign the garden.

Gardening never changes behaviour. If a fix would, it is a project item, not a weed.

## When to visit

- At the end of a project, over the areas it touched.
- When you have corrected an agent for the same thing twice.
- Before starting work in an area that is messy (clear the bed before planting).
- On a schedule, if the human wants one. Offer to set up a recurring task; do not assume.
- When an agent got confused and the cause was the repo, not the agent.

## Plots to walk

Look for what would mislead or slow the next agent. Not everything every visit; pick what matters most.

1. **Dead and duplicate code.** Unused exports, files, flags, branches that can never run. Two helpers doing the same job: keep one, move callers, delete the other.
2. **Half-finished migrations.** Old and new ways of doing the same thing side by side. Agents will pick whichever they find first. Move the remaining callers, then delete the old way.
3. **Repeated corrections.** Anything you or the human keep telling agents. Turn it into the strongest check that fits: a type that makes the mistake impossible, a lint rule whose message says what to do instead, a single helper everyone calls, a test. Then fix the existing occurrences, because a new rule does not remove the old weeds. Then delete the instruction it replaces.
4. **Agent instructions** (`CLAUDE.md`, `AGENTS.md`, skills, rules). Remove lines that are stale, contradict the code, or are now enforced by a check. Keep what only judgment can apply. Shorter and true beats complete.
5. **Docs that drifted.** Commands that no longer run, paths that moved, setup steps that are wrong. Leave decision records, changelogs and other append-only history alone.
6. **Tests that cost more than they catch.** Flaky, implementation-mirroring or duplicated tests: fix or delete. A bug that came back twice with no test: add one.
7. **Noise.** Comments that narrate what the code says, commented-out code, leftover debug output, stale TODOs nobody owns.
8. **Dependencies and config.** Unused packages, dead scripts, config for tools no longer used.
9. **Can an agent check its own work here?** Is there an obvious way to build, run and observe the app? If not, adding one is often the most valuable weed of all.

## A visit

1. **Look.** Survey the chosen plots. A `tstack:worker-s` or two can do the searching (unused exports, duplicate helpers, stale paths in docs) and report back findings with locations. Add anything you notice but will not fix today to `.tstack/GARDEN.md`.
2. **Pick.** Choose by value: how often agents work in that area, times how badly the weed misleads them. A duplicated helper in a hot path beats a stale comment in a file nobody opens.
3. **Pull.** On its own branch (or worktree), separate from feature work. Keep each change easy to review: one weed, or a handful of the same kind.
4. **Check.** Prove behaviour is unchanged at the project's usual verification level: build, typecheck, lint, the tests that cover it, and a run of the real thing if the area is user-facing.
5. **Log.** One line in `.tstack/GARDEN.md` under Visits: what was pulled, how it was checked, the PR or commit.

`tstack:gardener` runs a whole visit in its own worktree if you would rather hand it off.

## Agent-readiness survey

For a repo you are about to work in heavily, or on request, do a survey instead of a visit and report rather than fix:

- How does an agent build, test, run and observe this app? Is that written down and does it work?
- For the common tasks, is there one obvious way, or several competing ones?
- Which mistakes are caught by types, lint or tests, and which rely on someone remembering?
- Are the agent instructions short, current and consistent with the code?
- Where are the biggest weeds?

Give the human a short list ordered by payoff, and offer to start pulling.
