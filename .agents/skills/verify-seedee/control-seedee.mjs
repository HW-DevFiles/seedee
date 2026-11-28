#!/usr/bin/env node
// Playwright owns Chromium; chrome-devtools-axi drives the real UI over CDP.
import { chromium } from "@playwright/test";
import { spawn, execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
  openSync,
  closeSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:net";
import https from "node:https";
const script = fileURLToPath(import.meta.url);
const root = realpathSync(resolve(dirname(script), "../../.."));
const hash = (data) => createHash("sha256").update(data).digest("hex");
const id = hash(root).slice(0, 12);
const directory = join(tmpdir(), `seedee-verify-${id}`);
const stateFile = join(directory, "state.json");
const inputs = [
  "src",
  "public",
  "prisma",
  "scripts",
  "package.json",
  "package-lock.json",
  "next.config.ts",
  "next-env.d.ts",
  "tsconfig.json",
  "postcss.config.mjs",
  "prisma.config.ts",
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function fingerprint(base) {
  const digest = createHash("sha256");
  function visit(relative) {
    if (
      relative === "src/generated" ||
      /\.(db|db-journal|db-shm|db-wal)$/.test(relative)
    )
      return;
    const path = join(base, relative);
    if (!existsSync(path)) return;
    let names;
    try {
      names = readdirSync(path);
    } catch (e) {
      if (e.code !== "ENOTDIR") throw e;
    }
    if (names) for (const name of names.sort()) visit(`${relative}/${name}`);
    else digest.update(relative).update("\0").update(readFileSync(path));
  }
  inputs.forEach(visit);
  return digest.digest("hex");
}
function state() {
  if (!existsSync(stateFile))
    throw new Error("No managed instance. Run launch.");
  const s = JSON.parse(readFileSync(stateFile));
  if (s.root !== root || s.directory !== directory)
    throw new Error("WRONG INSTANCE: checkout mismatch");
  return s;
}
function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
function identity(pid, needle) {
  return (
    alive(pid) &&
    execFileSync("ps", ["-p", String(pid), "-o", "command="], {
      encoding: "utf8",
    }).includes(needle)
  );
}
function get(url) {
  return new Promise((accept, reject) => {
    const req = https.get(url, { rejectUnauthorized: false }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () =>
        accept({ status: res.statusCode, body: Buffer.concat(chunks) }),
      );
    });
    req.setTimeout(3000, () => req.destroy(new Error("HTTP timeout")));
    req.on("error", reject);
  });
}
async function doctor(s = state()) {
  if (
    !identity(s.pid, script) ||
    !identity(s.serverPid, join(s.stage, "scripts/serve-browser-production.ts"))
  )
    throw new Error("WRONG INSTANCE: owned driver/harness missing");
  const owners = execFileSync(
    "lsof",
    ["-t", "-nP", `-iTCP:${s.port}`, "-sTCP:LISTEN"],
    { encoding: "utf8" },
  )
    .trim()
    .split(/\s+/);
  if (!owners.includes(String(s.serverPid)))
    throw new Error("WRONG INSTANCE: TLS port owner differs");
  if (fingerprint(root) !== s.source || fingerprint(s.stage) !== s.source)
    throw new Error("STALE BUILD: app inputs changed; restart to rebuild");
  if (
    readFileSync(join(s.stage, ".next/BUILD_ID"), "utf8").trim() !== s.buildId
  )
    throw new Error("STALE BUILD: BUILD_ID changed");
  const response = await get(s.url + "/sign-in");
  if (response.status !== 200)
    throw new Error(`App health failed: ${response.status}`);
  const asset = response.body.toString().match(/\/_next\/static\/[^"\s]+\.js/);
  if (!asset) throw new Error("No production JS in response");
  const served = await get(s.url + asset[0]);
  if (
    served.status !== 200 ||
    hash(served.body) !==
      hash(
        readFileSync(join(s.stage, ".next", asset[0].slice("/_next/".length))),
      )
  )
    throw new Error("WRONG INSTANCE: served JS differs from build");
  const browserOwners = execFileSync(
    "lsof",
    ["-t", "-nP", `-iTCP:${s.cdp}`, "-sTCP:LISTEN"],
    { encoding: "utf8" },
  )
    .trim()
    .split(/\s+/);
  const ownedBrowser = browserOwners.some((owner) => {
    let pid = Number(owner);
    for (let i = 0; i < 16 && pid > 1; i++) {
      if (pid === s.pid) return true;
      pid = Number(
        execFileSync("ps", ["-p", String(pid), "-o", "ppid="], {
          encoding: "utf8",
        }).trim(),
      );
    }
    return false;
  });
  if (!ownedBrowser)
    throw new Error(
      "WRONG INSTANCE: CDP listener is not an owned Chromium descendant",
    );
  const version = await fetch(`http://127.0.0.1:${s.cdp}/json/version`).then(
    (r) => r.json(),
  );
  if (version.webSocketDebuggerUrl !== s.browserEndpoint)
    throw new Error("WRONG INSTANCE: Chromium endpoint changed");
  return {
    health: "fresh production build",
    root,
    source: s.source,
    buildId: s.buildId,
    url: s.url,
    pid: s.pid,
    serverPid: s.serverPid,
    cdp: s.cdp,
    evidence: directory,
    builtAt: s.builtAt,
    builtCommit: s.commit,
  };
}
async function freePortPair() {
  for (let attempt = 0; attempt < 20; attempt++) {
    const first = createServer();
    await new Promise((r, j) =>
      first.once("error", j).listen(0, "127.0.0.1", r),
    );
    const port = first.address().port,
      second = createServer();
    const ok =
      port < 65535 &&
      (await new Promise((r) =>
        second
          .once("error", () => r(false))
          .listen(port + 1, "127.0.0.1", () => r(true)),
      ));
    await new Promise((r) => first.close(r));
    if (ok) {
      await new Promise((r) => second.close(r));
      return port;
    }
  }
  throw new Error("Cannot allocate loopback ports");
}
const axiEnv = (s) => ({
  ...process.env,
  CHROME_DEVTOOLS_AXI_SESSION: `seedee-${id}`,
  CHROME_DEVTOOLS_AXI_BROWSER_URL: `http://127.0.0.1:${s.cdp}`,
});
async function stop(s) {
  if (!identity(s.pid, script))
    throw new Error("Refusing cleanup: driver identity cannot be verified");
  execFileSync("chrome-devtools-axi", ["stop"], {
    env: axiEnv(s),
    stdio: "inherit",
  });
  process.kill(s.pid, "SIGTERM");
  for (let i = 0; i < 100 && alive(s.pid); i++) await sleep(100);
  if (alive(s.pid))
    throw new Error("Driver has not stopped; inspect driver.log");
  rmSync(stateFile, { force: true });
}
async function daemon() {
  let browser,
    server,
    stopping = false;
  async function shutdown(code = 0) {
    if (stopping) return;
    stopping = true;
    await browser?.close().catch(() => {});
    if (server && alive(server.pid)) {
      server.kill("SIGTERM");
      for (let i = 0; i < 50 && alive(server.pid); i++) await sleep(100);
    }
    rmSync(join(directory, "launching"), { force: true, recursive: true });
    rmSync(stateFile, { force: true });
    process.exit(code);
  }
  process.on("SIGTERM", () => void shutdown());
  process.on("SIGINT", () => void shutdown());
  try {
    const stage = join(directory, "app");
    rmSync(stage, { recursive: true, force: true });
    mkdirSync(stage);
    for (const entry of inputs)
      if (existsSync(join(root, entry)))
        cpSync(join(root, entry), join(stage, entry), {
          recursive: true,
          filter: (p) => !/\.(db|db-journal|db-shm|db-wal)$/.test(p),
        });
    symlinkSync(join(root, "node_modules"), join(stage, "node_modules"), "dir");
    const source = fingerprint(root),
      port = await freePortPair();
    const env = {
      ...process.env,
      NODE_ENV: "production",
      DATABASE_URL: `file:${join(directory, "fixture.db")}`,
      E2E_DATABASE_URL: `file:${join(directory, "fixture.db")}`,
      E2E_PORT: String(port),
      E2E_SAMPLE_PASSWORD: randomUUID(),
      AI_PROVIDER: "demo",
      DEMO_ACCOUNT_ENABLED: "false",
      NEXT_TELEMETRY_DISABLED: "1",
      TRUST_PROXY_HOPS: "0",
    };
    const run = (bin, args, overrides = {}) =>
      execFileSync(bin, args, {
        cwd: stage,
        env: { ...env, ...overrides },
        stdio: "inherit",
        timeout: 240000,
      });
    run("npm", ["run", "build", "--", "--webpack"]);
    run("npm", ["run", "db:deploy"]);
    run(
      process.execPath,
      ["--import", "tsx", "scripts/prepare-browser-fixture.ts"],
      { NODE_ENV: "development" },
    );
    writeFileSync(
      join(directory, "sample-password.txt"),
      env.E2E_SAMPLE_PASSWORD,
      { mode: 0o600 },
    );
    server = spawn(
      process.execPath,
      ["--import", "tsx", join(stage, "scripts/serve-browser-production.ts")],
      { cwd: stage, env, stdio: "inherit" },
    );
    server.on("exit", () => {
      if (!stopping) void shutdown(1);
    });
    const url = `https://127.0.0.1:${port}`;
    let ready = false;
    for (let i = 0; i < 120; i++) {
      if (
        await get(url + "/sign-in")
          .then((r) => r.status === 200)
          .catch(() => false)
      ) {
        ready = true;
        break;
      }
      await sleep(500);
    }
    if (!ready) throw new Error("Production server did not become ready");
    const cdp = await freePortPair();
    browser = await chromium.launchPersistentContext(
      join(directory, "browser"),
      {
        headless: true,
        ignoreHTTPSErrors: true,
        viewport: { width: 1440, height: 1000 },
        args: [
          `--remote-debugging-port=${cdp}`,
          "--remote-debugging-address=127.0.0.1",
        ],
      },
    );
    const version = await fetch(`http://127.0.0.1:${cdp}/json/version`).then(
      (r) => r.json(),
    );
    const observe = (page) => {
      const log = (file, record) => {
        const fd = openSync(join(directory, file), "a", 0o600);
        writeFileSync(
          fd,
          JSON.stringify({ at: new Date().toISOString(), ...record }) + "\n",
        );
        closeSync(fd);
      };
      page.on("console", (msg) =>
        log("console.jsonl", { type: msg.type(), text: msg.text() }),
      );
      page.on("pageerror", (error) =>
        log("console.jsonl", { type: "pageerror", text: error.message }),
      );
      page.on("response", (r) =>
        log("network.jsonl", {
          method: r.request().method(),
          url: r.url(),
          status: r.status(),
        }),
      );
      page.on("requestfailed", (r) =>
        log("network.jsonl", { url: r.url(), failure: r.failure() }),
      );
      page.on("download", async (d) => {
        await d.saveAs(
          join(
            directory,
            `${randomUUID()}-${d.suggestedFilename().replace(/[^a-zA-Z0-9._-]/g, "_")}`,
          ),
        );
      });
    };
    browser.on("page", observe);
    browser.pages().forEach(observe);
    const s = {
      root,
      directory,
      stage,
      source,
      pid: process.pid,
      serverPid: server.pid,
      port,
      cdp,
      url,
      browserEndpoint: version.webSocketDebuggerUrl,
      buildId: readFileSync(join(stage, ".next/BUILD_ID"), "utf8").trim(),
      builtAt: new Date().toISOString(),
      commit: execFileSync("git", ["rev-parse", "HEAD"], {
        cwd: root,
        encoding: "utf8",
      }).trim(),
    };
    writeFileSync(stateFile, JSON.stringify(s, null, 2), { mode: 0o600 });
    rmSync(join(directory, "launching"), { recursive: true, force: true });
    browser.on("close", () => {
      if (!stopping) void shutdown();
    });
  } catch (error) {
    console.error(error);
    await shutdown(1);
  }
}
const [command = "--help", ...args] = process.argv.slice(2);
try {
  if (command === "_serve") await daemon();
  else if (command === "--help")
    console.log(`control-seedee commands:
  launch                 Build temp copy, migrate/seed fixture, start HTTPS + Playwright Chromium
  restart                Stop owned instance, rebuild; retain fixture DB and browser session
  doctor | info          Check source hash, build ID, owned process/port/browser and served JS
  open /path             Navigate only within this instance
  snapshot               Accessibility/DOM snapshot via chrome-devtools-axi
  screenshot /tmp/x.png  Capture viewport outside repository
  click <@uid|CSS>       Click fresh snapshot ref or CSS
  type <@uid|CSS> <text> Fill field
  press <key>            Keyboard input (including native select controls)
  resize <width> <height> Set viewport size
  scroll <direction>     Scroll the page
  reload                 Normal browser reload
  eval <JS>              Inspect observable DOM state, never bypass actions
  run                    Read chrome-devtools-axi page script from stdin
  console | network      Persistent Playwright event logs (no bodies/cookies)
  cleanup                Stop owned app/browser; retain proof, DB and logs
State/evidence: ${directory}
Requires npm ci, npx playwright install chromium, openssl, lsof, chrome-devtools-axi.
Delete the printed temp directory only AFTER cleanup succeeds.`);
  else if (command === "launch" || command === "restart") {
    if (existsSync(stateFile)) {
      if (command === "launch") {
        console.log(JSON.stringify(await doctor(), null, 2));
        process.exit(0);
      }
      await stop(state());
    }
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    mkdirSync(join(directory, "launching"));
    const fd = openSync(join(directory, "driver.log"), "a", 0o600);
    const child = spawn(process.execPath, [script, "_serve"], {
      cwd: root,
      detached: true,
      stdio: ["ignore", fd, fd],
    });
    child.unref();
    closeSync(fd);
    let ready = false;
    for (let i = 0; i < 600; i++) {
      if (existsSync(stateFile)) {
        ready = true;
        break;
      }
      if (!alive(child.pid))
        throw new Error(`Launch failed; read ${directory}/driver.log`);
      await sleep(500);
    }
    if (!ready) {
      process.kill(child.pid, "SIGTERM");
      throw new Error(`Launch timed out; read ${directory}/driver.log`);
    }
    console.log(JSON.stringify(await doctor(), null, 2));
  } else if (command === "cleanup") {
    await stop(state());
    console.log(`Stopped owned processes; proof retained at ${directory}`);
  } else {
    const s = state(),
      health = await doctor(s);
    if (command === "doctor" || command === "info")
      console.log(JSON.stringify(health, null, 2));
    else if (command === "console" || command === "network")
      console.log(
        existsSync(join(directory, `${command}.jsonl`))
          ? readFileSync(join(directory, `${command}.jsonl`), "utf8")
          : "(no events)",
      );
    else {
      let axiArgs, input;
      if (command === "open") {
        const url = new URL(args[0], s.url);
        if (url.origin !== s.url)
          throw new Error("Only this isolated origin is allowed");
        axiArgs = ["open", url.href];
      } else if (command === "snapshot") axiArgs = ["snapshot"];
      else if (command === "screenshot") {
        const path = resolve(args[0]);
        if (path.startsWith(root + "/") || path === root)
          throw new Error("Keep evidence outside repository");
        axiArgs = ["screenshot", path];
      } else if (command === "click" || command === "type") {
        axiArgs = ["run"];
        input = `await page.${command === "click" ? "click" : "fill"}(${JSON.stringify(args[0])}${command === "type" ? ", " + JSON.stringify(args[1]) : ""});`;
      } else if (["press", "resize", "scroll"].includes(command))
        axiArgs = [command, ...args];
      else if (command === "eval") axiArgs = ["eval", ...args];
      else if (command === "reload")
        axiArgs = [
          "press",
          process.platform === "darwin" ? "Meta+R" : "Control+R",
        ];
      else if (command === "run") {
        axiArgs = ["run"];
        input = readFileSync(0, "utf8");
      } else throw new Error(`Unknown command: ${command}`);
      execFileSync("chrome-devtools-axi", axiArgs, {
        env: axiEnv(s),
        input,
        stdio: [input === undefined ? "inherit" : "pipe", "inherit", "inherit"],
        timeout: 60000,
      });
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
