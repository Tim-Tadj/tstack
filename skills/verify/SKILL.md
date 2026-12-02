---
name: verify
description: Decide how much testing and checking a change actually needs, then show it works with evidence from the real thing. Covers picking a verification level, which tests are worth writing (and which to delete), and when a multi-angle review pays. Use before calling work done, when deciding whether to write tests, or when deciding what review a change needs.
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

## Review

Most changes need no separate review beyond the evidence. For larger or riskier changes, a review from a few distinct angles beats several reviewers with the same brief:

- **Correctness.** Does it do what the outcome needs, including edge cases?
- **Boundaries.** Inputs validated at the edges, errors handled where they can be handled, nothing unsafe exposed.
- **Simplicity.** Could it be smaller? Duplicates something that exists? Leaves dead code or half-migrations?

Send each angle to a worker (M or larger) with the diff and the outcome, on different providers where the project allows. A reviewer given an angle reviews only from that angle. Then judge the findings yourself: act on real problems, note trade-offs for the human, and dismiss noise with a one-line reason. Do not apply review suggestions automatically.
