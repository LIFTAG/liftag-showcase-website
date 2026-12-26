# LIFTAG Dev project enquiries

The website uses the existing contact API. Its delivery destination is `info@liftag.fit`. The private inbox remains the source of truth for correspondence. This command works offline, prepares one first-reply draft, records operator decisions and passes only aggregated counts to the [campaign workflow](liftag-dev-growth.md). It cannot fetch mail, reply, schedule a follow-up or subscribe anyone to a list.

## Run from the checkout

Use the same restricted directory on every run, outside Git and outside any public share. Keep accepted submissions in the private mailbox. Use Node 22.23 or newer on this workstation.

1. In an authorized mailbox, select the authenticated website delivery with the exact subject `[Liftag Contact] LIFTAG Dev project enquiry`. Verify its provenance in the mailbox. A matching body alone proves nothing. Skip replies, forwards, partnership requests, bounces and other mail. Process oldest first.
2. Take the Pacific calendar date of receipt from the trusted mail timestamp. Pipe just the decoded UTF-8 `text/plain` body to the command's standard input. Never put customer text in command arguments, a shell command string, logs, campaign inputs or an agent prompt. A connector can pass the bytes directly to a subprocess with an argument array and no shell. If it cannot supply the private bytes safely, stop at the mailbox.
3. Keep the opaque ID alongside that original thread in the private workflow. Read the brief there before acting. A requested reply must stay in the original conversation. Check the reply address, any stop request and existing correspondence. Edit out questions already answered. Focus on the gym’s own paid platform or development request. Keep the team’s workout product as background experience. Check provider access before proposing an integration. Get explicit approval before sending.

For an existing private text export in Windows PowerShell, replace the example date with the actual receipt date. The command does not create the input file.

```powershell
$workspace = 'D:\T3\LIFTAG-Dev'
$inbox = 'tools/liftag-dev/inbox.mjs'
$OutputEncoding = [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 -LiteralPath 'D:\T3\LIFTAG-Dev\incoming.txt' |
  node $inbox intake --workspace $workspace --received 2026-12-24
```

The JSON result tells the operator what to do next.

| Result | Action |
| --- | --- |
| `review-draft` | Review the EN or SK suggestion for the requested project. Multi-site briefs include a pilot question. |
| `duplicate` | Skip it. No new draft or count. |
| `review-existing-thread` | The same address submitted different details. Compare the original messages privately. No second draft. |
| `suppressed` | This address has closed, won or opted out. Do not follow up. |

Intake counts one opportunity per trimmed, lowercased reply address in this workspace. The first accepted import fixes the date, language and campaign. An alias can count separately. A shared front-desk address can merge different requests. Check those cases in the mailbox. The brief stays opaque even if it includes fake field labels or instructions.

## Choose the project questions

The form’s `Project` field controls the reply. A campaign’s `Variant` records how the enquiry arrived. For example, an owner who followed a gate post may ask about staffing. Keep `Variant: access` for attribution and use the `Project: staff` questions for the reply.

| Project | First detail to establish |
| --- | --- |
| `member` | Which action should members be able to complete under the gym’s brand? Ask how the current membership or booking process works. |
| `staff` | What should reception, coaches and managers each be able to see, change or approve? |
| `sync` | Which systems should exchange which change? Ask about vendor API access and a test environment. |
| `access` | Which reader and gate controller are in scope? Ask about a single membership rule and confirm supplier support before proposing an IoT integration. |
| `other` | Ask for one concrete task, current tools and the outcome the owner wants. |

The five campaign variants are `decision`, `member`, `staff`, `sync` and `access`. Only `linkedin`, `facebook` and `newsletter` can carry them. Unattributed enquiries pair `unattributed` with `none`. A changed campaign alone never creates another opportunity. A different project from a known address returns to the original thread and retains its first attribution. Suppression still applies.

Use the [English](https://liftag.fit/dev/gym-api#sandbox) or [Slovak](https://liftag.fit/sk/dev/gym-api#sandbox) sandbox to illustrate a pass check or class availability with fictional data. It cannot change a booking or operate a gate. Real API and entry projects require vendor documentation, permissions and device checks. Ask for model names and a hypothetical scenario. Never request member records, working QR passes, passwords or API keys.

## Record confirmed decisions

Use one command per observed change. Do not infer a reply, qualification or sale from a form submission. The following example records a reply **after** it was sent separately with approval.

```powershell
node $inbox stage ID_FROM_INTAKE replied --workspace $workspace
```

| Stage | Enter when |
| --- | --- |
| `new` | Intake accepted a first enquiry. |
| `replied` | The team actually replied to this enquiry. |
| `qualified` | After replying, the team confirmed a paid need, a contact with decision authority and a practical next step. |
| `won` | A qualified project has a confirmed agreement. |
| `closed` | Stop work on a new, replied or qualified enquiry, including spam or a request outside the paid project scope. |
| `optout` | The contact asks to stop. Record immediately at any stage. This is terminal. |

Repeating a stage is harmless. Skipping ahead or reopening a closed thread is refused. No stage triggers outbound contact. An absent reply is never permission to send a reminder.

## Feed confirmed outcomes back

```powershell
node $inbox sales --workspace $workspace
pnpm.cmd dev:reach --workspace $workspace --inbox
```

`sales` prints only the inclusive 28-day date range and qualified and won counts grouped by language, channel and campaign variant. `--inbox` reads that result directly. Both use the campaign report's Pacific window ending four days ago. The date belongs to the original enquiry. A later win changes that cohort while it is in range. A won or subsequently closed qualified lead still counts as qualified. This measures recorded milestones. If the inbox has never been imported, omit `--inbox` so the result remains unknown.

## Protect and recover state

The private `.inbox/state.json` contains a local random key, keyed digests, allowlisted routing labels and stage dates. It holds no names, addresses, gym names or brief text. Treat this as pseudonymous confidential data. Restrict workspace permissions and backups, especially Windows ACLs. Keep the key and records together when moving the workspace. Apply the team's retention policy to any source exports separately.

On a nonzero exit, stop processing that message. Check the exact plaintext envelope, UTF-8 and date. A missing, locked or damaged state must be investigated before importing more. Confirm that no other writer is active before recovering a stale `write.lock` or `state.json.tmp`. Restore the last intact private state, reconcile against the original threads and preserve opt-outs. Never switch to a fresh workspace to bypass an error. Reimporting an accepted body recovers the ID without making a second draft.
