// Produce link cards and optional campaign artwork from the site's local assets.
// No running site, remote fonts, network fetch, or publishing credentials needed.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { workspacePath } from '../../tools/liftag-dev/workspace.mjs'
import { locales, variants } from '../../tools/liftag-dev/campaigns.mjs'
import { screenLayout } from './dev-screens.mjs'

const { values } = parseArgs({ options: { social: { type: 'boolean' }, workspace: { type: 'string' } } })
if (!values.social && !values.workspace) throw new Error('Choose --social for site cards or --workspace <absolute path> for campaign artwork.')
const out = values.workspace && workspacePath(join(workspacePath(values.workspace), 'creative'))
const root = fileURLToPath(new URL('../public/', import.meta.url))

// An open graph card has a three-line headline. Campaign artwork carries
// its subject at the foot, independently of the caption picked in the desk.
const copy = {
  en: {
    social: ['Custom', 'software for', 'your gym.'],
    guide: ['Gym software.', 'Buy, connect', 'or build?'],
    api: ['Gym API.', 'Will my pass', 'work here?'],
    decision: ['Does your gym need', 'custom software?', 'Buyer’s guide'],
    member: ['One spot left.', 'Who gets it?', 'Member apps'],
    staff: ['One frozen pass.', 'Every club.', 'Gym management SaaS'],
    sync: ['Can they train', 'at both clubs?', 'Gym API'],
    access: ['From phone', 'to turnstile.', 'Access control & IoT'],
  },
  sk: {
    social: ['Softvér', 'na mieru pre', 'vaše fitko.'],
    guide: ['Softvér pre fitká.', 'Kúpiť, prepojiť', 'či vyvinúť?'],
    api: ['API pre fitká.', 'Platí mi tu', 'permanentka?'],
    decision: ['Potrebuje vaše fitko', 'softvér na mieru?', 'Sprievodca výberom'],
    member: ['Posledné miesto.', 'Kto ho získa?', 'Aplikácie pre členov'],
    staff: ['Jedno prerušenie.', 'Všetky pobočky.', 'Systém pre fitká'],
    sync: ['Platí vstup', 'v oboch fitkách?', 'API pre fitká'],
    access: ['Z mobilu', 'cez turniket.', 'Vstupné systémy a IoT'],
  },
}

const files = {
  social: 'river-club', guide: 'club-floor-detail', api: 'club-entry-detail',
  decision: 'overhead', member: 'club-studio-detail', staff: 'club-desk-detail',
  sync: 'river-club', access: 'club-entry-detail',
}
const siteCss = await readFile(new URL('../assets/css/main.css', import.meta.url), 'utf8')
const studio = await readFile(new URL('../assets/css/dev.css', import.meta.url), 'utf8')
const fonts = (siteCss + studio).match(/@font-face\s*{[^}]+}/g)
  .filter(font => /Archivo|Inter|JetBrains Mono|Big Shoulders/.test(font)).join('\n')
const mark = (await readFile(new URL('../components/dev/DevWordmark.vue', import.meta.url), 'utf8')).match(/<svg[\s\S]+?<\/svg>/)[0]
const css = `
${fonts}
*{box-sizing:border-box}
body{margin:0;background:#0b0e0c;color:#f6f7f4;--lime:#ccff00;font-family:Archivo,sans-serif;overflow:hidden}
main{width:100vw;height:100vh;overflow:hidden;position:relative;isolation:isolate}
figure{margin:0;position:absolute;inset:0 0 0 auto;z-index:-1;width:61%;mask-image:linear-gradient(90deg,transparent 6%,#111 60%)}
figure img{height:100%;width:100%;object-fit:cover}
.social figure{width:58.5%;inset:0 -.5% 0 auto;mask-image:none}
.social figure img,.sync figure img{object-fit:contain;filter:drop-shadow(0 26px 26px #050705a1)}
.social,.sync{background:radial-gradient(ellipse at 68% 47%,#323933,transparent 58%),#0b0e0c}
.social:before,.sync:before{content:'';position:absolute;inset:0 0 0 34%;z-index:-1;background:repeating-linear-gradient(30deg,transparent 0 42px,#b1c7bb12 42px 43px),repeating-linear-gradient(-30deg,transparent 0 42px,#b1c7bb12 42px 43px);mask-image:linear-gradient(to right,transparent,#111 65%)}
header,h1,footer{position:absolute;left:5.7%}
header{top:8%;display:flex;align-items:center;font-size:35px;font-weight:820;letter-spacing:-.055em;line-height:1}
header svg{color:var(--lime);width:1.32em;height:1.32em;margin-right:.37em}
header span{color:var(--lime);margin-left:.14em;font-weight:510;letter-spacing:-.064em}
h1{top:50%;transform:translateY(-50%);margin:0;line-height:.998;letter-spacing:-.058em;font-size:98px;width:max-content;white-space:nowrap;word-spacing:.018em}
h1 b{display:block;font-weight:560}
h1 b:last-child{color:var(--lime)}
:lang(sk) h1{line-height:1.06}
footer{bottom:8%;display:flex;align-items:center;font:520 24px Archivo,sans-serif;letter-spacing:-.015em;color:#e3e7e1}
footer:before{content:'';width:13px;height:13px;background:var(--lime);margin-right:15px;border-radius:2px}
.poster header{top:5.4%;font-size:44px}
.poster h1{top:15.2%;transform:none;font-size:135px}
.poster figure{inset:39% 0 0;width:100%;mask-image:linear-gradient(0deg,#111 61%,transparent 100%)}
.poster figure img{object-position:center 55%}
.poster footer{left:0;bottom:0;padding:0 5.7%;width:100%;height:8.6%;background:#0b0e0c;font-size:25px;border-top:1px solid #ffffff3d}
.poster footer span{margin-left:auto;font:500 27px Archivo;letter-spacing:-.025em}
.poster.sync figure{inset:35.75% -1% 6.4%;width:102%;mask-image:none}
.poster.sync:before{inset:32% 0 0;mask-image:linear-gradient(transparent,#111 40%)}
.poster.access figure{inset:38.2% 0 0}
.poster.member figure{inset:38% 0 0}
.poster.staff figure{inset:37% 0 0}
.poster.decision figure{inset:31% 0 0; mask-image:linear-gradient(0deg,#111 65%,transparent 96%)}
.poster.member figure:after{content:'11 / 12';position:absolute;top:56%;left:5.7%;padding:20px 34px;border-radius:14px;background:#0b0e0c;color:var(--lime);font:560 57px Archivo;letter-spacing:-.042em}
`

function layout(locale, type, poster) {
  const title = copy[locale][type]
  const suffix = ['sync', 'api'].includes(type) ? '/gym-api'
    : ['guide', 'decision'].includes(type) ? '/gym-software-guide' : ''
  return `<!DOCTYPE html><html lang="${locale}"><meta charset="utf-8"><style>${css}</style>
    <main class="${type} ${poster ? 'poster' : ''}">
      <header>${mark}LIFTAG<span>Dev</span></header>
      <h1>${title.slice(0, poster ? 2 : 3).map(line => `<b>${line}</b>`).join('')}</h1>
      <figure><img src="/images/dev/${files[type]}.webp"></figure>
      <footer>liftag.fit/${locale === 'sk' ? 'sk/' : ''}dev${suffix}${poster ? `<span>${title[2]}</span>` : ''}</footer>
    </main></html>`
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  let html
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== 'http://artwork.local') return route.abort()
    if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: html })
    if (!/^\/(?:assets|images)\/[a-z0-9./-]+$/i.test(url.pathname)) return route.abort()
    return route.fulfill({ path: join(root, url.pathname) })
  })
  for (const locale of locales) {
    if (values.social) {
      for (const view of ['ops', 'member', 'access']) {
        html = screenLayout(locale, view, fonts)
        await page.setViewportSize({ width: 640, height: 1390 })
        await page.goto('http://artwork.local/')
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all([...document.images].map(image => image.decode()))
          const end = document.querySelector('footer').previousElementSibling.getBoundingClientRect().bottom
          if (end > document.querySelector('footer').getBoundingClientRect().top || document.documentElement.scrollWidth > 640)
            throw new Error('Concept screen overflow ' + [document.documentElement.lang, document.querySelector('h1').innerText, end, document.querySelector('footer').getBoundingClientRect().top, document.documentElement.scrollWidth])
        })
        await sharp(await page.screenshot()).webp({ quality: 92, effort: 5 })
          .toFile(join(root, 'images/dev', `${view}-${locale}.webp`))
      }
    }
    for (const kind of [...(values.social ? ['social', 'guide', 'api'] : []), ...(out ? variants : [])]) {
      const poster = variants.includes(kind)
      html = layout(locale, kind, poster)
      await page.setViewportSize(poster ? { width: 1080, height: 1350 } : { width: 1200, height: 630 })
      await page.goto('http://artwork.local/')
      await page.evaluate(async max => {
        await Promise.all([...document.images].map(image => image.decode()))
        await document.fonts.ready
        if (!document.fonts.check('560 90px Archivo')) throw new Error('Display font unavailable.')
        const heading = document.querySelector('h1')
        const size = parseFloat(getComputedStyle(heading).fontSize)
        const ratio = Math.min(1, max / heading.offsetWidth)
        heading.style.fontSize = Math.floor(size * ratio) + 'px'
      }, poster ? 940 : kind === 'social' ? 452 : 532)
      const png = await page.screenshot()
      const path = poster ? join(out, `${locale}-${kind}.png`) : join(root, 'images/dev', `${kind}-${locale}.jpg`)
      if (poster) await writeFile(path, png)
      else await sharp(png).jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path)
      console.log(path)
    }
  }
} finally {
  await browser.close()
}
