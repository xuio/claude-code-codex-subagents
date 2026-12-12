# Release Notes

## v0.3.3

- Updated `sol` to GPT-6.2 Sol (`gpt-6.2-sol`).
- Moved `codex` to GPT-6.3 Astra (`gpt-6.3-astra`), matching `astra` and the plugin default. If you previously used `codex` for Sol, switch to `sol` or pin `gpt-6.1-sol`.

## v0.3.2

- Made GPT-6.3 Astra (`gpt-6.3-astra`) the default and updated the `astra` alias. Explicit models, presets, and `CODEX_SUBAGENTS_DEFAULT_MODEL` still take precedence.
- Fixed nested agents on current Codex CLI versions by loading their definitions from temporary TOML files and removing unsupported command-line overrides.

## v0.3.1

- Added a GitHub-hosted Claude Code marketplace with a bundled, dependency-free install and README install/update instructions.
- Added GPT-6.1 Sol (`sol`/`codex`), GPT-6 Astra (`astra`), and GPT-6 Luna (`luna`) presets and aliases for native tools, legacy tools, environment defaults, and nested subagents.
- Kept `max` and `ultra` reasoning hidden behind separate experimental MCP server flags; Luna rejects Ultra even when enabled.
- Retired Spark requests with migration guidance and refreshed model documentation and runtime checks.

## v0.3.0

Native Claude-facing tool surface:

- `codex_task`
- `codex_task_group`
- `codex_followup`
- `codex_wait_any`

`codex_task` defaults to a lean answer-first result, returns `session_id` only
for `background`, `keep_session`, or failure cases, diagnostics moved to
resources, and debug/legacy tools are hidden unless explicitly enabled.

Other highlights:

- App-server sessions are the default protocol for persistent Codex work.
- Live steering, cancellation, and resource notifications are supported.
- Successful one-shot app-server sessions close automatically when Claude did
  not request a retained session.
- App-server and exec turns share the same queue/backpressure limits.
- The plugin manifest invokes Node explicitly for portable startup.

## v0.2.0

First public-ready release candidate.

Highlights:

- Read-only-by-default Codex delegation from Claude Code.
- Codex desktop binary preferred automatically.
- Single, parallel, aggregate, persistent-session, async-session, steering,
  recovery, and diagnostics tools.
- Codex Spark preset and nested Codex subagent support.
- App-server sessions with recoverable metadata and live steering.
- Backpressure, progress events, response compaction, output artifacts, verbose
  logs, and debug bundles.
- Local install/update script and tracked wiki source.

Recommended install:

```sh
npm run install:local
```

Recommended CI-safe validation:

```sh
npm run test:ci
npm run check:dist
```
