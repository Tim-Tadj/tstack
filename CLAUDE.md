# tstack

A Claude Code plugin. Skills in `skills/<name>/SKILL.md`, agents in `agents/<name>.md`, manifests in `.claude-plugin/`.

- Keep it small. Every skill description loads in every session that has the plugin. Add a skill only when an existing one cannot reasonably cover the need.
- Defaults, not limits. Describe signals and let the lead judge; do not add fixed caps or mandatory steps.
- Bump the version in both `plugin.json` and `marketplace.json` for any change users should receive, and note it in `CHANGELOG.md`.
- Run `node scripts/validate.mjs` before committing.
