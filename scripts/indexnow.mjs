// Submits new, updated and removed URLs to IndexNow, using the deployed sitemap's lastmod values.
// Usage: node scripts/indexnow.mjs [--dry-run]. Run only after deployment.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ORIGIN = "https://www.thebenzzcreations.com";
// Public by design: the same value is served at /<key>.txt from public/.
const KEY = process.env.INDEXNOW_KEY || "9d0dac3e744d92d24d7f40ff63fd05c4";
const STATE = process.env.INDEXNOW_STATE || "indexnow-state.json";
const dryRun = process.argv.includes("--dry-run");

async function get(url) {
  const response = await fetch(url, { headers: { "Cache-Control": "no-cache" } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

const xml = await get(`${ORIGIN}/sitemap.xml`);
const current = Object.fromEntries([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [
  entry.match(/<loc>(.*?)<\/loc>/)[1],
  entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "",
]));
if (!Object.keys(current).length) throw new Error("The deployed sitemap has no URLs");

// Without a previous record every URL counts as changed.
const previous = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf8")) : {};
const urlList = [
  ...Object.keys(current).filter(url => previous[url] !== current[url]),
  ...Object.keys(previous).filter(url => !(url in current)),
];

if (dryRun) {
  console.log(`Dry run: ${urlList.length} URLs would be submitted\n${urlList.join("\n")}`);
} else if (!urlList.length) {
  console.log("No changed URLs; nothing submitted.");
} else {
  const keyLocation = `${ORIGIN}/${KEY}.txt`;
  if ((await get(keyLocation)).trim() !== KEY) throw new Error("The public key file does not match the key");
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(ORIGIN).hostname, key: KEY, keyLocation, urlList }),
  });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow rejected submission: HTTP ${response.status}`);
  console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`);
  // Recorded only after acceptance, so a failed submission is retried next time.
  writeFileSync(STATE, JSON.stringify(current, null, 2));
}
