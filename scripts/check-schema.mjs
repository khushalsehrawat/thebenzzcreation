// Fetches every sitemap page from a running local build and validates its JSON-LD.
// Usage: npm run build && npm start   (in another terminal)
//        node scripts/check-schema.mjs [baseUrl]     default http://127.0.0.1:3000
const base = (process.argv[2] || process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const ORIGIN = "https://www.thebenzzcreations.com";

const sitemap = await fetch(`${base}/sitemap.xml`).then(r => {
  if (!r.ok) throw new Error(`sitemap.xml returned ${r.status}. Is the server running at ${base}?`);
  return r.text();
});
// Keep the home URL and the 404 page in the run even if the sitemap changes.
const paths = [...new Set(["/", ...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc.replace(ORIGIN, "") || "/")])];

const errors = [];
let blocks = 0;
const typesSeen = new Map();

const checkNode = (node, where) => {
  if (!node || typeof node !== "object") return errors.push(`${where}: node is not an object`);
  if (!node["@type"]) errors.push(`${where}: node ${node["@id"] || "(no @id)"} has no @type`);
  for (const type of [].concat(node["@type"] || [])) typesSeen.set(type, (typesSeen.get(type) || 0) + 1);
};

for (const path of paths) {
  const response = await fetch(base + path);
  if (!response.ok) { errors.push(`${path}: HTTP ${response.status}`); continue; }
  const html = await response.text();
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!scripts.length) { errors.push(`${path}: no JSON-LD block`); continue; }
  scripts.forEach(([, source], index) => {
    blocks++;
    const where = `${path} [block ${index + 1}]`;
    let data;
    try { data = JSON.parse(source); } catch (error) { return errors.push(`${where}: invalid JSON (${error.message})`); }
    for (const item of Array.isArray(data) ? data : [data]) {
      if (!item["@context"]) errors.push(`${where}: missing @context`);
      if (Array.isArray(item["@graph"])) item["@graph"].forEach(node => checkNode(node, where));
      else checkNode(item, where);
    }
  });
}

console.log(`Checked ${paths.length} pages, ${blocks} JSON-LD blocks.`);
console.log("Types found:", [...typesSeen].map(([type, count]) => `${type}×${count}`).join(", "));
if (errors.length) {
  console.error(`FAIL ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exitCode = 1;
} else console.log("PASS every JSON-LD block parses and has @context and @type.");
