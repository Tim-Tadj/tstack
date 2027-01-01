---
name: verify
description: Decide how much testing and checking a change actually needs, then show it works with evidence from the real thing. Covers picking a verification level, which tests are worth writing (and which to delete), the merge gate, and how changes are reviewed, for correctness and for quality. Use before calling work done, when deciding whether to write tests, or when a change is ready for review or merge.
---

# Verify

Get confidence that the change works, at a cost that fits the change. Write tests where they will keep catching real problems; skip ones that only restate the code.

## Pick a level

Set a default for the project in `PROJECT.md`, then move up or down per change.

**Light.** Prototypes, throwaway scripts, docs, internal tooling with one user, early exploration.
- Run it once and look at the result. Typecheck or lint if it is already set up. No new tests.

**Standard (the usual default).** Normal product or library changes.
- Run the real thing through the changed behaviour and capture what you saw (command output, a screenshot, a log).
- Typecheck and lint.
- Add a test where the logic is fiddly, where it has broken before, or where other agents will keep changing it.

**Thorough.** Anything where a bug is expensive: money, data loss or corruption, security, safety, concurrency, public APIs others depend on, migrations.
- Tests on the behaviour through its public entry points, including the edge cases that matter.
- Exercise real boundaries (database, network, file system, device) rather than mocks where you can.
- Runtime evidence on the real system.
- Consider property-based tests for logic with many input combinations, and a multi-angle review (below).

Safety-critical and regulated work is verified to whatever the governing standards and sign-off process require. This skill does not replace that.

## Is this test worth it?

Write it if most of these are true:

- It would catch a mistake someone (or some agent) is reasonably likely to make.
- It calls the code the way real callers do and checks a concrete expected result.
- It would fail if the behaviour broke, and would keep passing through a harmless refactor.
- It runs fast and the same way every time.

Skip or delete it if:

- It would still pass if the function returned nothing useful.
- It mirrors the implementation line by line, so every refactor breaks it.
- It is flaky, slow and rarely catches anything.
- A type or a lint rule could make the mistake impossible instead. Prefer that.

One check that drives the real feature end to end is often worth more than many small tests of internals.

## Evidence, not claims

"Should work" and "tests pass" are not the same as "works". When reporting a piece done, include what was run and what came back. Label anything you did not directly observe as inferred. If something could not be checked (no environment, no access), say so plainly rather than implying it was.

If the project has no easy way for an agent to run and observe the app, that is worth fixing once (a script, a CLI, a short "how to run and check" section). Note it as a gardening item.

## The merge gate

What can be counted is checked by a script, not by a reviewer's memory. One command runs every check, gives the same answer on every machine the work lands from, and is run on each change before it merges.

- Checks that usually pay: new comments without a stated reason, copied code, unused code and dependencies, oversized files and functions, calls to a banned old way, large additions that remove nothing.
- In a repo that already has problems, compare with the base branch: a count in a changed file rises only where the change names the reason.
- A gate that cannot run here is broken: say so and fix it before more work lands. Do not swap in a weaker one.

## Review and merge

Every change to the main branch is reviewed and approved by an agent other than the one that made it. The human is not a gate; they see what landed at checkpoints.

1. **Worker proves it.** It works on its own branch and reports evidence at the agreed level.
2. **Reviewer checks it.** A separate worker, ideally a smaller model or another allowed provider, gets the diff, the hand-off, the evidence, the `AGENTS.md` files that apply, the decision rules and the `principles` skill. Nothing else. It:
   - runs only the tests that cover the change, not the whole suite;
   - checks the change does what the hand-off asked, follows the repo's rules and decision rules, and fits the principles;
   - checks the quality of the code, reading the code around the change as well as the diff. Must fix:
     - a second place that decides something, or a copy of something the repo already has;
     - an old way left behind without a named change that removes it;
     - a special case, flag or guard that hides the cause instead of fixing it;
     - a name, type or boundary that needs a comment or an explanation to be used correctly;
     - more code than the job needs, when it can show the smaller version;
   - grades findings must fix, should fix or nit, and returns approve or changes needed, with a line each on correctness and quality. It does not fix anything.

   Depth follows the level: light reads the diff against the rules; standard adds the tests that matter; thorough adds a run of the real thing and two or three reviewers, each from one angle (correctness, boundaries, simplicity).
3. **Fix only what must be fixed.** Must-fix findings go back to the original worker. The reviewer re-checks just those fixes. Should-fix items go to the "Later" list or `GARDEN.md`; nits are dropped.
4. **Stop looping.** If the same finding comes back, worker and reviewer disagree, or a new round finds new problems in unchanged code, the lead makes one call (consulting a larger model if needed) and records it as a decision rule.
5. **Merge.** Once approved and the gate passes, a worker on a small model brings the branch up to date, re-runs the tests that cover the change, and merges to main.

The lead reads each verdict and its evidence, not the diff. It opens a diff only for risky pieces, an occasional sample, or anything that looks off.
