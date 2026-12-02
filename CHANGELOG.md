# Changelog

## 0.3.0

- Harness-neutral: works in any harness that reads Agent Skills. Skills no longer describe how to run agents.
- Agent definitions replaced by tier role cards in `skills/delegate/roles/`.
- Model tiers are a table of `provider:family` options in `skills/delegate/references/models.md`; projects override them in `.tstack/PROJECT.md`.
- Pure markdown: scripts, tests and CI removed.
- Codex plugin manifest added.

## 0.2.0

- Model tiers span providers, named by family.

## 0.1.0

- First version: `project`, `delegate`, `verify`, `garden`, `checkpoint`, `setup` and `principles` skills, and `.tstack/` templates.
