# tstack

Agent Skills in `skills/<name>/SKILL.md`. Plugin manifests in `.claude-plugin/`, `.codex-plugin/` and `.agents/plugins/`.

- Don't over-engineer: add only what the skills need now.
- Keep it harness-neutral: no instructions on how to run agents; harness and tool names only as examples.
- Add a skill only when an existing one cannot reasonably cover the need.
- Skill text is only what helps the agent do the work: no history, dates or design rationale.
- Describe signals and leave the call to the lead; no fixed caps or mandatory steps beyond the lead's "Always" list.
- GB English. No long dashes; use a short dash (-).
- Bump the version in every manifest for any change users should receive.
