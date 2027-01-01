---
name: rules
description: Capture, place and prune the rules agents follow in a repo - corrections, repeated review comments, gardening findings, project decision rules and shared team standards. Use when an agent is corrected, someone says "always" or "never", a review comment repeats, a project closes, or agent instructions are getting long or contradictory.
---

# Rules

A rule exists to stop a mistake recurring. Put each one in the strongest home that will hold it, and keep the written ones few, short and true.

## Capture

When something might recur, add it to `.tstack/RULES.md` under Candidates: the rule as one imperative line, what happened, and where. One sighting is a note, not yet a rule.

A human stating a standard ("always", "never", "we do it this way") goes straight to Place.

## Promote

Promote a candidate when it comes up again, a reviewer raises it again, or a human confirms it. One costly mistake can justify promoting at once.

## Place

Use the strongest home that fits:

| Home | When it fits |
|---|---|
| Design it away: an API, a type, a single helper | The mistake can be made impossible |
| A check (lint, type, test) whose message says what to do instead | A tool can catch it |
| A canonical example in the code | It is a pattern to copy |
| The nearest folder's `AGENTS.md`, or a skill for a procedure | Needs judgement, applies to one area |
| The root `AGENTS.md` | Needs judgement, applies repo-wide |
| A decision rule in `.tstack/PROJECT.md` | Only matters for the current project. The lead adds these as it goes, without approval |

A check counts only if it runs wherever work is merged. When work moves to another machine, system or harness, run the gate there first.

In the same change, fix the existing occurrences and remove any written rule the new home makes redundant.

## Writing a rule

- One imperative line saying what to do, scoped to where it applies.
- Name the check that enforces it, if there is one.
- No history or dates; version control has them.

## Approval

Changes to repo rules (`AGENTS.md` files, checks, skills, the shared pack) wait for the human. Prepare each one in its own commit on a branch, with existing occurrences fixed and the checks passing, and add it to "Waiting for approval" in `.tstack/RULES.md`. The lead asks for approval (see the `checkpoint` skill). Land what is approved, mark what is rejected as dropped so it is not proposed again, and leave anything unanswered waiting.

## Prune

On gardening visits, at project close, and whenever a rule file stops reading quickly:

- Delete rules a check now enforces.
- Delete stale rules. If a rule contradicts the code, decide which is wrong; a wrong rule goes, wrong code is a weed.
- Merge duplicates. Between conflicting rules, the one nearer the code wins; a conflict between two standards is a question for the human.
- A rule agents keep breaking needs a stronger home, not stronger wording.
- At project close, promote each decision rule that holds beyond the project and drop the rest.

## Shared standards

Rules that hold across repos live in a shared standards pack: a repo of skills, plus shared check configs where the toolchain supports them, installed alongside tstack. Each repo's root `AGENTS.md` starts with "Read the <pack> standards before working"; the repo's own rules add to it, and the nearer rule wins within that repo.

- Promote a repo rule to the pack when a human calls it a team standard, then remove the local copy.
- When a local rule contradicts the pack, either fix the pack, or keep the local rule and mark it as an exception for this repo.
- Proposed pack changes go in this repo's `RULES.md` "Waiting for approval", with the pack branch, and are approved the same way.
