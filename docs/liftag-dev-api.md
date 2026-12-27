# LIFTAG Dev Gym API sandbox

Use the fictional River Club to try two screens before connecting a gym system. A front desk can explain why a pass failed. A class timetable can show the last place or mark a class full. All four examples are public, read-only JSON files. No login, member record, booking system or gate controller is involved.

## Try a request

At `/dev/gym-api#sandbox`, select a scenario to see the JSON, HTTP status and the decision a member or receptionist would see. Switch between cURL and JavaScript to copy the corresponding GET request. The page reads its own origin. Copied code always uses the public host and omits the visitor’s campaign parameters.

Import [openapi.json](../new_app/content/dev/sandbox/openapi.json) into an API client. It includes the full public address so a downloaded copy still works after deployment. For local checks, run `pnpm.cmd dev` from the repository root and override the origin with the one printed by Nuxt. Both site languages share the same paths.

```powershell
$origin = 'http://localhost:3000'
$club = "$origin/dev/sandbox/v1/clubs/river"
Invoke-RestMethod -Uri "$club/passes/day.json"
(Invoke-RestMethod -Uri "$club/classes.json").classes
```

After deployment, try a pass from another club in your own web app. Only the OpenAPI definition and four fixed JSON samples allow cross-origin reads. Use a simple GET without custom headers or credentials. Replace the origin for a local preview.

```js
const response = await fetch('https://liftag.fit/dev/sandbox/v1/clubs/river/passes/uptown.json', {
  credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error'
})
if (!response.ok) throw new Error(`Sample unavailable (${response.status})`)
const result = await response.json()
console.log(result.eligible, result.reason) // false, "wrong_club"
```

## Read the result

Every path below is relative to `/dev/sandbox/v1/clubs/river/`. Use only these fixed paths. Keep personal details, real QR codes and credentials out of requests.

| GET | Result | Suggested screen |
| --- | --- | --- |
| `passes/day.json` | `true`, `valid` | Show that the pass covers River. |
| `passes/expired.json` | `false`, `expired` | Offer a renewal at reception. |
| `passes/uptown.json` | `false`, `wrong_club` | Ask staff to check which locations the pass covers. |
| `classes.json` | Strength has 1 of 12 places left. Mobility has none. | Show the remaining place at 18:00 and mark the 19:00 class full. |

HTTP 200 means the file loaded. Read `eligible` and `reason` for the pass outcome. If a request fails, show that the result is unavailable. The timetable is a fixed snapshot with a UTC offset on each start time. The studio demo updates the booking, staff view and model locally. Taking a spot there leaves the public JSON unchanged.

## Scope a real connection

For a custom gym app, first identify the system that owns passes and reservations. Ask the vendor for API documentation, test access and the club's permissions. Agree how staff handle an unavailable check and which system confirms the last reservation.

QR gate hardware is optional. Before planning a connection, confirm the reader and controller models, the vendor's supported interface and the staff fallback. The sample `eligible` field illustrates a screen state only. Never connect these files to a door or turnstile.

## Maintain the examples

Keep the [scenario list](../new_app/utils/devSandbox.ts), [code examples](../new_app/utils/devApiExample.ts), JSON files and inline OpenAPI examples together. Nitro mounts `content/dev/sandbox` at `/dev/sandbox`. A top-level `public/dev` directory can trigger a directory redirect that conflicts with the canonical `/dev` URL in development. Keep the samples under the dedicated mount and verify both `/dev` and `/dev/` when changing routing.

```powershell
node --experimental-strip-types --test new_app/tests/devSandbox.test.ts new_app/tests/devApiExample.test.ts
```
