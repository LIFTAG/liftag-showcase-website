# New Year 2027 search content

Written 25 December 2026. Covers which searches the new pages answer, how to update them, what to do at launch and how to tell whether it worked.

## Which page answers which search

One page per intent. Before adding a page, check that none of these already covers it. "Chance" is our judgement from looking at who ranked in December 2026, not a volume or ranking figure from a paid tool.

| Search | Page (`/sk` twin exists for all) | Chance |
| --- | --- | --- |
| gym machine names with pictures · stroje vo fitku názvy | `/gym-machine-names` and its body-part pages | High, best in Slovak |
| how to use a leg press, lat pulldown… | `/machines/<slug>` ("How to use" section) | Medium |
| app that shows how to use gym machines | `/journal/app-that-shows-how-to-use-gym-machines` | High |
| FitNotes for iPhone | `/journal/fitnotes-for-iphone` | High |
| tréningový denník PDF, Excel · workout log template | `/tools/workout-log-template` | High in Slovak, medium in English |
| beginner gym workout plan (PDF) · tréningový plán pre začiatočníkov | `/workout-plans/beginner-gym-workout-plan` | Medium |
| full body machine workout | `/workout-plans/full-body-machine-workout` | Medium |
| gym plan for women, for weight loss, 12 weeks, 3 days, dumbbells | `/workout-plans/<slug>` | Medium to low |
| upper lower split, push pull legs | `/workout-plans/<slug>` | Low, crowded |
| workout plan generator | `/tools/workout-plan-generator` | Medium |
| what weight should I start with | `/tools/starting-weight-calculator` | Medium |
| plate calculator, warm-up sets | `/tools/plate-calculator` | Medium |
| first day at the gym, how often to go, getting back after a break | `/journal/...` | Medium |
| New Year's resolution gym statistics, Quitter's Day | `/journal/new-years-resolution-gym-statistics` | Medium; also the page most likely to earn links |
| best gym app for beginners, free workout tracker | `/journal/best-gym-app-for-beginners`, `/journal/best-free-workout-tracker` | Low on its own; needs mentions on other sites |

## Updating

| To change | Edit | Then run in `new_app` |
| --- | --- | --- |
| A machine's text | `content/machineGuide/` | `node --experimental-strip-types scripts/build-downloads.mjs gym-machine` |
| A plan | `content/workoutPlans/` | `node --experimental-strip-types scripts/build-downloads.mjs <slug>` |
| An exercise used by the plans and the generator | `content/training/exercises.ts` | `node --experimental-strip-types scripts/build-downloads.mjs` |
| Machine or exercise photos | the catalog, then `scripts/guide-media.mjs` | the same, then `build-downloads.mjs` |
| The spreadsheet | `scripts/build-log-sheet.py` | `python scripts/build-log-sheet.py` |

`tests/guideContent.test.ts`, `tests/planGenerator.test.ts` and `tests/gymTools.test.ts` catch missing translations, broken references and unsafe generated plans.

Change `updated` on a page only when its content really changed. In January 2028 the statistics page needs a new Quitter's Day date and a fresh look at the sources.

## Launch

1. Merge. That deploys and submits the changed URLs to IndexNow (Bing, Seznam, Yandex).
2. Export the Search Console baseline for the 28 days before the deployment. Search Console keeps past months, so this works after merging too. See [search-traffic-measurement.md](search-traffic-measurement.md).
3. In Search Console, resubmit `sitemap.xml` and request indexing for: `/gym-machine-names`, `/sk/gym-machine-names`, `/workout-plans/beginner-gym-workout-plan`, `/sk/workout-plans/beginner-gym-workout-plan`, `/tools/workout-log-template`, `/sk/tools/workout-log-template`, `/tools/workout-plan-generator`, `/journal/fitnotes-for-iphone`, `/journal/app-that-shows-how-to-use-gym-machines`, `/journal/new-years-resolution-gym-statistics`.
4. In Bing Webmaster Tools, add the site. "Import from Google Search Console" is the quickest way. If it asks for a meta tag, put the code in the repository variable `NUXT_PUBLIC_BING_SITE_VERIFICATION` and redeploy.

## Measuring

Look once a week in Search Console, **Pages** filtered by `gym-machine-names`, `workout-plans`, `tools` and `journal`:

- **Not indexed after two weeks:** request indexing again and add internal links.
- **Impressions but an average position of 8 to 20:** the page is close. Improve the opening answer and add links to it.
- **Good position but few clicks:** rewrite the title and description.
- **Queries we did not plan for:** add a section to the page that already gets them.

## Getting mentioned elsewhere

New pages on a small domain rise slowly without links. AI assistants also lean on lists written by others. In order of effort against return:

1. **AlternativeTo:** list LIFTAG and suggest it as an alternative to FitNotes, Strong and Hevy.
2. **Slovak and Czech lists:** gamesquad.sk (najlepšie aplikácie na cvičenie zadarmo), loudavymkrokem.cz, tahaj.sk.
3. **English lists:** garagegymreviews.com, bodymusclematters.com, hip2save.com, zapier.com, fortune.com.
4. **Partner gyms:** ask each one to link to its LIFTAG page and to `/sk/gym-machine-names` for new members.
5. **Journalists writing about resolutions in the first two weeks of January:** offer the statistics page.

Always write as LIFTAG and say so. No invented reviews, no posts pretending to be a user, no paid links without `rel="sponsored"`. On Reddit, follow each community's self-promotion rules and answer the question before naming the app.

### Draft: list author

> Subject: A free app for your workout app list
>
> Hi, I'm from LIFTAG, a free workout tracker for iPhone and Android. Your list covers apps for logging sets. Ours adds one thing: in partner gyms, scanning the QR code on a machine opens that exercise. Tracking has no routine limit and no ads.
>
> If you update the list, would you try it? I can answer questions or send screenshots. What it does and what it costs: https://liftag.fit/pricing

### Draft: partner gym (Slovak)

> Dobrý deň, pre nových členov, ktorí prídu v januári, máme na webe prehľad strojov s fotkami a návodom, ako si ich nastaviť: https://liftag.fit/sk/gym-machine-names. Nájdete tam aj PDF na vytlačenie. Môžete ho pokojne vyvesiť alebo naň odkázať zo svojho webu.

### Draft: journalist

> Subject: "80% quit the gym by February" has no source
>
> We tried to trace the most quoted resolution numbers to their origin and several have none. The figures that do have a study behind them are here, with links: https://liftag.fit/journal/new-years-resolution-gym-statistics. Free to use; please cite the original studies.
