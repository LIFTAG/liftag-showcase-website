---
name: verify
description: How to check a change to the Liftag website by running it - unit tests, a local production build with fixture data, browser tests in Chromium and WebKit, and known test quirks. Use before reporting a change as done, and when a browser test fails.
---

# Verifying website changes

Run commands from `new_app/` with Node 22 or newer.

## Quick checks

- Unit tests: `pnpm test`. One file: `node --experimental-strip-types --test tests/<name>.test.ts`.
- What CI runs: `pnpm verify` (unit tests, `nuxt typecheck`, `nuxt build`).
- To look at a page: `pnpm dev`. It uses the public Liftag API unless `NUXT_PUBLIC_API_BASE_URL` is set in `.env`.

## Browser and integration tests

`tests/browser/*.spec.ts` and the `tests/*.integration.mjs` scripts run against a local production build on port 3002, which reads from a fixture API on port 4015. The full recipe and the fixture routes are in `docs/explore.md` at the repo root (`../docs/explore.md` from `new_app/`). In short, with each server in its own terminal:

1. Stop `pnpm dev`, then build: `VERCEL_ENV=preview NITRO_PRESET=node-server pnpm build`. Delete `.output` first if the last build used another preset.
2. Fixture API: `node --experimental-strip-types tests/fixtures/discovery-server.mjs`
3. Site: `VERCEL_ENV=preview NUXT_PUBLIC_API_BASE_URL=http://127.0.0.1:4015 PORT=3002 HOST=127.0.0.1 node .output/server/index.mjs`
4. Tests: `pnpm test:browser` (narrow with `--project webkit-mobile` or a spec path), `node --experimental-strip-types tests/discovery.integration.mjs`, and `node tests/siteLocale.integration.mjs`.

Keep `VERCEL_ENV=preview` on both the build and the server: it turns off the production IndexNow submission.

`tests/discovery-address-outage.integration.mjs` needs a second fixture API started with `DISCOVERY_FIXTURE_DIRECTORY_DOWN=1`. Give that pair its own ports with `DISCOVERY_FIXTURE_PORT`, `DISCOVERY_FIXTURE_SITE` and `DISCOVERY_TEST_ORIGIN`.

Install the browser engines once: `pnpm exec playwright install chromium webkit`.

## Known quirks

- Playwright's WebKit doesn't paint `backdrop-filter` in screenshots; Chromium does. A blurred bar that looks see-through in a WebKit capture is not a CSS bug and says nothing about real Safari.
- WebKit doesn't focus a button on tap or click, so a native `<dialog>` has nothing to return focus to and shows `:focus-visible` on whatever it focuses first. Run new UI specs in the `webkit` projects too, not only Chromium.
- Some tests have failed on `main` itself before: `siteLocale.spec.ts`, `gallery.spec.ts` on `chromium-mobile`, and `siteLocale.integration.mjs` on `/explore`. If one fails, run it on `main` in a separate checkout before blaming your change.

## Screenshots

Save screenshots outside the repo, for example in `/tmp`, and don't commit them.
