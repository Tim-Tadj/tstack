---
name: setup
description: Set up tstack in a repo - create the .tstack/ project folder from templates, check the model tiers will actually apply, and optionally add a pointer to the project's agent instructions. Use for /tstack:setup or "set up tstack here".
---

# Setup

1. **Project folder.** Create `.tstack/` at the repo root with copies of the `project` skill's templates: `PROJECT.md`, `PLAN.md`, `DECISIONS.md`, `STATUS.md`, `GARDEN.md`. Skip any that already exist. Ask whether the human wants `.tstack/` committed (useful for teams and handoffs) or ignored (personal working notes). Default: committed.

2. **Model tiers.** Check that per-agent models will apply:
   - If `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` is set to `1`, Claude Code ignores agent models and every tier runs on one model. Tell the human and let them decide.
   - If `CLAUDE_CODE_SUBAGENT_MODEL` is set, it only applies where neither the spawn nor the agent sets a model, so tstack's agents are unaffected. Mention it only if relevant.
   - Optionally spawn `tstack:worker-s` with a trivial task asking which model it is running on, to confirm.
   If the human wants different defaults for this project, record them under "Models" in `PROJECT.md`.

3. **Agent instructions pointer (optional).** Offer to add one line to the repo's `CLAUDE.md` (or `AGENTS.md`): "Project state for ongoing work is in `.tstack/`; read `STATUS.md` before starting." Do not add more than that.

4. **First look (optional).** Offer a quick agent-readiness survey (`/tstack:garden`) if the repo is new to you.

Tell the human what was created and what was left alone.
