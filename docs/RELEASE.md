# Release Notes

## v0.3.3

- Updated `sol` to GPT-6.2 Sol (`gpt-6.2-sol`).
- Moved `codex` to GPT-6.3 Astra (`gpt-6.3-astra`), matching `astra` and the plugin default. If you previously used `codex` for Sol, switch to `sol` or pin `gpt-6.1-sol`.

## v0.3.2

- Made GPT-6.3 Astra (`gpt-6.3-astra`) the default and updated the `astra` alias. Explicit models, presets, and `CODEX_SUBAGENTS_DEFAULT_MODEL` still take precedence.
- Fixed nested agents on current Codex CLI versions by loading their definitions from temporary TOML files and removing unsupported command-line overrides.

## v0.3.1

Install from the repository marketplace:

```sh
claude plugin marketplace add xuio/claude-code-codex-subagents
claude plugin install codex-subagents@codex-subagents --scope user
```

The marketplace ships the built MCP server and skill, with no npm install or
build step. This release also adds Sol, Astra, and Luna aliases, retires Spark,
and keeps Max/Ultra reasoning behind independent experimental flags.
See the [README](../README.md#install-through-claude-code-marketplace) for setup
requirements, update instructions, and migration from the local development install.

## v0.3.0

`v0.3.0` focuses on making Codex subagents feel native to Claude.

Highlights:

- Default tool surface is now `codex_task`, `codex_task_group`, and
  `codex_followup`, with `codex_wait_any` for collecting parallel background
  sessions.
- `codex_task` now defaults to a lean answer-first payload; it returns a
  `session_id` for `background`, `keep_session`, or failure cases.
- App-server sessions are the default protocol, support live steering and
  resource notifications, and archive matching Codex Desktop threads best-effort
  on cancellation or retention pruning.
- One-shot app-server sessions are closed after successful foreground runs when
  Claude did not request a retained session.
- App-server and exec turns share the same queue/backpressure limits.
- Power-user knobs moved under `advanced`; routine calls use `description`,
  `prompt`, `project_dir`, `reasoning`, `subagent_type`, and `full_access`.
- Diagnostics are resources by default: `codex://usage`, `codex://status`, and
  `codex://doctor`.
- Debug and legacy tools are hidden unless explicitly enabled by environment.

## v0.2.0

`v0.2.0` is the first public-ready release candidate for
`claude-code-codex-subagents`.

Highlights:

- Daemonless Claude Code MCP plugin for launching OpenAI Codex agents.
- Read-only Codex delegation by default.
- Codex desktop app binary preferred automatically when installed.
- Front-door tools for one agent, parallel agents, aggregation, persistent
  sessions, async sessions, live steering, recovery, and diagnostics.
- Codex Spark preset support.
- Nested Codex subagent definitions and task requests.
- App-server persistent sessions with recoverable metadata and live steering.
- Backpressure, progress notifications, response compaction, output artifacts,
  diagnostics bundles, and verbose logging.
- Local install/update script for development and user installs.
- GitHub-friendly README, docs, issue templates, PR template, and wiki source.

Recommended install/update:

```sh
git clone https://github.com/xuio/claude-code-codex-subagents.git
cd claude-code-codex-subagents
npm run install:local
```

Recommended verification:

```sh
npm run test:ci
npm run check:dist
npm run test:codex-runtime
npm run test:real-matrix
```

Live Claude/Codex validation remains opt-in because it spends tokens:

```sh
npm run test:claude-orchestration
npm run test:claude-real-codex
npm run test:claude-real-session
```
