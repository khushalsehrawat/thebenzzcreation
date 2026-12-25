import { validatePublishing } from "../lib/seo-guardrails";
import assert from "node:assert/strict";
import { stat, mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { requestLocal, waitForLocalServer } from "./local-server";
import { prepareStandalone } from "./standalone-output";
import { publicPages, SITE_ORIGIN } from "../lib/seo-content";
import { insights } from "../lib/resources";
import sitemap from "../app/sitemap";
import robots from "../lib/robots";
import { renderedPages } from "./render-pages";
import { validateSchema } from "./validate-schema";

const decode = (value: string) => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
async function main() {
const pages = await renderedPages();
let child: ReturnType<typeof spawn> | undefined;
let base = "";
try {
  if (process.argv.includes("--built")) {
    const socket = createServer();
    await new Promise<void>((resolve, reject) => {
      socket.once("error", reject);
      socket.listen(0, "127.0.0.1", resolve);
    });
    const address = socket.address();
    assert.ok(address && typeof address !== "string");
    const port = address.port;
    await new Promise<void>(resolve => socket.close(() => resolve()));
    base = `http://127.0.0.1:${port}`;
    const standalone = await prepareStandalone();
    const serverArgs = standalone ? [standalone.server]
      : ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)];
    child = spawn(process.execPath, serverArgs, {
      stdio: "pipe", windowsHide: true,
      env: { ...process.env, NODE_ENV: "production", HOSTNAME: "127.0.0.1", PORT: String(port) },
    });
    let output = "";
    let startupError: Error | undefined;
    child.on("error", error => { startupError = error; });
    child.stderr?.on("data", data => { output = (output + data).slice(-8000); });
    child.stdout?.on("data", data => { output = (output + data).slice(-8000); });
    try {
      await waitForLocalServer(base, { getServerFailure: () => startupError
        || (child!.exitCode !== null || child!.signalCode !== null
          ? new Error(`Production server exited (code ${child!.exitCode}, signal ${child!.signalCode})`) : undefined) });
    } catch (error) {
      throw new Error(`${(error as Error).message}\nServer output:\n${output}`, { cause: error });
    }
    for (const route of pages.keys()) {
      const response = await requestLocal(base + route);
      assert.equal(response.status, 200, route);
      pages.set(route, response.body);
      assert.equal(response.headers["x-content-type-options"], "nosniff", route);
    }
    const missing = await requestLocal(base + "/this-page-does-not-exist");
    assert.equal(missing.status, 404);
    assert.match(missing.body, /noindex/);
    const enquiry = await requestLocal(base + "/?service=websites");
    assert.equal(enquiry.status, 200);
    assert.ok(enquiry.body.includes(`<link rel="canonical" href="${SITE_ORIGIN}/">`), "Enquiry query must retain the homepage canonical");
    for (const host of ["thebenzzcreations.com", "www.thebenzzcreations.com"]) {
      const redirect = await requestLocal(base + "/about", { headers: { host, "x-forwarded-proto": "http" } });
      assert.equal(redirect.status, 301, host);
      assert.equal(redirect.headers.location, SITE_ORIGIN + "/about");
    }
    const xml = (await requestLocal(base + "/sitemap.xml")).body;
    for (const page of publicPages.filter(page => page.robots?.index !== false)) assert.ok(xml.includes(`<loc>${SITE_ORIGIN}${page.path}</loc>`), `HTTP sitemap: ${page.path}`);
    for (const path of ["/feed.xml", "/llms.txt", "/llms-full.txt"]) assert.equal((await requestLocal(base + path)).status, 200, path);
  }
  const titles = new Set<string>(), descriptions = new Set<string>(), headings = new Set<string>();
  const ids = new Map([...pages].map(([route, html]) => [route, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))]));
  for (const page of publicPages) {
    const html = pages.get(page.path)!;
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)![1]);
    const description = decode(attr(html.match(/<meta\b[^>]*name="description"[^>]*>/)![0], "content")!);
    const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(match => decode(match[1].replace(/<[^>]*>/g, " ")));
    assert.equal(h1.length, 1, `${page.path}: expected one H1`);
    assert.ok(title.length >= 10 && title.length <= (page.path === "/services/custom-erp-development" ? 70 : page.path === "/blog/software-development-consumer-products" ? 65 : 60), `${page.path}: title length ${title.length}`);
    assert.ok(description.length >= 120 && description.length <= (page.path === "/services/custom-erp-development" ? 180 : 160), `${page.path}: description length ${description.length}`);
    for (const [value, seen, label] of [[title, titles, "title"], [description, descriptions, "description"], [h1[0].toLowerCase(), headings, "H1"]] as const) {
      assert.ok(!seen.has(value), `${page.path}: duplicate ${label}`); seen.add(value);
    }
    const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
    assert.equal(canonicals.length, 1, page.path);
    assert.equal(attr(canonicals[0][0], "href"), SITE_ORIGIN + page.path);
    for (const field of ["og:title", "og:description", "og:image", "og:url", "og:locale", "twitter:card"]) assert.ok(html.includes(`="${field}"`), `${page.path}: missing ${field}`);
    assert.ok(html.includes(`<meta name="robots" content="${page.robots?.index === false ? "noindex" : "index"},follow`), `${page.path}: robots policy`);
    validateSchema(html, page.path);
    for (const [, tag] of html.matchAll(/(<img\b[^>]*>)/g)) {
      assert.ok(/\balt="[^"]*"/.test(tag), `${page.path}: image missing alt`);
      assert.ok(attr(tag, "width") && attr(tag, "height"), `${page.path}: image missing dimensions`);
    }
    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
      if (!href || /^(mailto:|tel:|https?:\/\/)/.test(href) && !href.startsWith(SITE_ORIGIN)) continue;
      const target = new URL(decode(href), SITE_ORIGIN + page.path);
      if (target.origin !== SITE_ORIGIN) continue;
      if (pages.has(target.pathname)) {
        if (target.hash && !/^#service=[a-z-]+$/.test(target.hash)) assert.ok(ids.get(target.pathname)!.has(decodeURIComponent(target.hash.slice(1))), `${page.path}: broken fragment ${href}`);
      } else if (!["/feed.xml", "/llms.txt", "/llms-full.txt"].includes(target.pathname)) {
        await stat(`public${decodeURIComponent(target.pathname)}`).catch(() => { throw new Error(`${page.path}: broken internal link ${href}`); });
      }
    }
    for (const [, src] of html.matchAll(/(?:<img\b[^>]*src|<script\b[^>]*src|<link\b[^>]*href)="(\/[^"?#]+)"/g)) {
      if (pages.has(src) || ["/icon.svg", "/feed.xml", "/index.md"].includes(src) || src.endsWith("/index.md")) continue;
      await stat(`public${src}`).catch(() => { throw new Error(`${page.path}: missing asset ${src}`); });
    }
  }
  validatePublishing(publicPages, sitemap(), insights);
  const mapped = sitemap().map(item => item.url);
  assert.deepEqual(new Set(mapped), new Set(publicPages.filter(page => page.robots?.index !== false).map(page => SITE_ORIGIN + page.path)));
  const rules = robots().rules;
  assert.ok(Array.isArray(rules));
  for (const agent of ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"]) assert.ok(rules.some(rule => rule.userAgent === agent && rule.allow === "/"), agent);
  for (const article of insights) for (const slug of article.related) assert.ok(insights.some(item => item.slug === slug), `${article.slug}: missing related ${slug}`);
  await mkdir("artifacts/seo", { recursive: true });
  await writeFile("artifacts/seo/build-audit.json", JSON.stringify({ mode: base ? "production HTTP" : "rendered source", pages: [...pages.keys()], passed: true }, null, 2));
  console.log(`PASS ${pages.size} pages: unique metadata/H1/canonical, JSON-LD, links/fragments, assets, image attributes, sitemap and explicit crawler rules${base ? ", production HTTP routes and 301/404 responses" : ""}.`);
} finally { child?.kill(); }

}
main().catch(error => { console.error(error); process.exitCode = 1; });
