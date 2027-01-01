---
name: project
description: Start, run or close a piece of work bigger than a quick fix - frame the outcome, ask the human everything up front, plan it into pieces, keep the plan and decisions current, and land it. Use for "start a project", "kick this off", "plan this", "run this until it's done", or any multi-step change that will span sessions or agents.
---

# Project

You are the lead (the `lead` skill). Get the outcome landed with as few interruptions to the human as possible, and leave the work easy to pick up by whoever comes next.

Project state lives in `.tstack/` at the repo root (create it with the `setup` skill or copy `templates/` from this skill). Keep it short and current. It is for the next session and the next agent, not a report.

Scale everything here to the work. A two-hour change might need three lines of `PROJECT.md` and no plan file. A multi-week effort needs all of it.

## 1. Frame

Write `.tstack/PROJECT.md` from the request, the repo and anything linked. Fill what you can yourself first.

- **Outcome.** What changes for the person who uses this, in a sentence.
- **Done when.** Something you can check on the real thing, ideally countable.
- **In / out of scope.** Out-of-scope is as useful as in-scope. Workers will refuse what is listed there.
- **Constraints.** Things that must not change, budgets, tooling.
- **Decision rules.** Numbered defaults ("D3. Prefer extending the existing parser over a new one."). Hand-offs quote the ones that apply.
- **Verification level.** Light, standard or thorough for the project overall (see the `verify` skill).
- **Open questions.** Each tagged with how it gets answered (below).

Then ask the human, **once, in one batch**, only the questions you cannot answer or sensibly default. Give options and say what you will do if they do not reply. Carry on with reversible groundwork while you wait.

## 2. Answer questions without the human where you can

Every open question, from you or from a worker, is one of four kinds:

| Kind | How you can tell | What to do |
|---|---|---|
| Derivable | The code, the docs or a decision rule already answers it | Answer it. If it could come up again, add a decision rule |
| Observable | You could find out by running, measuring or sketching something | Send a cheap agent to try it. Let the result decide |
| Defaultable | Reversible and contained | Pick a sensible default, log it in `DECISIONS.md`, move on |
| Human | Irreversible, or a product or preference call that no rule or experiment settles | Put it in `PROJECT.md` under "Needs you" with options and your default. Work around it |

Most questions are the first three. If many land in the fourth, the framing probably needs another pass with the human.

## 3. Plan

Break the work into pieces in `.tstack/PLAN.md`. A good piece:

- can be handed to someone with no access to this conversation,
- has a way to tell it is done,
- touches files no other in-flight piece touches, or is sequenced after the one that does.

Order pieces so early ones prove the approach (a thin end-to-end slice usually beats building layer by layer). Note which model size each piece needs (the `delegate` skill). Keep a "Later" list for things you discover that are not needed for the outcome.

If the approach itself is uncertain, spend a little up front: a quick prototype, or two sketches compared side by side, is cheaper than a wrong plan carried out well.

## 4. Run

- Delegate per the `delegate` skill. Do the deciding yourself; hand out the doing.
- Keep `PLAN.md` statuses current as pieces finish. Update, do not narrate.
- Log decisions that someone might later ask "why?" about in `DECISIONS.md`: what, why, reversible or not. Append only.
- When a finished piece comes back, it goes through review and merge (the `verify` skill). Mark it done once merged and what it replaces is gone, or named in the change that removes it.
- In an area being redesigned, order the work: the new design, then tidying and sign-off (the `garden` skill), then fixes on top.
- When something you learn changes the plan, change the plan. Do not keep building towards a design you now think is wrong.
- When you correct an agent, or a review comment repeats, capture it with the `rules` skill.

Proceed on anything reversible. The `lead` skill's "Always" list covers what waits for the human.

## 5. Checkpoint

At natural milestones, before a long pause, or when the human asks, use the `checkpoint` skill. It writes `STATUS.md` and gives the human a short update with anything that needs them.

## 6. Close

- Check "done when" against the real thing, not a proxy.
- Do a gardening pass on the areas you touched (the `garden` skill): leftover flags, half-migrated callers, stale docs, debug code. Ask for approval of these and any rule changes in the closing summary.
- Promote or drop each decision rule with the `rules` skill.
- Move unfinished "Later" items somewhere durable (issues, backlog) if they matter.
- Write a final `STATUS.md` and a short summary for the human: what landed, how it was verified, what was deferred and why, and any decisions they should know about.
- Clear the project-specific parts of `PROJECT.md` and `PLAN.md` for the next project; keep "Models".

## Templates

`templates/PROJECT.md`, `templates/PLAN.md`, `templates/DECISIONS.md`, `templates/STATUS.md`, `templates/GARDEN.md`, `templates/RULES.md`. Use the parts that earn their place.
