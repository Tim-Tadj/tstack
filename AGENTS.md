# tstack

Agent Skills in `skills/<name>/SKILL.md`. Plugin manifests in `.claude-plugin/`, `.codex-plugin/` and `.agents/plugins/`.

- Keep it harness-neutral: no instructions on how to run agents, and no tool or harness names in skills except as examples.
- Add a skill only when an existing one cannot reasonably cover the need.
- Skill text is only what helps the agent do the work: no history, dates or design rationale.
- Describe signals and leave the call to the lead; no fixed caps or mandatory steps.
- No long dashes; use a short dash (-).
- Bump the version in every manifest for any change users should receive, and note it in `CHANGELOG.md`.
