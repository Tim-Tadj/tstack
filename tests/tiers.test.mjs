import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import { spawnSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { loadConfig, resolveTarget, newestInFamily } from "../skills/delegate/scripts/tiers.mjs";

const script = fileURLToPath(new URL("../skills/delegate/scripts/tiers.mjs", import.meta.url));
const emptyDir = () => mkdtempSync(join(tmpdir(), "tstack-"));

function project(models) {
  const dir = emptyDir();
  mkdirSync(join(dir, ".tstack"));
  writeFileSync(join(dir, ".tstack", "models.json"), JSON.stringify(models));
  return dir;
}

function run(args, env = {}) {
  const child = spawn(process.execPath, [script, ...args], { env: { ...process.env, ...env } });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (d) => (stdout += d));
  child.stderr.on("data", (d) => (stderr += d));
  return new Promise((r) => child.on("close", (code) => r({ code, stdout, stderr })));
}

async function mockProvider(ids) {
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c)).on("end", () => {
      res.setHeader("content-type", "application/json");
      if (req.url === "/v1/models") return res.end(JSON.stringify({ data: ids.map((id) => ({ id })) }));
      const { model, messages } = JSON.parse(body);
      res.end(JSON.stringify({ choices: [{ message: { content: `${model}|${req.headers.authorization}|${messages.at(-1).content}` } }] }));
    });
  });
  await new Promise((r) => server.listen(0, r));
  return { server, baseUrl: `http://127.0.0.1:${server.address().port}/v1` };
}

test("a bare tier resolves to its first option", () => {
  const { config } = loadConfig(emptyDir());
  const r = resolveTarget(config, "M");
  assert.equal(r.provider, "anthropic");
  assert.equal(r.family, "sonnet");
  assert.equal(r.agent, "tstack:worker-m");
});

test("provider:tier picks that provider's option; families and pinned IDs can be named directly", () => {
  const { config } = loadConfig(emptyDir());
  assert.equal(resolveTarget(config, "google:L").family, "neon");
  assert.equal(resolveTarget(config, "meta:spark").family, "spark");
  assert.equal(resolveTarget(config, "openai:gpt-9-luna").model, "gpt-9-luna");
  assert.throws(() => resolveTarget(loadConfig(project({ tiers: { M: ["openai:terra"] } })).config, "google:M"), /has no google option/);
});

test("a tier can mix providers in any order", () => {
  const { config } = loadConfig(project({ tiers: { M: ["google:flash", "anthropic:sonnet"], L: "openai:sol" } }));
  assert.equal(resolveTarget(config, "M").provider, "google");
  assert.equal(resolveTarget(config, "anthropic:M").agent, "tstack:worker-m");
  assert.equal(resolveTarget(config, "L").family, "sol");
});

test("newest model in a family wins, and look-alike variants are ignored", () => {
  const ids = ["gpt-5.6-sol", "gpt-6.1-sol", "gpt-6-sol", "gemini-3.8-flash-lite-tts", "gemini-3.5-flash-lite", "muse-spark-1.3-contributor", "muse-spark-1.2"];
  assert.equal(newestInFamily(ids, "^gpt-(\\d[\\d.]*)-{family}$", "sol"), "gpt-6.1-sol");
  assert.equal(newestInFamily(ids, "^gemini-(\\d[\\d.]*)-{family}$", "flash-lite"), "gemini-3.5-flash-lite");
  assert.equal(newestInFamily(ids, "^muse-{family}-(\\d[\\d.]*)$", "spark"), "muse-spark-1.2");
  assert.equal(newestInFamily(ids, "^gpt-(\\d[\\d.]*)-{family}$", "astra"), null);
});

test("project overrides merge over defaults without losing other values", () => {
  const { config } = loadConfig(project({ tiers: { S: ["meta:ember"] } }));
  assert.equal(resolveTarget(config, "S").provider, "meta");
  assert.equal(resolveTarget(config, "M").provider, "anthropic");
});

test("unknown tiers and providers fail with a useful message", () => {
  const { config } = loadConfig(emptyDir());
  assert.throws(() => resolveTarget(config, "XXL"), /not a tier/);
  assert.throws(() => resolveTarget(config, "nobody:M"), /unknown provider/);
});

test("cli route runs the configured command with the model and the brief on stdin", () => {
  const fake = join(emptyDir(), "fake.mjs");
  writeFileSync(
    fake,
    'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.stringify({args:process.argv.slice(2),stdin:s})));',
  );
  const dir = project({
    tiers: { M: ["openai:gpt-7-terra"] },
    providers: { openai: { cli: { command: process.execPath, args: [fake, "-m", "{model}"], stdin: true } } },
  });
  writeFileSync(join(dir, "brief.md"), "do it");
  const out = spawnSync(process.execPath, [script, "run", "M", "--brief", join(dir, "brief.md"), "--cwd", dir], {
    encoding: "utf8",
  });
  assert.equal(out.status, 0, out.stderr);
  const seen = JSON.parse(out.stdout.trim());
  assert.deepEqual(seen.args, ["-m", "gpt-7-terra"]);
  assert.equal(seen.stdin, "do it");
});

test("api route resolves the family from the provider's catalogue, then posts the brief", async () => {
  const { server, baseUrl } = await mockProvider(["muse-ember-1.0", "muse-ember-2.1", "muse-spark-1.3"]);
  const dir = project({ tiers: { S: ["meta:ember"] }, providers: { meta: { api: { baseUrl } } } });
  writeFileSync(join(dir, "brief.md"), "review this");
  const out = await run(["run", "S", "--brief", join(dir, "brief.md"), "--cwd", dir], { MODEL_API_KEY: "k" });
  server.close();
  assert.equal(out.code, 0, out.stderr);
  assert.equal(out.stdout.trim(), "muse-ember-2.1|Bearer k|review this");
});

test("without a key, a family cannot be resolved and the error says what to do", async () => {
  const dir = project({ tiers: { S: ["meta:ember"] } });
  writeFileSync(join(dir, "brief.md"), "x");
  const out = await run(["run", "S", "--brief", join(dir, "brief.md"), "--cwd", dir], { MODEL_API_KEY: "" });
  assert.equal(out.code, 1);
  assert.match(out.stderr, /cannot list meta models: set MODEL_API_KEY, or pin a full model ID/);
});

test("without a key, the catalogue can come from a CLI command's output", async () => {
  const lister = join(emptyDir(), "list.mjs");
  writeFileSync(lister, 'console.log("Models:\\n  gpt-5.6-terra  (old)\\n  gpt-6.1-terra  default\\n  gpt-6.1-terra-mini")');
  const dir = project({ providers: { openai: { catalog: { command: [process.execPath, lister] } } } });
  const out = await run(["resolve", "openai:M", "--cwd", dir], { OPENAI_API_KEY: "" });
  assert.equal(out.code, 0, out.stderr);
  assert.equal(JSON.parse(out.stdout).model, "gpt-6.1-terra");
});
