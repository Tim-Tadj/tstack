# Changelog

## 0.2.0

- Model tiers span providers. Each tier lists model options from any providers by family, resolved to the newest model in that family. Projects set their own options in `.tstack/models.json`.
- `skills/delegate/scripts/tiers.mjs`: show, resolve, run (via the provider's coding-agent CLI or an OpenAI-compatible API), check, and LiteLLM gateway config.
- `tstack:external` agent runs a piece on another provider's model and reports like a worker.
- `/tstack:setup` sets each tier's options and checks CLIs, keys and models.
- Tests for `tiers.mjs`; CI runs them.

## 0.1.0

- First version: `project`, `delegate`, `verify`, `garden`, `checkpoint`, `setup` and `principles` skills; `worker-s`, `worker-m`, `lead`, `consult` and `gardener` agents; `.tstack/` templates; validation script and CI.
