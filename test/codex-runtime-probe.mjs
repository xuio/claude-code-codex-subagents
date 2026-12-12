import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const desktopCodex = "/Applications/Codex.app/Contents/Resources/codex";
const codex = process.env.CLAUDE_REAL_CODEX_BIN ?? process.env.CODEX_SUBAGENTS_CODEX_BIN ??
  (existsSync(desktopCodex) ? desktopCodex : "codex");

function assert(condition, message, details) {
  if (!condition) {
    throw new Error(`${message}${details ? `\n${details}` : ""}`);
  }
}

function run(args, options = {}) {
  return execFileSync(codex, args, {
    encoding: "utf8",
    env: options.env,
    cwd: options.cwd,
    maxBuffer: options.maxBuffer ?? 16 * 1024 * 1024,
  });
}

const version = run(["--version"]).trim();
assert(version.includes("codex-cli"), "Codex binary should report a CLI version", version);

const execHelp = run(["exec", "--help"]);
for (const expected of [
  "--json",
  "--sandbox",
  "read-only",
  "--cd <DIR>",
  "--output-last-message",
  "--ephemeral",
]) {
  assert(execHelp.includes(expected), `codex exec --help should include ${expected}`, execHelp);
}

const features = run(["features", "list"]);
assert(features.includes("multi_agent"), "Codex runtime should expose multi_agent feature", features);

const models = JSON.parse(run(["debug", "models", "--bundled"], { maxBuffer: 64 * 1024 * 1024 }));
const defaultModel = "gpt-6.3-astra";
const solModel = "gpt-6.2-sol";
for (const slug of [defaultModel, solModel]) {
  const model = models.models?.find((entry) => entry.slug === slug);
  assert(model, `Codex catalog should offer ${slug}`);
  assert(model.supported_reasoning_levels?.some((level) => level.effort === "max"),
    `${slug} should support max reasoning`, model);
}

const home = mkdtempSync(path.join(os.tmpdir(), "codex-runtime-probe-"));
try {
  mkdirSync(path.join(home, "agents"));
  writeFileSync(path.join(home, "agents", "01-ui_sol.toml"), [
    'name = "ui_sol"',
    'description = "Fast focused UI iteration."',
    'developer_instructions = "Stay scoped and concise."',
    `model = "${solModel}"`,
  ].join("\n"));
  const prompt = run([
    "debug", "prompt-input",
    "-c", 'approval_policy="never"',
    "-c", 'sandbox_mode="read-only"',
    "-c", `model="${defaultModel}"`,
    "-c", "agents.max_threads=4",
    "probe",
  ], { cwd: home, env: { ...process.env, CODEX_HOME: home } });
  assert(prompt.includes("ui_sol") && prompt.includes(solModel),
    "Codex should discover the custom Sol agent in the temporary home");
} finally {
  rmSync(home, { recursive: true, force: true });
}

console.log(`Codex runtime probe passed (${version})`);
