// Minifies the hand-written scripts and styles in public/reference for production builds.
// It rewrites files in place, so it only runs on build servers (CI=1, which Vercel and most
// hosts set) or when MINIFY_ASSETS=1. Local builds keep the readable source files.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { transform } from "esbuild";

const dir = "public/reference";
const enabled = process.env.MINIFY_ASSETS === "1" || (process.env.CI && process.env.MINIFY_ASSETS !== "0");

async function main() {
  if (!enabled) {
    console.log("Asset minification skipped (set MINIFY_ASSETS=1 to run it locally).");
    return;
  }
  let before = 0;
  let after = 0;
  const files = (await readdir(dir)).filter(name => /\.(js|css)$/.test(name) && !/\.min\.(js|css)$/.test(name));
  for (const name of files) {
    const path = join(dir, name);
    const source = await readFile(path, "utf8");
    const loader = name.endsWith(".css") ? "css" : "js";
    const result = await transform(source, { loader, minify: true, legalComments: "none", target: loader === "js" ? "es2019" : undefined });
    await writeFile(path, result.code);
    before += Buffer.byteLength(source);
    after += Buffer.byteLength(result.code);
  }
  console.log(`Minified ${files.length} files in ${dir}: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
