# Models

Each model size (tier) lists options from any providers, named by family. Size is independent of role: a worker on hard work may need L or XL. Use the first unless another suits the piece better, mix providers freely, or use any `provider:family` that is not listed.

| Tier | Options |
|---|---|
| S | anthropic:haiku, openai:luna, google:flash-lite, meta:ember |
| M | anthropic:sonnet, openai:terra, google:hydrogen, meta:spark |
| L | anthropic:opus, openai:sol, google:neon, meta:wonder |
| XL | anthropic:fable, openai:astra, google:neon, meta:wonder |

A project can replace any tier's options under "Models" in `.tstack/PROJECT.md`.

## From family to model

A family means the newest model in it. Get the current ID from whatever lists models: the harness, the provider's CLI, or the provider's `/models` endpoint. Take the highest version whose name matches the family exactly, skipping TTS, mini and other variants. Prefer stable; use a preview only when no stable model exists. A full ID with a version pins that model.

| Provider | ID shape |
|---|---|
| Anthropic | `claude-<family>-<version>` (most harnesses also accept the bare family) |
| OpenAI | `gpt-<version>-<family>` |
| Google | `gemini-<version>-<family>` |
| Meta | `muse-<family>-<version>` |

## Running a model the harness cannot

Use the harness's own agents for any model it can run, and only providers the project allows. For a model the harness cannot run, hand the piece to that provider's own headless coding agent (Claude Code, Codex, Gemini CLI, Muse Code and so on), in its own checkout, with the role card and hand-off as the prompt; check its current flags for choosing a model and allowing edits. Work that needs no tools, such as a review or a consult, only needs one call to the provider's API with everything in the prompt. Check the result yourself either way.
