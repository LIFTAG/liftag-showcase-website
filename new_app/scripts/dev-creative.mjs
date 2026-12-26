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

// The third line on campaign posters is a footer. Only link cards ship on the site.
const copy = {
  en: {
    social: ['Custom software', 'for your gym.'],
    guide: ['Gym software', 'Buy, connect', 'or build?'],
    decision: ['Before you buy', 'gym software.', 'A guide for gym owners'],
    api: ['Gym API', 'Memberships', '& bookings.'],
    member: ['One spot left.', 'Who gets it?', 'Branded member apps'],
    staff: ['One frozen pass.', 'Every club.', 'Gym management SaaS'],
    sync: ['Can they train', 'at both clubs?', 'Try the Gym API'],
    access: ['From phone', 'to turnstile.', 'Access control & IoT'],
  },
  sk: {
    social: ['Softvér na mieru', 'pre vaše fitko.'],
    guide: ['Softvér pre fitká', 'Kúpiť, prepojiť', 'alebo vyvinúť?'],
    decision: ['Pred kúpou softvéru', 'pre vaše fitko.', 'Návod pre majiteľov fitiek'],
    api: ['API pre fitká', 'Členstvá', 'a rezervácie.'],
    member: ['Posledné miesto.', 'Kto ho získa?', 'Aplikácie pre členov'],
    staff: ['Jedno prerušenie.', 'Všetky pobočky.', 'Systém pre fitká'],
    sync: ['Platí vstup', 'v oboch fitkách?', 'Vyskúšajte API'],
    access: ['Z mobilu', 'cez turniket.', 'Vstupné systémy a IoT'],
  },
}

// Reuse the production font subsets (including Slovak accents) and the handset geometry.
const siteCss = await readFile(new URL('../assets/css/main.css', import.meta.url), 'utf8')
const fonts = siteCss.match(/@font-face\s*{[^}]+}/g).filter(font => /Big Shoulders|Inter|JetBrains Mono/.test(font)).join('\n')
const css = `
${fonts}
*{box-sizing:border-box}
body{margin:0;background:#0a0b0a;color:#f8f9f5;--lime:#ccff00;font-family:Inter,sans-serif;overflow:hidden}
main{width:100vw;height:100vh;overflow:hidden;position:relative;isolation:isolate}
figure{margin:0;position:absolute;inset:0 0 0 auto;z-index:-1}
figure>img{width:100%;height:100%;object-fit:cover}
.phone{aspect-ratio:1672/941}
.device{position:absolute;left:66.09%;top:7.33%;width:19.74%;height:75.98%;transform-origin:0 0;transform:matrix(1,.104,-.1215,1,0,0);border-radius:13% / 6%}
.phone:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0a0b0a 0%,rgba(10,11,10,.75) 33%,transparent 61%)}
header,footer{position:absolute;left:5.7vw;display:flex;align-items:center}
header{top:8%;font-size:33px;font-weight:850;letter-spacing:-.05em}
header span{font-weight:550;margin-left:.23em;color:var(--lime)}
header i{background:var(--lime);width:54px;height:54px;margin-left:-4px;margin-right:8px;mask:url('/assets/logo.svg') center/contain no-repeat}
footer{bottom:9%;font:600 23px 'JetBrains Mono',monospace;letter-spacing:-.025em}
footer:before{content:'';width:27px;height:18px;margin-right:14px;transform:skew(-22deg);background:repeating-linear-gradient(90deg,var(--lime) 0 5px,transparent 5px 10px)}
h1{font:700 105px/1.03 'Big Shoulders',sans-serif;position:absolute;top:50%;transform:translateY(-49%);left:5.7vw;text-transform:uppercase;letter-spacing:-.01em;white-space:nowrap;margin:0}
b{display:block;font-weight:inherit}
b:last-child{transform:skew(-9deg);transform-origin:left bottom;color:var(--lime)}
:lang(sk) h1{line-height:1.1}
.guide figure,.api figure{width:44%}
.guide h1,.api h1{font-size:86px}
.poster header{top:5%;font-size:39px}
.poster header i{width:65px;height:65px}
.poster h1{font-size:149px;top:14%;transform:none}
.poster footer{font-size:30px;bottom:4%;right:5.7vw}
.poster footer span{font:600 22px 'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.04em;margin-left:auto}
.poster figure{top:40%;left:0;bottom:12%;overflow:hidden}
.poster .phone{left:auto;top:37%;bottom:10%;width:auto;right:4%}
.poster .phone:after{background:linear-gradient(0deg,#0a0b0a,transparent 8%,transparent 94%,#0a0b0a),linear-gradient(90deg,#0a0b0a,transparent 27%,transparent 88%,#0a0b0a)}
.poster figure:not(.phone) img{object-position:center 45%}
.poster.staff{background:var(--lime);color:#0a0b0a}
.staff b:last-child,.staff header span{color:inherit}
.staff header i,.staff footer:before{background-color:#0a0b0a}
.staff footer:before{background-image:repeating-linear-gradient(90deg,#0a0b0a 0 5px,var(--lime) 5px 10px)}
.poster.staff .phone{inset:40% 5.7vw 11%;border-radius:20px;background:#0a0b0a;aspect-ratio:auto;container-type:size}
.poster.staff .phone img{width:auto;height:100%;position:absolute;right:0}
.poster.staff .phone img.device{width:35.075cqh;height:75.98%;right:auto;left:calc(100% - 60.25cqh)}
.poster.staff .phone:after{background:linear-gradient(90deg,#0a0b0a,transparent 36%)}
`

function layout(locale, type, poster) {
  const title = copy[locale][type]
  const phone = ['social', 'member', 'staff'].includes(type)
  const photo = phone ? 'gym-floor' : ['access', 'api'].includes(type) ? 'club-entry' : type === 'sync' ? 'strength-class' : 'overhead'
  const screen = type === 'member' ? 'member' : 'ops'
  return `<!DOCTYPE html><html lang="${locale}"><meta charset="utf-8"><style>${css}</style>
    <main class="${type} ${poster ? 'poster' : ''}">
      <header><i></i>LIFTAG<span>DEV</span></header>
      <h1>${title.slice(0, poster ? 2 : 3).map(line => `<b>${line}</b>`).join('')}</h1>
      <figure class="${phone ? 'phone' : ''}">
        <img src="/images/dev/${photo}.webp">
        ${phone ? `<img class="device" src="/images/dev/${screen}-${locale}.webp">` : ''}
      </figure>
      <footer>liftag.fit/${locale === 'sk' ? 'sk/' : ''}dev${['sync', 'api'].includes(type) ? '/gym-api' : ''}${poster ? `<span>${title[2]}</span>` : ''}</footer>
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
        if (!document.fonts.check('700 90px "Big Shoulders"')) throw new Error('Display font unavailable.')
        const heading = document.querySelector('h1')
        const size = parseFloat(getComputedStyle(heading).fontSize)
        const ratio = Math.min(1, max / heading.offsetWidth)
        heading.style.fontSize = Math.floor(size * ratio) + 'px'
      }, poster ? 935 : kind === 'social' ? 628 : 565)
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
