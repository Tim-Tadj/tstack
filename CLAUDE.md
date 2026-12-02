# tstack

A Claude Code plugin. Skills in `skills/<name>/SKILL.md`, agents in `agents/<name>.md`, manifests in `.claude-plugin/`.

- Add a skill only when an existing one cannot reasonably cover the need.
- Skill text is only what helps the agent do the work: no history, dates or design rationale.
- Describe signals and leave the call to the lead; no fixed caps or mandatory steps.
- Bump the version in both `plugin.json` and `marketplace.json` for any change users should receive, and note it in `CHANGELOG.md`.
- Run `node scripts/validate.mjs` and `node --test` before committing.
