import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";
import { createServer } from "node:http";
import type { RequestListener } from "node:http";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { requestLocal, waitForLocalServer } from "../scripts/local-server";
import { prepareStandalone } from "../scripts/standalone-output";

async function serve(t: TestContext, handler: RequestListener) {
  const server = createServer(handler);
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
    server.closeAllConnections();
  }));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  return `http://127.0.0.1:${address.port}`;
}

test("readiness waits for HTTP 200 on / after temporary HTTP failures", async t => {
  let probes = 0;
  const base = await serve(t, (req, res) => {
    assert.equal(req.url, "/");
    res.writeHead(++probes < 3 ? 503 : 200); res.end("test");
  });
  await waitForLocalServer(base, { timeoutMs: 2000, intervalMs: 10 });
  assert.equal(probes, 3);
});

test("local requests keep redirects visible and preserve Host headers", async t => {
  const base = await serve(t, (req, res) => {
    assert.equal(req.headers.host, "thebenzzcreations.com");
    res.writeHead(301, { location: "https://www.thebenzzcreations.com/about" }); res.end();
  });
  const response = await requestLocal(base + "/about", { headers: { host: "thebenzzcreations.com" } });
  assert.equal(response.status, 301);
  assert.equal(response.headers.location, "https://www.thebenzzcreations.com/about");
});

test("readiness errors retain the HTTP status and redirect destination", async t => {
  const base = await serve(t, (_req, res) => {
    res.writeHead(307, { location: "/maintenance" }); res.end();
  });
  await assert.rejects(waitForLocalServer(base, { timeoutMs: 150, intervalMs: 10 }),
    /did not return HTTP 200[\s\S]*HTTP 307; Location: \/maintenance/);
});

test("a server that accepts a connection but never replies has a bounded timeout", async t => {
  const base = await serve(t, () => {});
  await assert.rejects(requestLocal(base + "/", { timeoutMs: 100 }), /timed out after 100ms/);
});

test("child startup failure is reported instead of waiting for the readiness deadline", async () => {
  await assert.rejects(waitForLocalServer("http://127.0.0.1:1", {
    getServerFailure: () => new Error("Production server exited (code 1)"),
  }), /Production server exited \(code 1\)/);
});

test("loopback requests work independently of fetch and inherited proxy settings", async t => {
  const keys = ["HTTP_PROXY", "HTTPS_PROXY", "NO_PROXY"] as const;
  const original = keys.map(key => process.env[key]);
  const originalFetch = globalThis.fetch;
  t.after(() => {
    keys.forEach((key, i) => { if (original[i] === undefined) delete process.env[key]; else process.env[key] = original[i]; });
    globalThis.fetch = originalFetch;
  });
  process.env.HTTP_PROXY = process.env.HTTPS_PROXY = "http://127.0.0.1:1";
  process.env.NO_PROXY = "";
  globalThis.fetch = async () => { throw new Error("fetch unavailable in build environment"); };
  const base = await serve(t, (_req, res) => { res.writeHead(200); res.end("local"); });
  assert.equal((await requestLocal(base + "/")).body, "local");
  await waitForLocalServer(base);
});

test("the audit client refuses external destinations", async () => {
  await assert.rejects(requestLocal("https://example.com/"), /127.0.0.1/);
});

test("standalone preparation copies assets to the traced app directory without running server.js", async t => {
  const root = await mkdtemp(path.join(tmpdir(), "benzz-standalone-"));
  assert.equal(path.dirname(root), path.resolve(tmpdir()));
  assert.ok(path.basename(root).startsWith("benzz-standalone-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const appDir = path.join(root, "apps", "web");
  const output = path.join(root, ".next", "standalone", "apps", "web");
  await mkdir(output, { recursive: true });
  await mkdir(path.join(root, "public"));
  await mkdir(path.join(root, ".next", "static"));
  await writeFile(path.join(root, ".next", "required-server-files.json"), JSON.stringify({
    appDir, config: { output: "standalone", outputFileTracingRoot: root },
  }));
  await writeFile(path.join(output, "server.js"), "throw new Error('must not execute during build');");
  await writeFile(path.join(root, "public", "llms.txt"), "public asset");
  await writeFile(path.join(root, ".next", "static", "app.js"), "static asset");
  const bundle = await prepareStandalone(root);
  assert.equal(bundle?.server, path.join(output, "server.js"));
  assert.equal(await readFile(path.join(output, "public", "llms.txt"), "utf8"), "public asset");
  assert.equal(await readFile(path.join(output, ".next", "static", "app.js"), "utf8"), "static asset");
  await writeFile(path.join(root, ".next", "required-server-files.json"), JSON.stringify({ config: {} }));
  assert.equal(await prepareStandalone(root), undefined);
});
