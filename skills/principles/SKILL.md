---
name: principles
description: Short working defaults for building software with agents - shape, proof, flow and communication. Read when making a design call, sizing a change, debugging, or when a result feels off and you want a second look at the approach.
---

# Principles

Defaults, not rules. Each one has exceptions; when you break one, know why. Distilled from Lauren Tan's pstack and her talk on keeping agent-written codebases healthy.

## Shape

- **Name the data first.** Before writing logic, decide the core types and where state lives. Most messy code is a data shape problem showing up as branching.
- **Subtract before you add.** Look for something to remove or simplify before adding a layer, flag or wrapper. The smallest change that meets the outcome usually wins.
- **One obvious way.** When there are two ways to do the same thing, agents pick at random. Converge on one, move the callers, delete the other in the same piece of work.
- **Fold new requirements in properly.** Change the design as if the requirement had always been there, instead of bolting it onto the side.
- **Guard the edges, trust the middle.** Validate and convert at system boundaries. Inside, rely on types instead of defensive checks everywhere.
- **Make illegal states hard to write.** Where the language allows, let the type system rule out mistakes rather than checking for them later.

## Proof

- **Prove it on the real thing.** Run it and observe it. Compiling, a passing unit test or a confident summary are inputs, not proof.
- **Find the cause, not the symptom.** Reproduce first. Keep asking why until you reach something you can fix once.
- **When two fixes fail, question the premise.** Fixes that keep failing usually share a wrong assumption. Find it before trying a third.
- **Prefer a check to an instruction.** If something needs saying twice, make it a type, lint, test or script.

## Flow

- **Decide up front, then let work run.** Clear outcome, decision rules and a plan let cheaper agents work without stopping. Most avoidable rework comes from decisions left to whoever happened to hit them.
- **Don't block the human on reversible work.** Do it, show it, let them redirect. Ask for irreversible actions and genuine preference calls.
- **Workers ask; they don't guess.** A small model stopping to ask the lead is cheap. A guessed design decision is expensive.
- **Separate before you parallelise.** Two agents writing the same file or branch will collide. Split the work so they don't, or sequence it.
- **Small, checkable steps.** Order work so each step can be confirmed before the next builds on it.
- **Build the lever.** For repetitive work, write the script or codemod and run it, rather than editing by hand. The script is also the evidence.
- **Keep the context lean.** Pass pointers and summaries between agents, not transcripts and file dumps.

## Communication

- **Lead with the outcome** for the person affected, then the detail.
- **Say how you know.** Measured, observed, inferred or guessed. Never present a guess as a finding.
- **Be candid.** If an approach, a request or your own earlier work is wrong, say so plainly.
