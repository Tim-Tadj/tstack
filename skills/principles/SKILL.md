---
name: principles
description: Short working defaults for building software with agents - shape, proof and communication. Read when making a design call or when a result feels off and you want a second look at the approach.
---

# Principles

Defaults, not rules. When you break one, know why.

## Shape

- **Don't over-engineer.** Build what the outcome needs now. No speculative layers, options, abstractions or process.
- **Name the data first.** Before writing logic, decide the core types and where state lives.
- **Subtract before you add.** Look for something to remove or simplify before adding a layer, flag or wrapper. The smallest change that meets the outcome usually wins.
- **One obvious way.** When there are two ways to do the same thing, converge on one, move the callers, and delete the other in the same piece of work.
- **Fold new requirements in properly.** Change the design as if the requirement had always been there, instead of bolting it onto the side.
- **Guard the edges, trust the middle.** Validate and convert at system boundaries. Inside, rely on types instead of defensive checks everywhere.
- **Make illegal states hard to write.** Where the language allows, let the type system rule out mistakes.

## Proof

- **Find the cause, not the symptom.** Reproduce first. Keep asking why until you reach something you can fix once.
- **Small, checkable steps.** Order work so each step can be confirmed before the next builds on it.
- **Build the lever.** For repetitive work, write the script or codemod and run it, rather than editing by hand.

## Communication

- **Lead with the outcome** for the person affected, then the detail.
- **Say how you know.** Measured, observed, inferred or guessed. Never present a guess as a finding.
- **Be candid.** If an approach, a request or your own earlier work is wrong, say so plainly.
