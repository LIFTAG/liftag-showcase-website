// An offline, private view of the same handoff used by the next agent.
// No mailbox contents, third-party scripts, pixels, cookies or publishing actions.
import { lstatSync } from 'node:fs'
import { join } from 'node:path'
import { actionLabels } from './owners.mjs'

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const file = (dir, path) => lstatSync(join(dir, path), { throwIfNoEntry: false })?.isFile()
const topics = { decision: 'Buy or build', member: 'Member app', staff: 'Gym SaaS', sync: 'Gym API', access: 'Entry & IoT' }
const channels = { linkedin: 'LinkedIn', facebook: 'Facebook', newsletter: 'Newsletter' }
const metrics = { impressions: 'Impressions', clicks: 'Search clicks', views: 'Page views', starts: 'Brief starts', sent: 'Submitted', qualified: 'Qualified', won: 'Won' }

function portfolio(item, workspace) {
  const film = `creative/${item.locale}-studio.mp4`
  const offer = `offer/liftag-dev-${item.locale}.pdf`
  const materials = [
    file(workspace, 'river-club.html') && `<a href="../river-club.html#${item.locale}">Try River Club offline ↗</a>`,
    file(workspace, film) && `<a href="../${film}">Play launch film ↗</a>`,
    file(workspace, offer) && `<a href="../${offer}">View one-page offer ↗</a>`,
  ].filter(Boolean)
  const figures = Object.entries(metrics).map(([key, title]) =>
    `<div><dt>${title}</dt><dd>${item.summary[key] ?? '—'}</dd></div>`).join('')
  const drafts = item.queue.map((draft, i) => {
    const artwork = file(workspace, draft.artwork)
      ? `<a class="poster" href="../${draft.artwork}"><img loading="lazy" src="../${draft.artwork}" width="1080" height="1350" alt="Open ${topics[draft.variant]} artwork"></a>`
      : '<div class="blank">Render the campaign artwork to preview it here.</div>'
    return `<article data-draft="${i}" ${i ? 'hidden' : ''}><div>${artwork}</div><div>
      <p class="label">${channels[draft.channel]} · ${topics[draft.variant]}</p>
      ${draft.subject ? `<h3>${escape(draft.subject)}</h3>` : ''}
      <p class="copy" lang="${item.locale}">${escape(draft.text)}</p>
      <div class="links"><a href="${escape(draft.proof)}">Check source ↗</a>
      ${draft.channel === 'newsletter' ? '<span>Opt-in audience only</span>' : ''}</div>
      <code>${escape(draft.id)}</code></div></article>`
  }).join('')
  const picker = `<label>Draft <select>${item.queue.map((d, i) =>
    `<option value="${i}">${i + 1} · ${topics[d.variant]} / ${channels[d.channel]}</option>`).join('')}</select></label>`
  return `<section data-language="${item.locale}" ${item.locale === 'sk' ? 'hidden' : ''}>
    <p class="label">${item.status.toUpperCase()} · ${item.queue.length} drafts left</p>
    <h2>${escape(item.task)}</h2>
    <dl>${figures}</dl>
    <p class="note">— means no feed. Search counts reflect matched queries. Form acceptance and sales are separate events.</p>
    ${materials.length ? `<div class="links">${materials.join('')}</div>` : ''}
    <div class="queue"><h2>Campaigns</h2>${item.queue.length ? picker : ''}</div>
    ${drafts || `<p>${escape(item.nextEdition.assignment)}</p>`}
    <details><summary>Why this topic and what to check next</summary><p>${escape(item.rationale)}</p>
    <p>${escape(item.search)}</p><p>${item.aiPages === null ? 'No Google generative search feed.' :
      item.aiPages.map(row => `${escape(row.path)} · ${row.impressions} impressions · ${row.clicks} clicks`).join('<br>') || 'No matching generative search pages.'}</p>
    <p>Next edition · ${escape(item.nextEdition.assignment)}</p></details>
    </section>`
}

function research(report) {
  const owners = report.owners?.accounts ?? []
  const market = report.market
  const tenders = market?.status === 'checked' ? market.candidates : []
  return `<section id="research">
    <p class="label">Private research · outside the sales count</p>
    <h2>Gym operators</h2>
    ${owners.map(row => `<details><summary>${escape(row.operator)}<span>${topics[row.variant]}</span></summary>
      <p>${escape(row.observation)}</p>
      <p><b>${actionLabels[row.action]}</b> · ${row.reviewOn}</p>
      ${row.action === 'recheck' ? '' : `<p class="question">${escape(row.question)}</p>`}
      <a href="${escape(row.source)}">Source checked ${row.checked} ↗</a></details>`).join('') || '<p>No active operator research in this run.</p>'}
    <h2>Public procurement</h2>
    <p>${market?.status === 'checked' ? `${market.examined} notices screened · ${tenders.length} for review. Check eligibility and amendments with the buyer.` :
      market ? 'Search incomplete. Retry before using notice data.' : 'No notice search in this run.'}</p>
    ${tenders.map(row => `<p><a href="${escape(row.source)}">TED ${escape(row.id)} ↗</a> · ${escape(row.country)} · Earliest listed date ${escape(row.deadline)} · ${escape(row.topics.join(', '))}</p>`).join('')}
  </section>`
}

const css = `
*{box-sizing:border-box}body{margin:0;background:#101210;color:#f7f8f2;font:16px/1.53 "Segoe UI",sans-serif;--lime:#cf0;--line:#393c37;--muted:#b7bcb2}
main{width:min(1120px,91vw);margin:auto;padding:32px 0 74px}header,.queue,.links,nav{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
header{padding-bottom:24px;border-bottom:1px solid var(--line);justify-content:space-between}
nav{gap:7px}.brand{font-size:22px;letter-spacing:-.05em}.brand span,a,.label,dd{color:var(--lime)}
a{font-weight:600;text-underline-offset:.22em}.note,code{color:var(--muted);font-size:.87rem}
h1,h2,h3,p,dl,dd{margin:0}h1{font-size:clamp(2.5rem,5vw,4.7rem);line-height:1.04;letter-spacing:-.06em;margin:28px 0 18px;font-weight:650}
h2{font-size:clamp(1.45rem,2.4vw,2.05rem);font-weight:600;letter-spacing:-.04em;line-height:1.24;margin:14px 0 20px;max-width:48ch}
.label{font:600 .8rem/1.6 Consolas,monospace;text-transform:uppercase;letter-spacing:.07em;margin-bottom:12px}
button,select{font:inherit;font-weight:600;cursor:pointer;background:transparent;color:inherit;padding:9px 16px;border:1px solid #676c63;border-radius:28px}
button[aria-pressed=true]{background:var(--lime);border-color:var(--lime);color:#101210}button:hover,select:hover{border-color:var(--lime)}select{max-width:100%;margin-left:8px;background:#171916;border-radius:8px}
:focus-visible{outline:2px solid #e6ff80;outline-offset:4px}section{margin-top:42px}
dl{display:grid;grid-template-columns:repeat(7,1fr);padding-block:20px;gap:14px;border-block:1px solid var(--line)}
dt{color:var(--muted);font-size:.89rem}dd{font-size:1.8rem;letter-spacing:-.05em;font-weight:600}
.note{margin:10px 0 18px}.queue{margin:38px 0 18px}.queue h2{margin:0 auto 0 0}.queue a{margin-left:6px}
article{display:grid;grid-template-columns:minmax(0,37%) minmax(0,1fr);gap:clamp(20px,4vw,60px);padding:clamp(20px,3vw,38px);background:#1b1e1a;border-radius:14px;margin-bottom:25px}
.poster{display:block}.poster img{display:block;width:100%;height:auto;border-radius:5px}.blank{padding:30px;border:1px dashed #73796f;color:var(--muted)}
.copy{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6;font-size:1.08rem;margin:14px 0 24px;user-select:all}
code{display:block;margin-top:22px;overflow-wrap:anywhere}
details{padding:16px 0;border-bottom:1px solid var(--line)}summary{font-size:1.08rem;font-weight:600;cursor:pointer;letter-spacing:-.01em}
summary span{float:right;color:var(--muted);font-size:.9rem;font-weight:400}details p{max-width:74ch;margin:12px 0}
#research{padding-top:12px}#research h2:not(:first-of-type){margin-top:48px}#research>p{margin-top:10px}.question{font-size:1.12rem;border-left:3px solid var(--lime);padding-left:16px}
footer{padding-top:26px;margin-top:38px;border-top:1px solid var(--line)}
[hidden]{display:none!important}
@media(max-width:760px){dl{grid-template-columns:repeat(3,1fr)}article{grid-template-columns:minmax(0,1fr)}.poster{max-width:310px;margin:auto}.queue{align-items:flex-start;flex-direction:column}select{margin:6px 0 0;display:block}header{gap:18px}}
`

export function desk(report, workspace) {
  const passed = report.checks?.filter(row => row.status === 'ok').length
  const holding = report.work.some(row => row.status === 'hold')
  const title = holding ? 'Distribution on hold' : !report.checks ? 'Live check needed' : 'Ready for review'
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src file:; base-uri 'none'; form-action 'none'">
  <meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer">
  <title>Campaign review · LIFTAG Dev</title><style>${css}</style></head>
  <body><main>
  <header><b class="brand">LIFTAG <span>DEV</span> / Campaign review</b>
  <a href="#research">Operator research ↓</a>
  <nav aria-label="Campaign language"><button data-lang="en" aria-pressed="true">English</button>
  <button data-lang="sk" aria-pressed="false">Slovak</button></nav></header>
  <h1>${title}</h1>
  <p>Private drafts · No sending or publishing. Each external action needs approval.</p>
  <p class="note">Generated ${report.generatedAt.slice(0,16).replace('T', ' ')} UTC · Metrics from ${report.startDate} through ${report.endDate} Pacific time.</p>
  ${report.checks ? `<details><summary>${passed} of ${report.checks.length} release checks passed</summary>
  ${report.checks.map(row => `<code>${escape(row.path)} · ${escape(row.status)}</code>`).join('')}</details>` : ''}
  ${report.work.map(item => portfolio(item, workspace)).join('')}
  ${research(report)}
  <footer class="links"><a href="review.md">Review notes</a><a href="handoff.json">Agent handoff</a>
  <span class="note">Record confirmed publication or retirement by draft ID in the workflow.</span></footer>
  </main>
  <script>
  const buttons = document.querySelectorAll('button[data-lang]')
  const panels = document.querySelectorAll('section[data-language]')
  for (const button of buttons) button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
    panels.forEach(panel => panel.hidden = panel.dataset.language !== button.dataset.lang)
  })
  for (const panel of panels) {
    const select = panel.querySelector('select')
    select?.addEventListener('change', () => {
      panel.querySelectorAll('[data-draft]').forEach(card => card.hidden = card.dataset.draft !== select.value)
    })
  }
  </script></body></html>`
}
