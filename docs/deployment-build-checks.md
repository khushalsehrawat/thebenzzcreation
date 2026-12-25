# Deployment build and production audit

Use `npm run build` on Hostinger, with the existing `.next` output directory and standalone setting. The build still runs the content, schema, metadata, internal-link and sitemap checks before compilation. Its postbuild hook only prepares `public` and `.next/static` in the standalone bundle. It does not open a port, start a server or make HTTP requests.

The two supplied Hostinger logs show successful compilation and page generation followed by a failing local-server probe. The second log lacks the probe's HTTP status or connection error, so it does not establish the specific hosting restriction. The old audit already polled HTTP; changing from the startup banner to HTTP polling alone would not solve the observed problem.

The strict production-server audit remains available:

```sh
npm run seo:check:built
```

Run it after building, in an environment that permits child processes and loopback HTTP. To build and run that audit together locally or in CI:

```sh
npm run build:verify
```

The audit starts the generated standalone server when the built configuration requests it, otherwise it uses `next start`. It binds its own local port and hostname. Probes and page checks use direct Node HTTP requests on 127.0.0.1, independently of fetch dispatchers and proxy settings; redirects are inspected without following them. Readiness requires HTTP 200 from `/`, not a log message. Requests have deadlines, and startup failures retain the latest HTTP status, redirect location or network error plus server output. Non-200 pages continue to fail the strict audit.

Push all changed scripts and package.json to the GitHub branch used by Hostinger, then retry deployment. A successful local build does not establish that the live domain has been redeployed. Live verification belongs after the hosting deployment, not inside the restricted build container.

## Verification on 25 December 2026

The full standalone `npm run build` completed with all 147 static pages and the asset-only postbuild step. The separate production HTTP audit passed across 96 public pages with HTTP_PROXY, HTTPS_PROXY and ALL_PROXY pointed at an unavailable proxy, NO_PROXY empty and NODE_USE_ENV_PROXY enabled. Eight regression tests passed, covering delayed readiness, redirects, diagnostic errors, request deadlines, child failure, proxy/fetch independence, loopback-only requests and standalone asset preparation without starting the server. Type checking and lint on the changed code passed. These are local checks; Hostinger must deploy the new commit before the hosting result can be verified.
