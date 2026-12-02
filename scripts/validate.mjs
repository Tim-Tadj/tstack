#!/usr/bin/env node
// Checks the plugin is loadable and consistent. No dependencies.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

function readJson(path) {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (err) {
    fail(path, `not valid JSON (${err.message})`);
    return null;
  }
}

function frontmatter(path) {
  const text = readFileSync(path, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2].trim();
  }
  return fields;
}

const plugin = readJson(".claude-plugin/plugin.json");
const market = readJson(".claude-plugin/marketplace.json");
if (plugin && market) {
  const entry = market.plugins?.find((p) => p.name === plugin.name);
  if (!entry) fail("marketplace.json", `no entry for plugin "${plugin.name}"`);
  else if (entry.version !== plugin.version)
    fail("marketplace.json", `version ${entry.version} does not match plugin.json ${plugin.version}`);
}

for (const dir of readdirSync(join(root, "skills"))) {
  const file = join(root, "skills", dir, "SKILL.md");
  if (!existsSync(file)) {
    fail(`skills/${dir}`, "missing SKILL.md");
    continue;
  }
  const fm = frontmatter(file);
  if (!fm) fail(`skills/${dir}/SKILL.md`, "missing frontmatter");
  else {
    if (fm.name !== dir) fail(`skills/${dir}/SKILL.md`, `name "${fm.name}" should match folder "${dir}"`);
    if (!fm.description) fail(`skills/${dir}/SKILL.md`, "missing description");
  }
}

const aliases = new Set(["haiku", "sonnet", "opus", "fable", "inherit"]);
for (const name of readdirSync(join(root, "agents"))) {
  if (!name.endsWith(".md")) continue;
  const where = `agents/${name}`;
  const fm = frontmatter(join(root, "agents", name));
  if (!fm) {
    fail(where, "missing frontmatter");
    continue;
  }
  if (fm.name !== name.replace(/\.md$/, "")) fail(where, `name "${fm.name}" should match file name`);
  if (!fm.description) fail(where, "missing description");
  if (fm.model && !aliases.has(fm.model) && !fm.model.startsWith("claude-"))
    fail(where, `model "${fm.model}" is not an alias or a claude- model ID`);
}

const modelsPath = "skills/delegate/models.default.json";
const models = readJson(modelsPath);
if (models) {
  const routes = new Set(["native", "cli", "api"]);
  for (const [name, provider] of Object.entries(models.providers ?? {})) {
    if (!routes.has(provider.route)) fail(modelsPath, `provider ${name}: route must be native, cli or api`);
    if (provider.route === "cli" && (!provider.cli?.command || !Array.isArray(provider.cli?.args)))
      fail(modelsPath, `provider ${name}: cli route needs cli.command and cli.args`);
    if (provider.route === "api" && (!provider.api?.baseUrl || !provider.api?.keyEnv))
      fail(modelsPath, `provider ${name}: api route needs api.baseUrl and api.keyEnv`);
  }
  for (const [tier, value] of Object.entries(models.tiers ?? {})) {
    for (const ref of Array.isArray(value) ? value : [value]) {
      const [provider, name] = String(ref).split(/:(.*)/s);
      if (!name) fail(modelsPath, `tier ${tier}: "${ref}" should be provider:family or provider:model-id`);
      else if (!models.providers?.[provider]) fail(modelsPath, `tier ${tier}: unknown provider "${provider}"`);
    }
  }
}

// House style: no long dashes in shipped text.
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(md|json|mjs)$/.test(name)) {
      readFileSync(path, "utf8")
        .split(/\r?\n/)
        .forEach((line, i) => {
          if (/[\u2013\u2014]/.test(line)) fail(`${relative(root, path)}:${i + 1}`, "long dash; use a short dash (-)");
        });
    }
  }
}
walk(root);

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log("tstack: all checks passed.");
