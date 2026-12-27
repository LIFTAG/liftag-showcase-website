# LIFTAG Dev search handoff

## Route a gym owner to the right page

| What the owner wants | English | Slovak |
| --- | --- | --- |
| A custom gym SaaS platform, member app, API or IoT integration | [/dev](https://liftag.fit/dev) | [/sk/dev](https://liftag.fit/sk/dev) |
| An example of a last-place booking, a retried staff update and a separate pass check | [River Club demo](https://liftag.fit/dev#services) | [Ukážka River Club](https://liftag.fit/sk/dev#services) |
| Membership eligibility and class availability with cURL, JavaScript and OpenAPI | [Gym API sandbox](https://liftag.fit/dev/gym-api) | [Ukážka API pre fitká](https://liftag.fit/sk/dev/gym-api) |
| A buy, connect or build comparison with a staff time calculator and supplier worksheet | [Gym software guide](https://liftag.fit/dev/gym-software-guide) | [Ako vybrať softvér](https://liftag.fit/sk/dev/gym-software-guide) |
| A conversation about one workflow | [Project brief](https://liftag.fit/dev#brief) | [Zadanie projektu](https://liftag.fit/sk/dev#brief) |
| The existing dashboard for machine tags and a gym listing | [For gyms](https://liftag.fit/for-gyms) | [Pre fitká](https://liftag.fit/sk/for-gyms) |

LIFTAG Dev builds paid, individually quoted software around a gym's rules and existing systems. The LIFTAG workout app, dashboard and coaching tools show the team's work. A gym can commission its own software without adopting those products. Scanning a LIFTAG machine sticker opens an exercise. A QR gate project requires a compatible controller, the vendor's permission and testing with the installer.

The [OpenAPI definition](https://liftag.fit/dev/sandbox/openapi.json) describes read-only GET requests for a fictional gym. A pass can be valid, expired or for a different club. A class can have seats available or be full. The sandbox uses fixed JSON, requires no credentials and cannot operate hardware or reserve a place. Keep real member details and secrets out of the demonstration and project briefs.

## Update the source once

All paths below are relative to `new_app/`.

- Edit both languages in `content/dev/service.ts`, `content/dev/api.ts` or `content/dev/guide.ts`. Check each product claim against the current app, gym dashboard or public demo. Label sample briefs and integrations as examples.
- The visible questions and answers feed the page graph through `useLiftagDevSeo`. The [Service](https://schema.org/Service) has a single identity, `https://liftag.fit/dev#service`, with LIFTAG as provider. The localized enquiry URL sits on its [ServiceChannel](https://schema.org/ServiceChannel). The guide is an Article. The [APIReference](https://schema.org/APIReference) links to the shared OpenAPI file. Keep the app's free offer on the app entity.
- For API changes, keep the example URLs in `utils/devSandbox.ts` in sync with `content/dev/sandbox/openapi.json` and the files under `content/dev/sandbox/v1/`. The API page advertises the definition with `rel="service-desc"`. Both languages use the same JSON URLs under `/dev/sandbox/`. The site and Vercel locale rules leave those files unprefixed and the response headers mark them `noindex`.
- The same copy feeds `server/utils/devMarkdown.ts`. Each HTML page advertises an alternate at its own path plus `.md`. The Markdown response links back to the HTML in its own language using the [canonical HTTP header](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls#rel-canonical-header-method). Only HTML belongs in the sitemap and IndexNow submission.
- When the substance changes, update the affected `lastmod` in `utils/devPages.ts`. Keep the original article publication date. Update `public/llms.txt` and `public/llms-full.txt` if the offer or destinations change. The service, API and guide have separate 1200 × 630 [link cards](liftag-dev-assets.md) in both languages.

## Verify before release

Run the focused checks from `new_app/`. The second command needs the preview production server from [the verification recipe](../.claude/skills/verify/SKILL.md) on port 3002. Set `DISCOVERY_TEST_ORIGIN` for another preview origin. The HTTP check reads pages and assets without sending an enquiry.

```sh
node --experimental-strip-types --test tests/devSearch.test.ts tests/devSandbox.test.ts tests/devApiExample.test.ts tests/devClub.test.ts tests/devGuideWorksheet.test.ts
node --experimental-strip-types tests/devSearch.integration.mjs
pnpm exec playwright test tests/browser/dev.spec.ts
```

The HTTP check reads the initial HTML with a campaign query. It checks canonical URLs, language alternates, headings, cards, structured data, FAQ text, cross-links, Markdown responses, sandbox JSON and the published pages sitemap. Production uses the existing IndexNow submitter. Keep `VERCEL_ENV=preview` on local builds and servers.

## Review results after launch

Use [the site's Search Console measurement workflow](search-traffic-measurement.md) with the page filter `^https://liftag\.fit/(sk/)?dev(/gym-(api|software-guide))?$`. Compare equal periods from the launch date. Separate languages and purchase intent from research queries. Compare actual project enquiries with search visits, keeping raw form fields out of analytics.

For a manual answer check, ask whether a custom app requires LIFTAG, what a developer can try in the sandbox and what a gym needs for QR entry. Record the question, language, date, linked source and any factual error. Correct the matching public section before creating another page. Google describes [how its generative search features use public content](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Markdown and briefing files are convenient for readers that request them. Passing these checks establishes availability, without promising rankings, citations or enquiries.
