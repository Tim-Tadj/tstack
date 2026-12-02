---
name: setup
description: Set up tstack in a repo - create the .tstack/ project folder from templates, choose the model options for each tier from any providers and check they will work, and optionally add a pointer to the project's agent instructions. Use for /tstack:setup or "set up tstack here".
---

# Setup

1. **Project folder.** Create `.tstack/` at the repo root with copies of the `project` skill's templates: `PROJECT.md`, `PLAN.md`, `DECISIONS.md`, `STATUS.md`, `GARDEN.md`, `models.json`. Skip any that already exist. Ask whether the human wants `.tstack/` committed (useful for teams and handoffs) or ignored (personal working notes). Default: committed.

2. **Model tiers.** Show the current tiers with `node ../delegate/scripts/tiers.mjs show` (relative to this skill's folder). Ask whether the human wants different model options in any tier for this project (any mix of providers). Write only the tiers that change to `.tstack/models.json`. Then:
   - Run `tiers.mjs check`. It reports missing CLIs, unset API keys, and model IDs a provider does not list. Pass on anything that matters for the models they intend to use.
   - If `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` is set to `1`, Claude Code ignores agent models and every native tier runs on one model. Tell the human and let them decide.
   - If they want the whole session on other providers, offer `tiers.mjs litellm` and point them at `references/models.md` in the delegate skill (gateway route).

3. **Agent instructions pointer (optional).** Offer to add one line to the repo's `CLAUDE.md` (or `AGENTS.md`): "Project state for ongoing work is in `.tstack/`; read `STATUS.md` before starting." Do not add more than that.

4. **First look (optional).** Offer a quick agent-readiness survey (`/tstack:garden`) if the repo is new to you.

Tell the human what was created and what was left alone.
