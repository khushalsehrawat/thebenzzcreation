import { cp, readFile, stat } from "node:fs/promises";
import path from "node:path";

/** Prepare assets without opening ports or starting a production server. */
export async function prepareStandalone(projectRoot = process.cwd()) {
  const build: { appDir: string; config: { output?: string; outputFileTracingRoot?: string } } =
    JSON.parse(await readFile(path.join(projectRoot, ".next/required-server-files.json"), "utf8"));
  if (build.config.output !== "standalone") return undefined;

  const relativeApp = path.relative(build.config.outputFileTracingRoot || build.appDir, build.appDir);
  if (path.isAbsolute(relativeApp) || relativeApp.split(path.sep).includes("..")) {
    throw new Error("Standalone app directory must be inside the build tracing root");
  }
  const directory = path.join(projectRoot, ".next", "standalone", relativeApp);
  const server = path.join(directory, "server.js");
  await stat(server);
  // Next.js leaves these out of the traced bundle by default.
  await cp(path.join(projectRoot, "public"), path.join(directory, "public"), { recursive: true });
  await cp(path.join(projectRoot, ".next/static"), path.join(directory, ".next", "static"), { recursive: true });
  return { directory, server };
}
