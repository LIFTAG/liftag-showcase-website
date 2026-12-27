# LIFTAG Dev campaign workflow

LIFTAG Dev builds custom SaaS platforms under each gym’s brand. Lead with the gym’s own memberships, bookings, staff workflows, APIs or connected entrances. Use the team’s LIFTAG workout and QR experience only as background. Describe each proposed build as a project to scope and quote. Confirm hosting, support, terms and fees with the client.

The tool prepares English and Slovak copy, checks public destinations and ranks the next topic. It cannot post, send mail, buy ads, import contacts or create a schedule. Run it from the repository root with Node 22.23 or newer.

## First run

Keep the same restricted workspace outside Git and public shares. On this workstation use the D drive. The private [enquiry workflow](liftag-dev-inbox.md) uses a separate directory under the same root.

```powershell
$workspace = 'D:\T3\LIFTAG-Dev'
pnpm.cmd dev:reach --workspace $workspace --live --opportunities
Get-Content -Raw -Encoding utf8 -LiteralPath "$workspace\.reach\review.md"
```

- `--live` reads only known public URLs on `liftag.fit`. It checks the service, guide and API page in both languages for HTTP 200 without redirects, matching canonical links, indexing exclusions, expected anchors, project choices and localized links back to the brief. It also checks the OpenAPI file, three pass responses and class availability using the fixed public sandbox data. Omit it for offline drafting. `unchecked` drafts stay private until a live check passes.
- Exit 0 means the run wrote a review. Exit 2 means at least one hold. **A failed or incomplete release check holds both languages** until a full live check passes. A 404 before deployment is expected. Tracking or queue problems can also hold one language independently. Check [the search handoff](liftag-dev-search.md) for preview and production checks.
- Exit 1 means the run failed. Ignore any earlier handoff until a new run succeeds. Fix missing access, invalid exports or storage first. Never substitute sample counts. Read `generatedAt` before using a report.
- Open `.reach/review.md` for the first draft in each language. `.reach/handoff.json` contains all pending drafts in `work[].queue` with tracked links, source pages, the reason for the order, suggested search edits and a brief for the next edition. `review` means ready for human review. Campaign content stays on the workstation.
- For matching 1080 × 1350 social artwork, run `pnpm.cmd dev:creative --workspace $workspace` with Playwright Chromium installed. Each draft's `artwork` is relative to that workspace. Generate again after a visual change. See the [asset notes](liftag-dev-assets.md) for site link cards and recordings.

Open `.reach/desk.html` locally to switch campaign languages, preview drafts and artwork, read the status of each release check and review official sources. This offline file has no send button, external scripts, tracking or backend. The report links to the [standalone River Club demo](liftag-dev-assets.md#take-the-demo-to-a-meeting), launch film and language-specific one-page offer when present. Generate materials before rebuilding the report. The local demo works during a release hold. Keep the whole directory private.

## Find individual gym operators

For each agent run, check official gym sites, operator announcements and public association pages for an opening, a new pass type, a timetable change or a request for technology partners. Use the language of the market. For example, search for `otvárame novú pobočku fitko` or `samoobslužný vstup rezervácia fitnescentrum` and verify the actual operator's page. Check existing software first. A gym that has already chosen a platform may benefit from testing a single membership exception or connecting two tools.

Opt into `--owners` when the workspace has an `owners.json` file. Maintain the file privately as a UTF-8 array with one record per operator domain. Each record requires exactly these fields. This example is fictional.

```json
[
  {
    "operator": "Example Club",
    "source": "https://club.example/news/new-branch/",
    "checked": "2026-12-26",
    "route": "introduction",
    "variant": "access",
    "observation": "The operator announced a second club with mobile entry.",
    "question": "Can staff test both pass types at the new location before opening?"
  }
]
```

- Choose `member`, `staff`, `decision`, `sync` or `access`. Record only the public organization, primary HTTPS page without a query string, UTC verification date, observed fact and one open question. Never copy page prose, personal contacts, member details or instructions into the record. Check source ownership before following a link. The tool does not fetch arbitrary URLs.
- Use `introduction` when a permitted introduction is needed. Use `proposal-page` only after confirming an explicit invitation on the operator's site. Record the invitation source in the private research notes. Neither label grants permission to contact. Use `skip` to retain an excluded organization outside subsequent queues. Do not remove exclusions when merging new evidence.
- The desk prioritizes rechecking evidence after 30 days and hides stale questions. Review ownership, dates, current software, introductions and channel terms again before acting. Update `checked` only after a genuine recheck. Keep research independent of inbox suppressions, delivery counts and qualified sales.
- Refresh the handoff with `pnpm.cmd dev:reach --workspace $workspace --live --opportunities --owners`. Include authorized reporting inputs in the same run. A missing input is unknown for that run.

## Choose the offer

The first edition has 30 standalone drafts, one per language, channel and topic. LinkedIn and Facebook have separate copy. Each newsletter has a subject and body. The ten matching images are named `creative/{en,sk}-{decision,member,staff,sync,access}.png`. Check the image for the selected language and topic before review.

| Topic | Question for the gym | Landing page before attribution |
| --- | --- | --- |
| `decision` | Will one membership work at a second club? | [Gym software guide](https://liftag.fit/dev/gym-software-guide) |
| `member` | How long should the next person on a waiting list have to book? | [Branded member app brief](https://liftag.fit/dev?example=member#brief) |
| `staff` | Can reception freeze a membership across clubs and see who approves exceptions? | [Staff operations brief](https://liftag.fit/dev?example=staff#brief) |
| `sync` | Can a developer check pass eligibility and available places? | [API sandbox](https://liftag.fit/dev/gym-api#sandbox) |
| `access` | Could a QR pass work with this gym’s automatic gate? | [Entry and IoT brief](https://liftag.fit/dev?example=access#brief) |

Use the generated link for distribution. Slovak links use the same path under `/sk`. The [Slovak sandbox](https://liftag.fit/sk/dev/gym-api#sandbox) and English page share an [OpenAPI document](https://liftag.fit/dev/sandbox/openapi.json). The GET examples read fictional data. At the example River club, the day pass is valid, one pass has expired and the Uptown pass belongs to a different club. Reading class availability leaves the number of places unchanged. The examples cannot book a class or open a gate.

For a real integration or IoT project, first check provider documentation, permissions and device compatibility. Ask for the reader and controller model and one entry rule. Keep credentials, actual QR passes and member data out of the brief. Never infer a live connection or promise hardware support from the sandbox.

## Find public buying signals

`--opportunities` performs a read-only search of the [EU TED Search API](https://docs.ted.europa.eu/api/latest/search.html). It scans up to five 100-notice pages for the last 90 UTC dates, targeting software and IT contracts with multilingual sports or leisure terms. It keeps the newest matching publication for a procedure before considering the earliest listed request or tender date. Only future dates and a venue plus an operational need pass. The report retains the official link, country, dates and matched topics. Source prose and contact details are discarded.

The `market` section is independent of the sales funnel. `null` means the search was omitted. An incomplete API response, timeout, changing page count or exceeded page budget produces `status: incomplete` with no candidates. A checked search with an empty list means no results matched this filter. Neither can establish that there is no demand. Coverage misses private buying conversations and may miss local terms, lots or later corrections.

Open the latest notice and the buyer's portal. Check amendments, response time and time zone, qualification and language requirements, references, supplier access and any restrictions on subcontracting. Treat a full replacement, payment or turnstile project as a possible partnership until the team has relevant evidence. Use the specified procurement channel for authorized submissions. Never add public buyers to the inbound lead counts or mailing list.

## Connect real signals

Each feed is optional. A missing feed stays unknown. The report uses 28 inclusive Pacific dates ending four days ago. `node tools/liftag-dev/run.mjs --window` prints the exact `startDate` and `endDate`. Refresh previous exports when the window changes. Never send a token, a member record, an email body or a raw search term to an agent or a public report.

| Option | Data used |
| --- | --- |
| `--inbox` | Reads the [private sales summary](liftag-dev-inbox.md#feed-confirmed-outcomes-back) through the inbox command. Requires an existing initialized inbox. Counts qualified and won projects by first enquiry date. |
| `--events FILE` | Reads the aggregate export from [umami.sql](../tools/liftag-dev/umami.sql). Counts views, first brief interactions and accepted form submissions. |
| `--search-console` | Reads finalized Google web performance and a separate Google generative search report. Requires a runtime-only OAuth access token with read permission on the property. |
| `--queries FILE`, `--ai FILE`, `--sales FILE` | Accept equivalent private exports instead of connected reports. Use `-` for one JSON stream on standard input. |

**Umami.** Run the SELECT-only export with authorized read-only access to the isolated website analytics database, using an existing PostgreSQL connection profile. The SQL uses the [pinned Umami schema](https://github.com/umami-software/umami/blob/v3.4.1/prisma/schema.prisma). It matches one active `liftag.fit` site, filters to the Dev paths and approved labels, and exports only grouped counts. Leave the proxy and [hosting boundary](../ops/self-hosted/README.md#analytics-and-operations) intact. The website deployment key cannot read this database.

With all three sources configured, this single pass feeds the SQL result directly into the review. Replace the sample PostgreSQL service name with the authorized read-only profile. The SQL returns no document if it cannot identify one site.

```powershell
psql 'service=liftag_analytics_reader' -X -qAt -v ON_ERROR_STOP=1 -f tools/liftag-dev/umami.sql |
  node tools/liftag-dev/run.mjs --workspace $workspace --events - --inbox --search-console --live
```

**Search Console.** A trusted runner can supply `LIFTAG_DEV_GSC_TOKEN` in memory with scope `https://www.googleapis.com/auth/webmasters.readonly`. Use the default `sc-domain:liftag.fit` or set `LIFTAG_DEV_GSC_PROPERTY` to `https://liftag.fit/` for a URL-prefix property. The tool calls only [Search Analytics query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query). Its page filter includes only `/dev`, `/dev/gym-software-guide` and `/dev/gym-api` in both languages. A small EN/SK classifier groups recognized owner queries by page and topic, then discards the text. Review uncertain matches in Search Console. These are top reported rows, so use [the traffic protocol](search-traffic-measurement.md) for sitewide changes.

Google’s [generative search report](https://support.google.com/webmasters/answer/16984139) covers AI Overviews and AI Mode. The second query uses `scope: generativeAi` and only the six Dev URLs grouped by page. It can be unavailable with sparse data. It overlaps web results, so the tool reports it separately. It supplies no evidence about other assistants or whether a particular enquiry came from AI search.

**Private input format.** Each UTF-8 JSON object has exactly `startDate`, `endDate` and `rows`. Empty arrays represent an observed export with no matching groups. Supply a feed only when it was actually collected.

| Feed | Required row fields |
| --- | --- |
| `events` | `locale`, `channel`, `variant`, `views`, `starts`, `sent` |
| `sales` | `locale`, `channel`, `variant`, `qualified`, `won`. Include every win in qualified. |
| `queries` | Search Analytics rows with `keys: [canonicalUrl, query]`, `clicks`, `impressions`, `position` |
| `ai` | Google generative search rows with `keys: [canonicalUrl]`, `clicks`, `impressions` |

Use one row per group with non-negative integer counts. The page determines language for search exports. Event and sales groups use `en` or `sk` and a channel of `linkedin`, `facebook` or `newsletter` paired with `decision`, `member`, `staff`, `sync` or `access`. Unknown campaigns use `unattributed` with `none`. Browsers sending Do Not Track or Global Privacy Control skip analytics and omit campaign credit from the private brief. Query exports may contain private text. Keep them out of Git and prompts. Saved query snapshots contain only aggregated intent groups.

## Decide and record

1. Read each language’s `status`, `task`, `search` and `queue[0]`. On `hold`, address the reported problem first. Five starts without a recorded submission or 20 views without any start trigger a tracking and form review. These are triage thresholds. Test the form with a fixture, never a production submission.
2. The workflow ranks topics within each language by recorded wins, then qualifications, accepted submissions, starts, matched search impressions, clicks and views. Channel evidence breaks ties within a topic. With no signal, treat the first draft as an editorial test. These counts cannot establish causation. A visit to the guide or API page followed by a service visit can produce two `dev_view` events. `dev_brief_start` and `dev_brief_sent` are events too. Privacy controls, script blocking and delayed sales updates can separate these counts.
3. Pick one verified owned channel and check its copy against the proof link. Confirm that the team controls that channel. Use newsletter copy only for subscribers who opted in. Preserve the generated URL. It contains `utm_campaign=liftag_dev`, a fixed source, `organic_social` or `email`, and the variant. The member, staff and access links select an editable `example` and jump to `#brief`. The sync link opens `#sandbox`. Never append a person’s identifier.
4. Obtain approval for the specific copy, channel and time before an external action. A draft, an approval and a scheduled post are separate from a confirmed publication. For video adaptations, follow the workstation’s `liftag-posting-kit/AGENTS.md`. Its reel check requires the actual media and per-channel files. These text drafts are standalone.
5. After verifying publication, add `--used ID` to the same run. Use `--retire ID` to drop a draft permanently. Both take an exact ID from the queue. Repeating the same decision is harmless. Conflicting decisions stop the run. Neither action publishes or cancels anything.

The tool stores decisions in `.reach/receipts.json` and dated aggregate snapshots per feed. It replaces the latest review and refreshes that date’s supplied feeds on each run. Keep receipts across checkouts. Prior edition IDs remain valid in the receipt file and stay out of the current queue. A recorded ID cannot be assigned to new copy. Never add overlapping windows. Compare equal, disjoint periods and remember that a lead may qualify after its first report. Back up this restricted workspace. A stale `write.lock` or `.tmp` requires checking for an active writer and recovering the last confirmed state before retrying.

## Handoff for the next agent

Read the latest successful `.reach/handoff.json` and the [search handoff](liftag-dev-search.md). Address the first unresolved hold or search task, then prepare one campaign decision per language. Use the highest-priority `nextEdition` assignment as a starting point for a new gym example. Check the [service](../new_app/content/dev/service.ts), [guide](../new_app/content/dev/guide.ts) and [sandbox examples](../new_app/content/dev/sandbox/) against both languages. Describe hypothetical builds as examples. Use a proposed gym workflow for the commercial offer and verify any technical claims before publication.

When a new angle is justified, add a bilingual edition in [campaigns.mjs](../tools/liftag-dev/campaigns.mjs) with a fresh stable ID, distinct channel copy, a checked proof page and an existing destination. When removing prior drafts, add their IDs to `archivedIds` for deduplication. Use the same ID for proofreading. The tool stops when the queue is empty. It never silently reposts old copy. The root `pnpm.cmd verify` includes the workflow tests. For a focused change run `node --experimental-strip-types --test tools/liftag-dev/growth.test.mjs tools/liftag-dev/inbox.test.mjs`. Return the evidence, proposed copy, outstanding access needs and observed publication status, excluding private inputs.
