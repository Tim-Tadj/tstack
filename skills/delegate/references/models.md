# Models across providers

Each tier lists model options from any providers. The first is used when only the tier is named; any other option, or any `provider:family` at all, can be named instead.

| Tier | Default options |
|---|---|
| S | anthropic:haiku, openai:luna, google:flash-lite, meta:ember |
| M | anthropic:sonnet, openai:terra, google:hydrogen, meta:spark |
| L | anthropic:opus, openai:sol, google:neon, meta:wonder |
| XL | anthropic:fable, openai:astra, google:neon, meta:wonder |

A family resolves to the newest model in it from the provider's own model list (`catalog.match` in the config). Anthropic families are Claude Code aliases and resolve natively. A value with a version number is used as an exact model ID.

## Setting it

Defaults are in `models.default.json` in this skill. A project's `.tstack/models.json` replaces whichever tiers it lists:

```json
{
  "tiers": {
    "M": ["google:flash", "openai:terra"],
    "L": ["anthropic:opus", "google:neon"]
  }
}
```

To add a provider, add it under `providers` with a route and a `catalog.match` pattern. Any OpenAI-compatible endpoint (OpenRouter, a local Ollama server) works with the `api` route.

## Targets

| You write | Means |
|---|---|
| `M` | Tier M's first option |
| `openai:M` | Tier M's OpenAI option |
| `google:flash` | That family on Google |
| `openai:gpt-6.1-sol` | That exact model |

`node scripts/tiers.mjs resolve <target>` shows the provider, model and how to run it. `show` prints the tier table.

## Routes

| Route | How | Use for | Watch for |
|---|---|---|---|
| **native** | A tstack agent spawned with the tier's alias | Anthropic tiers | - |
| **cli** | The provider's coding agent, headless, in the working directory: `codex exec` (OpenAI), `gemini -p` (Google) | Agentic work on another provider's model: editing code, running tests | Needs the CLI installed and signed in. The default Codex arguments allow edits inside the working directory. The default Gemini arguments use `-y`, which approves every tool action, so give it its own worktree |
| **api** | One request to an OpenAI-compatible chat endpoint (`run --route api`) | Reviews of a diff, second opinions, consults, summaries, drafting | No tools or file access; put everything it needs in the brief |
| **gateway** | The whole Claude Code session through an LLM gateway. `tiers.mjs litellm` writes a LiteLLM config and the `ANTHROPIC_DEFAULT_*_MODEL` settings that point each alias at its tier | Running native agents on other providers | Not supported by Anthropic; tool use quality varies by model |

`tstack:external` wraps the cli and api routes and reports like any other worker.

## Keys and CLIs

| Provider | CLI | Key | API base |
|---|---|---|---|
| Anthropic | native | `ANTHROPIC_API_KEY` (gateway only) | - |
| OpenAI | `codex` | `OPENAI_API_KEY` | `https://api.openai.com/v1` |
| Google | `gemini` | `GEMINI_API_KEY` | `https://generativelanguage.googleapis.com/v1beta/openai` |
| Meta | none configured | `MODEL_API_KEY` | `https://api.meta.ai/v1` |

Resolving a family reads the provider's model list, using its key or, where configured, a CLI command that lists models (`codex debug models` for OpenAI). The list is cached for a day in `.tstack/models.cache.json`; pass `--refresh` to re-read it. `tiers.mjs check` reports missing CLIs and keys and what each family resolves to.
