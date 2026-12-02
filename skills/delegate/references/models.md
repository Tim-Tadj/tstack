# Models

Each tier lists options from any providers, named by family. Use the first unless another suits the piece better, mix providers freely, or use any `provider:family` that is not listed.

| Tier | Options |
|---|---|
| S | anthropic:haiku, openai:luna, google:flash-lite, meta:ember |
| M | anthropic:sonnet, openai:terra, google:hydrogen, meta:spark |
| L | anthropic:opus, openai:sol, google:neon, meta:wonder |
| XL | anthropic:fable, openai:astra, google:neon, meta:wonder |

A project can replace any tier's options under "Models" in `.tstack/PROJECT.md`.

## From family to model

A family means the newest model in it. Get the current ID from whatever lists models: the harness, the provider's CLI, or the provider's `/models` endpoint. Take the highest version whose name matches the family exactly, skipping preview, TTS, mini and other variants. A full ID with a version pins that model.

| Provider | ID shape |
|---|---|
| Anthropic | `claude-<family>-<version>` (most harnesses also accept the bare family) |
| OpenAI | `gpt-<version>-<family>` |
| Google | `gemini-<version>-<family>` |
| Meta | `muse-<family>-<version>` |

## Running a model the harness cannot

Use the harness's own agents for any model it can run. For one it cannot, hand the piece to that provider's coding agent, headless, in its own checkout, with the role card and hand-off as the prompt. Then check the result yourself.

| Provider | Headless coding agent | OpenAI-compatible API | Key |
|---|---|---|---|
| Anthropic | `claude -p --model <model>` | - | `ANTHROPIC_API_KEY` |
| OpenAI | `codex exec -m <model> --sandbox workspace-write -` (prompt on stdin) | `https://api.openai.com/v1` | `OPENAI_API_KEY` |
| Google | `gemini -m <model> -p "<prompt>"` (needs approval to edit unattended) | `https://generativelanguage.googleapis.com/v1beta/openai` | `GEMINI_API_KEY` |
| Meta | Muse Code (`muse exec`) | `https://api.meta.ai/v1` | `MODEL_API_KEY` |

Work that needs no tools (a review of a diff, a consult, a second opinion) only needs one API call. Put everything the model needs in the prompt, since it cannot read the repo.
