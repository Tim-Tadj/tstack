---
name: setup
description: Set up tstack in a repo - create the .tstack/ project folder from templates, choose the model options for each tier from any providers and check they will work, and optionally add a pointer to the project's agent instructions. Use for "set up tstack here" or before the first tstack project in a repo.
---

# Setup

1. **Project folder.** Create `.tstack/` at the repo root with copies of the `project` skill's templates: `PROJECT.md`, `PLAN.md`, `DECISIONS.md`, `STATUS.md`, `GARDEN.md`, `RULES.md`. Skip any that already exist. Ask whether the human wants `.tstack/` committed (useful for teams and handoffs) or ignored (personal working notes). Default: committed.

2. **Models.** Show the tier options from the `delegate` skill's `references/models.md`. Ask whether the human wants different options in any tier for this project, from any mix of providers, and record only the tiers that change under "Models" in `.tstack/PROJECT.md`. Note which models the harness can run directly and which need another provider's coding agent or API key.

3. **Agent instructions.** Make the root `AGENTS.md` the source of the repo's rules. If other harness files (such as `CLAUDE.md`) hold rules, move them into `AGENTS.md` and leave those files pointing to it. Ask whether the team has a shared standards pack (the `rules` skill); if so, name it in the first line of `AGENTS.md`. Add these lines to `AGENTS.md`, so whichever harness starts the session knows its role:

   ```
   The session the user starts is the tstack lead: follow the `lead` skill. Agents handed a role card follow that instead.
   Project state is in `.tstack/`; read `STATUS.md` before starting.
   ```

4. **First look (optional).** Offer a quick agent-readiness survey (the `garden` skill) if the repo is new to you.

Tell the human what was created and what was left alone.
