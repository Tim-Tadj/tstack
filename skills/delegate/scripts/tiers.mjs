#!/usr/bin/env node
// Resolve tstack tiers to a provider and model, and run a piece of work on a
// non-Anthropic model through its coding-agent CLI or an OpenAI-compatible API.
//
//   tiers.mjs show                         each tier and its options
//   tiers.mjs resolve <target> [--refresh] JSON: provider, model, route, and how to run it
//   tiers.mjs run <target> --brief <file> [--cwd <dir>] [--route cli|api] [--system <file>] [--refresh]
//   tiers.mjs check [--refresh]            CLIs installed, keys set, and what each family resolves to
//   tiers.mjs litellm [--refresh]          LiteLLM gateway config + env vars that point Claude Code's aliases at each tier
//
// <target> is a tier ("M", its first option), provider:tier ("openai:M"), or provider:family-or-ID
// ("google:flash", "openai:gpt-6.1-sol"). Each tier lists options from any providers.
// A family resolves to the newest model in it from the provider's catalogue, cached for a day in
// .tstack/models.cache.json. A value containing a digit is a pinned ID.
// Defaults live beside this script in ../models.default.json; .tstack/models.json in the project overrides them.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve as resolvePath } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, spawnSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const DEFAULTS = join(here, "..", "models.default.json");
const NATIVE_AGENT = { S: "tstack:worker-s", M: "tstack:worker-m", L: "tstack:lead", XL: "tstack:consult" };
const GATEWAY_ALIAS = { S: "HAIKU", M: "SONNET", L: "OPUS", XL: "FABLE" };

function findProjectConfig(start) {
  let dir = resolvePath(start);
  for (;;) {
    const candidate = join(dir, ".tstack", "models.json");
    if (existsSync(candidate)) return candidate;
    const up = dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}

function merge(base, over) {
  if (over === undefined) return base;
  if (!isObject(base) || !isObject(over)) return over;
  const out = { ...base };
  for (const [key, value] of Object.entries(over)) out[key] = merge(base[key], value);
  return out;
}
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);

export function loadConfig(cwd = process.cwd()) {
  const base = JSON.parse(readFileSync(DEFAULTS, "utf8"));
  const project = findProjectConfig(cwd);
  if (!project) return { config: base, sources: [DEFAULTS], cacheFile: join(tmpdir(), "tstack-models.cache.json") };
  return {
    config: merge(base, JSON.parse(readFileSync(project, "utf8"))),
    sources: [DEFAULTS, project],
    cacheFile: join(dirname(project), "models.cache.json"),
  };
}

const isPinned = (value) => /\d/.test(value);

function catalogSettings(config, provider) {
  const p = config.providers[provider];
  const c = p.catalog ?? {};
  return {
    url: c.url ?? (p.api ? `${p.api.baseUrl.replace(/\/$/, "")}/models` : null),
    keyEnv: c.keyEnv ?? p.api?.keyEnv,
    auth: c.auth ?? "bearer",
    match: c.match,
    command: c.command,
  };
}

function catalogFromCommand(command) {
  const out = spawnSync(command[0], command.slice(1), { shell: process.platform === "win32", encoding: "utf8" });
  if (out.status !== 0) return null;
  return [...new Set((out.stdout ?? "").match(/[A-Za-z0-9][\w.:\/-]*/g) ?? [])];
}

async function fetchCatalog(config, provider) {
  const c = catalogSettings(config, provider);
  const key = c.keyEnv ? process.env[c.keyEnv] : undefined;
  if (!key || !c.url) {
    const ids = c.command ? catalogFromCommand(c.command) : null;
    if (ids?.length) return ids;
    const ways = [c.url && c.keyEnv ? `set ${c.keyEnv}` : null, c.command ? `make \`${c.command.join(" ")}\` work` : null]
      .filter(Boolean)
      .join(" or ");
    throw new Error(`cannot list ${provider} models: ${ways || "no catalogue configured"}, or pin a full model ID`);
  }
  const headers =
    c.auth === "x-api-key" ? { "x-api-key": key, "anthropic-version": "2023-06-01" } : { authorization: `Bearer ${key}` };
  const res = await fetch(c.url, { headers });
  if (!res.ok) throw new Error(`${provider} model list: ${res.status} ${res.statusText}`);
  return ((await res.json()).data ?? []).map((m) => String(m.id).replace(/^models\//, ""));
}

function compareVersions(a, b) {
  const pa = a.split(/[.-]/).map(Number);
  const pb = b.split(/[.-]/).map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

export function newestInFamily(ids, match, family) {
  const re = new RegExp(match.replace("{family}", family.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  const found = ids.map((id) => ({ id, m: id.match(re) })).filter((x) => x.m);
  found.sort((x, y) => compareVersions(y.m[1], x.m[1]));
  return found[0]?.id ?? null;
}

async function catalogFor(config, provider, cacheFile, refresh) {
  let cache = {};
  try {
    cache = JSON.parse(readFileSync(cacheFile, "utf8"));
  } catch {}
  const hit = cache[provider];
  if (!refresh && hit && Date.now() - hit.fetched < 24 * 3600 * 1000) return hit.ids;
  const ids = await fetchCatalog(config, provider);
  cache[provider] = { fetched: Date.now(), ids };
  try {
    writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
  } catch {}
  return ids;
}

// Fill in resolved.model for a family by asking the provider. Pinned IDs and native aliases pass through.
export async function resolveModel(config, resolved, { cacheFile, refresh = false, forGateway = false } = {}) {
  if (resolved.model) return resolved;
  const value = resolved.family;
  if (resolved.route === "native" && !forGateway) return { ...resolved, model: value };
  const { match } = catalogSettings(config, resolved.provider);
  if (!match) throw new Error(`${resolved.provider} has no catalog.match pattern; pin a full model ID`);
  const ids = await catalogFor(config, resolved.provider, cacheFile, refresh);
  const model = newestInFamily(ids, match, value);
  if (!model) throw new Error(`no ${resolved.provider} model found for family "${value}"; check the name or pin a full ID`);
  return { ...resolved, model };
}

export function tierOptions(config, tier) {
  const value = config.tiers[tier];
  return (Array.isArray(value) ? value : [value]).filter(Boolean);
}

function splitRef(ref) {
  const i = ref.indexOf(":");
  return i === -1 ? [null, ref] : [ref.slice(0, i), ref.slice(i + 1)];
}

// "M" -> the tier's first option. "openai:M" -> the tier's first OpenAI option.
// "openai:terra" or "openai:gpt-6.1-sol" -> that family or model directly.
export function resolveTarget(config, target) {
  const [left, right] = splitRef(target);
  const tier = config.tiers[right] ? right : null;
  if (left && !config.providers[left]) {
    throw new Error(`unknown provider "${left}". Providers: ${Object.keys(config.providers).join(", ")}`);
  }
  let ref = target;
  if (tier) {
    const options = tierOptions(config, tier);
    ref = left ? options.find((o) => splitRef(o)[0] === left) : options[0];
    if (!ref) {
      throw new Error(
        left ? `tier ${tier} has no ${left} option; name one directly, e.g. ${left}:<family>` : `tier ${tier} has no options`,
      );
    }
  } else if (!left) {
    throw new Error(`"${target}" is not a tier. Tiers: ${Object.keys(config.tiers).join(", ")}`);
  }

  const [provider, value] = splitRef(ref);
  const providerConfig = config.providers[provider];
  if (!providerConfig) throw new Error(`unknown provider "${provider}". Providers: ${Object.keys(config.providers).join(", ")}`);

  const route = providerConfig.route;
  const resolved = { target, tier, provider, route };
  if (isPinned(value)) resolved.model = value;
  else resolved.family = value;
  if (route === "native") {
    resolved.agent = NATIVE_AGENT[tier] ?? "tstack:worker-m";
    resolved.how = `Spawn ${resolved.agent} with model "${value}".`;
  } else {
    resolved.agent = "tstack:external";
    resolved.how = `Spawn tstack:external, or run: node tiers.mjs run ${tier ? target : ref} --brief <file>`;
  }
  return resolved;
}

function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (key in values ? values[key] : `{${key}}`));
}

function quoteForCmd(arg) {
  return /[\s"&|<>^]/.test(arg) ? `"${arg.replace(/"/g, '""')}"` : arg;
}

function runCli(providerConfig, model, brief, cwd) {
  const cli = providerConfig.cli;
  if (!cli) throw new Error("this provider has no CLI configured; use --route api or add one in .tstack/models.json");
  const args = cli.args.map((a) => fill(a, { model, cwd }));
  const viaCmd = process.platform === "win32";
  const child = viaCmd
    ? spawn("cmd.exe", ["/d", "/s", "/c", [cli.command, ...args].map(quoteForCmd).join(" ")], {
        cwd,
        windowsVerbatimArguments: true,
        stdio: ["pipe", "inherit", "inherit"],
      })
    : spawn(cli.command, args, { cwd, stdio: ["pipe", "inherit", "inherit"] });
  if (cli.stdin) child.stdin.write(brief);
  child.stdin.end();
  return new Promise((done) => {
    child.on("error", (err) => {
      console.error(`could not start ${cli.command}: ${err.message}`);
      done(127);
    });
    child.on("close", (code) => done(code ?? 1));
  });
}

async function runApi(providerConfig, model, brief, system) {
  const api = providerConfig.api;
  if (!api) throw new Error("this provider has no API configured; use --route cli or add one in .tstack/models.json");
  const key = process.env[api.keyEnv];
  if (!key) throw new Error(`set ${api.keyEnv} to use the ${model} API`);
  const messages = system ? [{ role: "system", content: system }] : [];
  messages.push({ role: "user", content: brief });
  const response = await fetch(`${api.baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, messages }),
  });
  const body = await response.text();
  if (!response.ok) {
    console.error(`${response.status} ${response.statusText}\n${body}`);
    return 1;
  }
  const content = JSON.parse(body).choices?.[0]?.message?.content;
  console.log(typeof content === "string" ? content : JSON.stringify(content ?? body));
  return 0;
}

function show(config) {
  for (const tier of Object.keys(config.tiers)) {
    const [first, ...rest] = tierOptions(config, tier);
    console.log(`${tier.padEnd(3)} ${first ?? "-"}${rest.length ? "   also: " + rest.join(", ") : ""}`);
  }
  console.log("\nThe first option is used when only a tier is named. Any provider:family can be named directly.");
}

async function check(config, cacheFile, refresh) {
  let problems = 0;
  const refs = [...new Set(Object.keys(config.tiers).flatMap((t) => tierOptions(config, t)))];
  const providers = [...new Set(refs.map((r) => splitRef(r)[0]))];
  for (const name of providers) {
    const provider = config.providers[name];
    if (!provider) {
      console.log(`${name}: not configured under providers`);
      problems++;
      continue;
    }
    if (provider.route === "native") {
      console.log(`${name}: native (Claude Code subagents resolve the aliases)`);
      continue;
    }
    if (provider.cli) {
      const probe = spawnSync(provider.cli.command, ["--version"], { shell: process.platform === "win32", encoding: "utf8" });
      const ok = probe.status === 0;
      console.log(`${name}: CLI ${provider.cli.command} ${ok ? "found" : "not found"}`);
      if (!ok && provider.route === "cli") problems++;
    }
    for (const ref of refs.filter((r) => splitRef(r)[0] === name)) {
      try {
        const r = await resolveModel(config, resolveTarget(config, ref), { cacheFile, refresh });
        console.log(`${name}: ${r.family ?? "(pinned)"} -> ${r.model}`);
      } catch (err) {
        console.log(`${name}: ${err.message}`);
        problems++;
      }
    }
  }
  console.log(problems ? `\n${problems} thing(s) to look at.` : "\nNo problems found.");
  return problems ? 1 : 0;
}

async function litellm(config, cacheFile, refresh) {
  const lines = [
    "# LiteLLM proxy config generated by tstack from models.json.",
    "# Anthropic does not support routing Claude Code to non-Claude models; tool use quality varies by model.",
    "model_list:",
  ];
  const env = [];
  for (const tier of Object.keys(config.tiers)) {
    const target = resolveTarget(config, tier);
    const settings = config.providers[target.provider]?.litellm;
    if (!settings) {
      lines.push(`  # ${tier}: provider "${target.provider}" has no litellm settings; skipped`);
      continue;
    }
    const name = `tstack-${tier.toLowerCase()}`;
    const { model } = await resolveModel(config, target, {
      cacheFile,
      refresh,
      forGateway: true,
    });
    lines.push(`  - model_name: ${name}`);
    lines.push("    litellm_params:");
    lines.push(`      model: ${settings.prefix}/${model}`);
    lines.push(`      api_key: os.environ/${settings.keyEnv}`);
    if (settings.apiBase) lines.push(`      api_base: ${settings.apiBase}`);
    if (GATEWAY_ALIAS[tier]) env.push(`ANTHROPIC_DEFAULT_${GATEWAY_ALIAS[tier]}_MODEL=${name}`);
  }
  lines.push(
    "",
    "# Then launch Claude Code against the proxy with each alias pointed at its tier:",
    "#   ANTHROPIC_BASE_URL=<proxy url>",
    "#   ANTHROPIC_AUTH_TOKEN=<proxy key>",
    ...env.map((e) => `#   ${e}`),
  );
  console.log(lines.join("\n"));
}

function option(args, name) {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
}

async function main(argv) {
  const [command, target, ...rest] = argv;
  const cwd = resolvePath(option(rest, "--cwd") ?? process.cwd());
  const { config, sources, cacheFile } = loadConfig(cwd);
  const refresh = rest.includes("--refresh");

  switch (command) {
    case "show":
      show(config);
      console.log("Config: " + sources.join(" + "));
      return 0;
    case "resolve":
      console.log(JSON.stringify(await resolveModel(config, resolveTarget(config, need(target, "target")), { cacheFile, refresh }), null, 2));
      return 0;
    case "run": {
      const target0 = resolveTarget(config, need(target, "target"));
      const route = option(rest, "--route") ?? target0.route;
      if (route === "native") throw new Error(`${target0.provider} runs natively. ${target0.how}`);
      const resolved = await resolveModel(config, target0, { cacheFile, refresh });
      const brief = readFileSync(need(option(rest, "--brief"), "--brief <file>"), "utf8");
      const providerConfig = config.providers[resolved.provider];
      console.error(`tstack: running ${resolved.provider}/${resolved.model} via ${route}`);
      if (route === "cli") return runCli(providerConfig, resolved.model, brief, cwd);
      if (route === "api") {
        const systemFile = option(rest, "--system");
        return runApi(providerConfig, resolved.model, brief, systemFile ? readFileSync(systemFile, "utf8") : undefined);
      }
      throw new Error(`unknown route "${route}"`);
    }
    case "check":
      return check(config, cacheFile, refresh);
    case "litellm":
      await litellm(config, cacheFile, refresh);
      return 0;
    default:
      const lines = readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1);
      console.log(lines.slice(0, lines.findIndex((l) => !l.startsWith("//"))).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
      return command ? 1 : 0;
  }
}

function need(value, what) {
  if (!value) throw new Error(`missing ${what}`);
  return value;
}

if (process.argv[1] && resolvePath(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(`tiers: ${err.message}`);
      process.exit(1);
    });
}
