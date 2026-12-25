#!/usr/bin/env node
/**
 * Builds the printable PDFs in `public/downloads/` from the same data the pages
 * use: one per workout plan, the gym machine list and the blank workout log,
 * each in English and Slovak. Rerun after changing a plan, a machine or a photo:
 *
 *   node --experimental-strip-types scripts/build-downloads.mjs [name-filter]
 *
 * The spreadsheet next to them comes from `scripts/build-log-sheet.py`.
 */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { machineMainData, machinePartData, planPageData } from '../utils/guideData.ts'
import { MACHINE_PARTS } from '../utils/machineGuide.ts'
import { WORKOUT_PLANS } from '../utils/workoutPlans.ts'

const PUBLIC = new URL('../public/', import.meta.url)
const OUT = fileURLToPath(new URL('downloads/', PUBLIC))
const filter = process.argv[2] ?? ''
const asset = path => new URL(path.replace(/^\//, ''), PUBLIC).href
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

const COPY = {
  en: {
    exercise: 'Exercise', sets: 'Sets × reps', rest: 'Rest', swap: 'If it is taken', week: 'Week', weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    fill: 'Write the weight and reps of your last set in the week columns.', progress: 'Week by week',
    more: 'Technique, photos and swaps:', machinesTitle: 'Gym machine names, with pictures', machinesLead: 'Find the photo that looks like the machine in front of you.',
    machinesMore: 'How to set up each machine:', trains: 'Trains', multi: 'Stations for the whole body',
    logTitle: 'Workout log', date: 'Date', workout: 'Workout', bodyweight: 'Body weight', set: 'Set', note: 'Seat, note', weightReps: 'weight × reps', app: 'Free workout log for iPhone and Android',
    doctor: 'General information for healthy adults. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
  },
  sk: {
    exercise: 'Cvik', sets: 'Série × opak.', rest: 'Prestávka', swap: 'Keď je obsadené', week: 'Týž.', weekdays: ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'],
    fill: 'Do stĺpcov s týždňami si zapíš váhu a opakovania z poslednej série.', progress: 'Týždeň po týždni',
    more: 'Technika, fotky a náhrady:', machinesTitle: 'Stroje vo fitku: názvy a obrázky', machinesLead: 'Nájdi fotku, ktorá sa podobá na stroj pred tebou.',
    machinesMore: 'Ako si každý stroj nastaviť:', trains: 'Precvičuje', multi: 'Stanovištia na celé telo',
    logTitle: 'Tréningový denník', date: 'Dátum', workout: 'Tréning', bodyweight: 'Hmotnosť', set: 'Séria', note: 'Sedadlo, poznámka', weightReps: 'váha × opak.', app: 'Bezplatný tréningový denník pre iPhone a Android',
    doctor: 'Všeobecné informácie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo látkovej premeny, bolesť na hrudi či závraty, si tehotná alebo sa zotavuješ po úraze či operácii, poraď sa najprv s lekárom.',
  },
}

const font = (family, file, weight) => ['latin', 'latin-ext'].map(subset => `@font-face { font-family: '${family}'; src: url('${asset(`assets/fonts/${file}-${subset}.woff2`)}') format('woff2'); font-weight: ${weight}; unicode-range: ${subset === 'latin' ? 'U+0000-00FF, U+2013-2014, U+2018-201D, U+2022, U+00D7' : 'U+0100-024F, U+201E'}; }`).join('\n')

function page(lang, title, body, css = '') {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(title)} | LIFTAG</title><style>
${font('Inter', 'inter', '100 900')}
${font('Space Grotesk', 'space-grotesk', '300 700')}
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; color: #111; background: #fff; font: 400 9pt/1.4 'Inter', sans-serif; }
h1, h2 { margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 600; letter-spacing: -.02em; }
h1 { font-size: 21pt; line-height: 1.12; text-wrap: balance; }
h2 { font-size: 13pt; line-height: 1.2; }
p { margin: 0; }
a { color: inherit; }
header { display: flex; justify-content: space-between; gap: 10mm; padding-bottom: 4mm; border-bottom: .6mm solid #111; }
.brand { flex-shrink: 0; font: 700 11pt 'Space Grotesk', sans-serif; text-align: right; }
.brand small { display: block; font: 400 7.5pt 'Inter', sans-serif; }
.small { color: #444; font-size: 8pt; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 1.7mm 2mm 1.7mm 0; border-bottom: .2mm solid #bbb; text-align: left; vertical-align: middle; font-weight: 400; }
thead th { color: #444; font-size: 7.5pt; }
${css}
</style></head><body>${body}</body></html>`
}

const header = (title, lead, right) => `<header><div><h1>${esc(title)}</h1><p style="margin-top:1.5mm;max-width:130mm">${esc(lead)}</p></div><p class="brand">LIFTAG<small>${right}</small></p></header>`

function planHtml(plan, lang) {
  const c = COPY[lang]
  const weeks = Math.min(plan.weeks ?? 4, 4)
  const url = `https://liftag.fit${lang === 'sk' ? '/sk' : ''}${plan.path}`
  const days = plan.days.map(day => `<section class="day"><h2>${esc(day.name)} <span>${esc(day.focus)}</span></h2><table>
<thead><tr><th style="width:25%">${c.exercise}</th><th style="width:12%">${c.sets}</th><th style="width:8%">${c.rest}</th><th>${c.swap}</th>${Array.from({ length: weeks }, (_, i) => `<th class="log">${c.week} ${plan.days.length > 4 && day.id.includes('weeks-5') ? i + 5 : i + 1}</th>`).join('')}</tr></thead>
<tbody>${day.slots.map(slot => `<tr><th><b>${esc(slot.name)}</b></th><td class="nowrap">${esc(slot.dose)}</td><td class="nowrap">${esc(slot.rest)}</td><td class="small">${slot.swaps.map(swap => esc(swap.name)).join('<br>') || '–'}</td>${'<td class="log"></td>'.repeat(weeks)}</tr>`).join('')}</tbody></table>${day.note ? `<p class="small" style="margin-top:1.5mm">${esc(day.note)}</p>` : ''}</section>`).join('')
  const phases = plan.phases.map(phase => `<div class="phase"><b>${esc(phase.label)}</b><p><b>${esc(phase.title)}.</b> ${esc(phase.body)}</p></div>`).join('')
  return page(lang, plan.h1, `${header(plan.h1, plan.summary, 'liftag.fit')}
<div class="week">${plan.schedule.map((day, index) => `<div><small>${c.weekdays[index]}</small>${esc(day)}</div>`).join('')}</div>
<p class="small">${c.fill}</p>${days}
<section class="phases"><h2>${c.progress}</h2>${phases}</section>
<p class="small foot">${c.more} <a href="${url}">${url.replace('https://', '')}</a><br>${c.doctor}</p>`, `
.week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1.5mm; margin: 4mm 0 3mm; }
.week div { padding: 1.5mm 2mm; border: .2mm solid #999; border-radius: 1mm; font-size: 8.5pt; }
.week small { display: block; color: #555; font-size: 7pt; }
.day { margin-top: 5mm; break-inside: avoid; }
.day h2 { margin-bottom: 1.5mm; }
.day h2 span { margin-left: 1.5mm; color: #444; font: 400 8.5pt 'Inter', sans-serif; letter-spacing: 0; }
.nowrap { white-space: nowrap; }
.log { width: 8%; border-left: .2mm solid #bbb; padding-left: 1.5mm; }
td.log { height: 8.5mm; }
.phases { margin-top: 7mm; }
.phases h2 { margin-bottom: 1mm; }
.phase { display: grid; grid-template-columns: 28mm 1fr; gap: 3mm; padding: 2mm 0; border-bottom: .2mm solid #bbb; font-size: 8.5pt; break-inside: avoid; }
.foot { margin-top: 5mm; break-inside: avoid; }`)
}

/** Brighter JPEG copies: a CSS filter would make Chromium store every photo uncompressed. */
async function printPhotos(directory) {
  const guide = machineMainData('en')
  const machines = [...guide.parts.flatMap(part => part.machines), ...guide.multi]
  await Promise.all(machines.map(async ({ slug, photo }) => {
    const source = fileURLToPath(asset(photo.replace('-960.', '-480.')))
    await sharp(source).linear(1.7, 10).jpeg({ quality: 72 }).toFile(join(directory, `${slug}.jpg`))
  }))
}

function machinesHtml(lang) {
  const c = COPY[lang]
  const guide = machineMainData(lang)
  const url = `https://liftag.fit${lang === 'sk' ? '/sk' : ''}/gym-machine-names`
  const card = machine => `<figure><img src="${machine.slug}.jpg"><figcaption><b>${esc(machine.name)}</b>${esc(machine.muscles)}</figcaption></figure>`
  const groups = [
    ...MACHINE_PARTS.map(part => ({ label: machinePartData(part, lang).label, machines: guide.parts.find(item => item.part === part).machines })),
    { label: c.multi, machines: guide.multi },
  ]
  return page(lang, c.machinesTitle, `${header(c.machinesTitle, c.machinesLead, 'liftag.fit')}
${groups.map(group => `<section><h2>${esc(group.label)}</h2><div class="grid">${group.machines.map(card).join('')}</div></section>`).join('')}
<p class="small" style="margin-top:5mm">${c.machinesMore} <a href="${url}">${url.replace('https://', '')}</a></p>`, `
section { margin-top: 5mm; }
h2 { margin-bottom: 2mm; break-after: avoid; }
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm 3mm; }
figure { margin: 0; break-inside: avoid; }
img { display: block; width: 100%; aspect-ratio: 16 / 9; border-radius: 1mm; object-fit: cover; background: #222; }
figcaption { margin-top: 1mm; color: #444; font-size: 7.3pt; line-height: 1.3; }
figcaption b { display: block; color: #111; font-size: 8.3pt; }`)
}

function logHtml(lang) {
  const c = COPY[lang]
  const sets = [1, 2, 3, 4, 5]
  return page(lang, c.logTitle, `<header><h1>${c.logTitle}</h1><div class="fields"><p>${c.date}</p><p>${c.workout}</p><p>${c.bodyweight}</p></div><p class="brand">LIFTAG<small>liftag.fit</small></p></header>
<table><thead><tr><th style="width:23%">${c.exercise}</th>${sets.map(set => `<th><b>${c.set} ${set}</b><br>${c.weightReps}</th>`).join('')}<th style="width:19%">${c.note}</th></tr></thead>
<tbody>${`<tr>${'<td></td>'.repeat(7)}</tr>`.repeat(14)}</tbody></table>
<p class="small" style="margin-top:3mm">${c.app}: liftag.fit</p>`, `
header { align-items: end; }
.fields { display: grid; grid-template-columns: 1fr 1.6fr 1fr; flex: 1; gap: 8mm; padding-bottom: 1mm; }
.fields p { padding-bottom: 1mm; border-bottom: .2mm solid #888; color: #444; font-size: 8pt; }
table { margin-top: 3mm; border: .2mm solid #888; }
th, td { padding: 1.6mm 2mm; border: .2mm solid #999; }
thead b { color: #111; font-size: 8.5pt; }
tbody td { height: 11mm; }`)
}

const jobs = ['en', 'sk'].flatMap(lang => [
  ...WORKOUT_PLANS.map(plan => ({ name: `${plan.slug}-${lang}`, html: () => planHtml(planPageData(plan.slug, lang), lang), margin: '12mm' })),
  { name: `gym-machine-names-${lang}`, html: () => machinesHtml(lang), margin: '12mm' },
  { name: `workout-log-${lang}`, html: () => logHtml(lang), margin: '10mm', landscape: true, preview: true },
]).filter(job => job.name.includes(filter))

await mkdir(OUT, { recursive: true })
const temp = await mkdtemp(join(tmpdir(), 'liftag-pdf-'))
await printPhotos(temp)
const browser = await chromium.launch()
try {
  const tab = await browser.newPage()
  for (const job of jobs) {
    const file = join(temp, `${job.name}.html`)
    await writeFile(file, job.html())
    await tab.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' })
    await tab.evaluate(() => document.fonts.ready)
    const { margin, landscape = false } = job
    await tab.pdf({ path: join(OUT, `${job.name}.pdf`), format: 'A4', landscape, margin: { top: margin, bottom: margin, left: margin, right: margin }, printBackground: true, tagged: true })
    if (job.preview) {
      await tab.setViewportSize({ width: 1123, height: 794 })
      await tab.addStyleTag({ content: `body { padding: ${margin}; }` })
      await writeFile(join(OUT, `${job.name}.webp`), await sharp(await tab.screenshot({ scale: 'css' })).resize(900, 636).webp({ quality: 82 }).toBuffer())
    }
    console.log(job.name)
  }
}
finally {
  await browser.close()
  await rm(temp, { recursive: true, force: true })
}
