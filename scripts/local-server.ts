import { request } from "node:http";
import type { IncomingHttpHeaders } from "node:http";
import { setTimeout as delay } from "node:timers/promises";

export type LocalResponse = { status: number; headers: IncomingHttpHeaders; body: string };

/** Direct loopback HTTP: no fetch dispatcher, proxy, connection pool or redirects. */
export function requestLocal(url: string, options: { timeoutMs?: number; headers?: Record<string, string> } = {}): Promise<LocalResponse> {
  const target = new URL(url);
  if (target.protocol !== "http:" || target.hostname !== "127.0.0.1") {
    return Promise.reject(new Error("Build audit requests must use HTTP on 127.0.0.1"));
  }
  return new Promise((resolve, reject) => {
    const req = request(target, { agent: false, headers: options.headers }, res => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("error", fail);
      res.on("end", () => {
        clearTimeout(timer);
        resolve({ status: res.statusCode || 0, headers: res.headers, body });
      });
    });
    const timer = setTimeout(() => {
      req.destroy(new Error(`Local HTTP request timed out after ${options.timeoutMs ?? 5000}ms: ${url}`));
    }, options.timeoutMs ?? 5000);
    function fail(error: Error) { clearTimeout(timer); reject(error); }
    req.on("error", fail);
    req.end();
  });
}

export async function waitForLocalServer(base: string, options: {
  timeoutMs?: number;
  intervalMs?: number;
  requestTimeoutMs?: number;
  getServerFailure?: () => Error | undefined;
} = {}) {
  const timeoutMs = options.timeoutMs ?? 30_000;
  const deadline = Date.now() + timeoutMs;
  let lastProbe = "No HTTP response received";
  let lastResponse = "";
  while (Date.now() < deadline) {
    const failure = options.getServerFailure?.();
    if (failure) throw failure;
    try {
      const response = await requestLocal(base + "/", {
        timeoutMs: Math.max(1, Math.min(options.requestTimeoutMs ?? 2000, deadline - Date.now())),
      });
      if (response.status === 200) return;
      lastProbe = `HTTP ${response.status}${response.headers.location ? `; Location: ${response.headers.location}` : ""}`;
      lastResponse = lastProbe;
    } catch (error) {
      const detail = error as NodeJS.ErrnoException;
      lastProbe = `${detail.code ? detail.code + ": " : ""}${detail.message}`;
    }
    const remaining = deadline - Date.now();
    if (remaining > 0) await delay(Math.min(options.intervalMs ?? 250, remaining));
  }
  throw new Error(`Production server did not return HTTP 200 at ${base}/ within ${timeoutMs}ms. Last probe: ${lastProbe}${lastResponse && lastResponse !== lastProbe ? `. Last HTTP response: ${lastResponse}` : ""}`);
}
