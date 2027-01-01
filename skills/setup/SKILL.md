---
name: setup
description: Set up tstack in a repo - create the .tstack/ project folder, choose model options and which providers may see the code, and add the lead lines to AGENTS.md. Use for "set up tstack here" or before the first tstack project in a repo.
---

# Setup

Work out sensible defaults first, then ask the human everything in one batch, showing the proposed `AGENTS.md` lines. Their reply is the approval.

1. **Project folder.** Create `.tstack/` at the repo root with copies of the `project` skill's templates. Skip any that already exist, and `STATUS.md` (the `checkpoint` skill writes it). Ask whether `.tstack/` is committed (shared with the team and other machines) or ignored (personal notes). Default: committed. If ignored, add `.tstack/` to `.gitignore`.

2. **Models.** Show the tier options from the `delegate` skill's `references/models.md`. Ask which providers may receive this repo's code, and whether any tier should use different options. Record both under "Models" in `.tstack/PROJECT.md`.

3. **AGENTS.md.** Add these lines to the root `AGENTS.md`, after a shared standards line if the team has a pack (the `rules` skill):

   ```
   The session the user starts is the tstack lead: follow the `lead` skill. An agent started by another agent is a worker: follow your role card and hand-off.
   Project state is in `.tstack/`; read `.tstack/STATUS.md` if it exists before starting.
   ```

4. **Merge gate.** Find the command that checks a change before it merges, run it here, and note it in `PROJECT.md` under "Verification". If there is none, propose one (the `verify` skill).

5. **First look (optional).** Offer a quick agent-readiness survey (the `garden` skill) if the repo is new to you.

Tell the human what was created and what was left alone.
