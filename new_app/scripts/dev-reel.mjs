// An export-only campaign cut. No rendering, publishing or video preload on the website.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from '@playwright/test'
import { workspacePath } from '../../tools/liftag-dev/workspace.mjs'

const { values } = parseArgs({ options: { workspace: { type: 'string' } } })
const out = workspacePath(join(workspacePath(values.workspace), 'creative'))
const temp = mkdtempSync(join(out, '.film-'))
const paths = new Set()
function scratch(file) {
  const path = join(temp, file)
  paths.add(path)
  return path
}
const root = fileURLToPath(new URL('../public/', import.meta.url))
const inline = (file, type = 'image/webp') => 'data:' + type + ';base64,' + readFileSync(join(root, file)).toString('base64')
const font = (name, file, weight) => ['latin-ext', 'latin'].map(subset =>
  `@font-face{font-family:${name};font-weight:${weight};src:url('${inline('assets/fonts/' + file + '-' + subset + '.woff2', 'font/woff2')}');unicode-range:${subset === 'latin' ? 'U+0000-00FF,U+2000-206F' : 'U+0100-024F'}}`).join('')
const copy = {
  en: [
    ['Your gym.', 'Your software.', 'A platform built around your clubs.'],
    ['One open spot.', 'Booked in the app.', 'Branded apps & gym SaaS'],
    ['A valid pass?', 'Check the API.', 'Entry & turnstiles'],
    ['We built LIFTAG.', 'See our work.', 'LIFTAG coach dashboard'],
    ['Custom software', 'for your gym.', 'Tell us what your team needs.'],
  ],
  sk: [
    ['Vaše fitko.', 'Váš softvér.', 'Platforma podľa pravidiel vášho fitka.'],
    ['Voľné miesto.', 'Rezervácia v appke.', 'Aplikácie pre členov a SaaS'],
    ['Platí vstup?', 'Overí to API.', 'Vstupné systémy a turnikety'],
    ['Vytvorili sme', 'aj LIFTAG.', 'LIFTAG pre trénerov'],
    ['Softvér na mieru', 'pre vaše fitko.', 'Napíšte nám, čo váš tím potrebuje.'],
  ],
}
// The first two examples are concepts. Only the coaching segment is a product recording.
const scenes = [
  { duration: 3 },
  { duration: 6, file: 'screens', x: 310, y: 596, w: 460, h: 998 },
  { duration: 4, file: 'reader', x: 70, y: 715, w: 940, h: 710 },
  { duration: 4, file: 'images/dev/coach.mp4', start: 1.65, x: 58, y: 716, w: 964, h: 712, crop: '1046:772:224:0' },
  { duration: 4 },
]
const css = `
${font('Inter', 'inter', '300 900')}${font('Display', 'big-shoulders', '700')}${font('Mono', 'jetbrains-mono', '100 800')}
*{box-sizing:border-box}
body{margin:0;overflow:hidden;font:500 40px Inter;color:#f8f9f4;--ink:#090a08;--lime:#ccff00}
#stage,#cap{position:absolute;inset:0;overflow:hidden}
#stage{background:var(--ink)}
.s2 #stage{background:var(--lime)}
.s2{color:var(--ink)}
.brand{position:absolute;top:172px;left:79px;display:flex;align-items:center;font-size:44px;font-weight:840;letter-spacing:-.05em}
.brand span{margin-left:9px;color:var(--lime);font-weight:540}
.brand i{width:71px;height:71px;margin-right:10px;background:var(--lime);mask:url('${inline('assets/logo.svg', 'image/svg+xml')}') center/contain no-repeat}
.title{position:absolute;top:310px;left:82px}
h1{font:700 121px/1.055 Display;letter-spacing:-.01em;white-space:nowrap;margin:0;text-transform:uppercase}
:lang(sk) h1{line-height:1.115}
em{display:block;color:var(--lime);font-style:normal;transform-origin:left bottom;transform:skew(-9deg)}
.s2 em,.s2 .brand span{color:var(--ink)}
.s2 .brand i{background:var(--ink)}
.meta{position:absolute;top:621px;left:82px;width:878px;display:flex;gap:25px;align-items:center;font:650 30px Mono;text-transform:uppercase;letter-spacing:.025em}
.meta strong{font-weight:650;margin-left:auto}
.demo{position:absolute;left:82px;top:1500px;font:550 26px Mono;letter-spacing:.02em}
#window{position:absolute;outline:6px solid #1e201e;box-shadow:0 0 0 9px #777a71,0 30px 60px -15px rgba(0,0,0,.4)}
.s1 #window{border-radius:58px;outline:12px solid #151613;box-shadow:0 0 0 15px #66695e,0 0 0 18px #373a31,0 35px 60px #020302}
.s1 .meta{top:290px;font-size:25px}
.s1 .title{top:350px}
.s1 .demo{transform-origin:left bottom;transform:rotate(-90deg);top:1440px}
.s1 #stage:before{content:'';position:absolute;inset:0;opacity:.36;background:radial-gradient(circle,#666 1px,transparent 1.6px) center/30px 30px;mask-image:linear-gradient(transparent 25%,black,transparent 98%)}
.s0 #stage{background:linear-gradient(#05060633 0%,#05060611 30%,#050606ee 72%,#050606 95%),url('${inline('images/dev/overhead.webp')}') center/cover}
.s0 .title{top:1060px}
.s4 .title{top:1040px}
.s0 h1,.s4 h1{font-size:164px}
.title p{font-size:38px;letter-spacing:-.03em;margin:40px 0}
.title a{display:inline-block;font:700 40px Mono;background:var(--lime);border-radius:66px;color:var(--ink);padding:24px 48px;letter-spacing:-.025em}
#cover{position:absolute;height:1060px;top:0;left:-825px;aspect-ratio:1672/941;background:url('${inline('images/dev/gym-floor.webp')}') center/cover;mask-image:linear-gradient(transparent,#000 17%,#000 85%,transparent)}
#cover img{position:absolute;left:66.09%;top:7.33%;width:19.74%;height:75.98%;transform-origin:0 0;transform:matrix(1,.104,-.1215,1,0,0);border-radius:13% / 6%}
#cover:after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,#03050499 48%,transparent 67%)}
#stripe{position:absolute;inset:-1% 26%;transform:skewX(-11deg);background:var(--lime);border-left:26px solid var(--ink);border-right:26px solid var(--ink)}
`

async function layers(page, locale, index) {
  const [first, second, detail] = copy[locale][index]
  const { x, y, w, h, file } = scenes[index]
  const demo = index === 3 ? (locale === 'sk' ? 'LIFTAG · Vzorové údaje' : 'LIFTAG · Demo data')
    : locale === 'sk' ? 'River Club · Návrh aplikácie' : 'River Club · Product concept'
  const parts = `<div id="stage">${index === 4 ? `<div id="cover"><img src="${inline('images/dev/ops-' + locale + '.webp')}"></div>` : ''}
    ${file ? `<div id="window" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>` : ''}
    <div class="brand"><i></i>LIFTAG<span>DEV</span></div>
    ${file ? `<div class="meta">${detail}<strong>0${index} / 03</strong></div><div class="demo">${demo}</div>` : ''}
  </div><div id="cap"><div class="title"><h1>${first}<em>${second}</em></h1>
   ${!file ? `<p>${detail}</p>` : ''}${index === 4 ? `<a>liftag.fit/${locale === 'sk' ? 'sk/' : ''}dev</a>` : ''}</div></div>`
  await page.setContent(`<!doctype html><html lang="${locale}"><meta charset="utf-8"><style>${css}</style><body class="s${index}">${parts}</body></html>`)
  await page.evaluate(async i => {
    await document.fonts.ready
    await Promise.all([...document.images].map(img => img.decode()))
    const h = document.querySelector('h1')
    const limit = i === 1 ? 190 : i === 2 || i === 3 ? 250 : 350
    h.style.fontSize = Math.floor(parseFloat(getComputedStyle(h).fontSize) * Math.min(1, 872 / h.scrollWidth, limit / h.scrollHeight)) + 'px'
    document.querySelector('#cap').hidden = true
  }, index)
  await page.screenshot({ path: scratch('back.png') })
  await page.evaluate(() => {
    document.querySelector('#stage').hidden = true
    document.querySelector('#cap').hidden = false
  })
  await page.screenshot({ path: scratch('cap.png'), omitBackground: true })
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-filter_complex_threads', '2', ...args],
    { cwd: temp, windowsHide: true, stdio: ['ignore', 'ignore', 'inherit'] })
}

async function cut(page, scene, i, locale) {
  const { duration, file, start, w, h, x, y, crop } = scene
  const input = []
  const filters = []
  const still = file => input.push('-framerate', '30', '-i', scratch(file))
  const hold = 'loop=loop=-1:size=1,setpts=N/(30*TB)'
  const color = 'out_range=tv:out_color_matrix=bt709'
  still('back.png')
  still('cap.png')
  still('stripe.png')
  filters.push(`[0:v]scale=iw:ih:${color},format=yuv420p,${hold}[base]`, `[1:v]format=rgba,${hold},fade=t=in:d=0.21:alpha=1[title]`)
  if (file) {
    const scale = `scale=${w}:${h}:flags=lanczos:${color},setsar=1,format=yuv420p`
    if (file === 'screens') {
      for (const [j, screen] of ['ops', 'member', 'access'].entries()) {
        input.push('-framerate', '30', '-i', join(root, 'images/dev', `${screen}-${locale}.webp`))
        filters.push(`[${3+j}:v]${scale},${hold},trim=duration=2.2[v${j}]`)
      }
      filters.push('[v0][v1]xfade=transition=slideleft:duration=0.3:offset=1.9[booking]',
        '[booking][v2]xfade=transition=slideleft:duration=0.3:offset=3.8[clip]')
      await page.setContent(`<style>body{margin:0;background:#000}div{background:white;border-radius:58px;width:${w}px;height:${h}px}</style><div></div>`)
      await page.screenshot({ path: scratch('mask.png'), clip: { x: 0, y: 0, width: w, height: h } })
      still('mask.png')
      filters.push('[6:v]format=gray[mask]', '[clip][mask]alphamerge[window]')
    } else if (file === 'reader') {
      input.push('-i', join(root, 'images/dev/club-entry.webp'))
      const sample = JSON.parse(readFileSync(join(root, 'dev/sandbox/v1/clubs/river/passes/day.json'), 'utf8'))
      if (sample.sandbox !== true || sample.eligible !== true) throw new Error('Review the attached demo before rendering.')
      await page.setContent(`<style>${css} body{background:none}aside{position:absolute;inset:auto 0 0 0;background:#0b0c0bf2;color:#cf0;font:600 36px Mono;padding:26px 34px}</style>
        <div style="width:${w}px;height:${h}px;position:relative"><aside>GET · 200 OK &nbsp; "eligible": true</aside></div>`)
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({ path: scratch('answer.png'), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } })
      still('answer.png')
      filters.push(`[3:v]crop=1268:958:46:2,scale=1880:1420:${color},zoompan=z='1+on*0.00072':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=120:s=${w}x${h}:fps=30,setsar=1[gate]`,
        `[4:v]format=rgba,${hold},fade=t=in:st=1.05:d=0.22:alpha=1[answer]`, '[gate][answer]overlay[window]')
    } else {
      input.push('-threads', '2', '-ss', String(start), '-i', join(root, file))
      filters.push(`[3:v]fps=30,crop=${crop},${scale}[window]`)
    }
    filters.push(`[base][window]overlay=${x}:${y}[stage]`)
  }
  filters.push(`[${file ? 'stage' : 'base'}][title]overlay=y='64*pow(max(1-t/0.48,0),4)'[card]`)
  // The cut lands at the middle of a diagonal wipe on the first and final beats.
  const a = i === 1 || i === 4 ? 'between(t,0,0.17)' : '0'
  const b = i === 0 || i === 3 ? `gt(t,${duration}-0.17)` : '0'
  filters.push(`[card][2:v]overlay=x='if(lt(t,1),t,t-${duration})*6400':enable='${a}+${b}'[film]`)
  ffmpeg([...input, '-filter_complex', filters.join(';'), '-map', '[film]', '-frames:v', String(duration * 30),
    '-c:v', 'libx264', '-threads', '2', '-crf', '17', '-preset', 'veryfast', '-pix_fmt', 'yuv420p',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', scratch(`scene-${i}.mp4`)])
}

// Original 120 BPM instrumental, synthesized locally from damped oscillators.
// Keep the copy self-contained for viewers with sound disabled.
function score() {
  const rate = 48000
  const length = scenes.reduce((n, scene) => n + scene.duration, 0)
  const pcm = Buffer.alloc(length * rate * 2)
  const tau = 2 * Math.PI
  let seed = 193, previous = 0
  for (let i = 0; i < length * rate; i++) {
    const t = i / rate, beat = Math.floor(t * 2), phase = t % .5, tick = t % .125
    const noise = ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 2147483648) - 1
    const bar = beat % 8
    const frequency = [55, 55, 82.407, 55, 65.406, 65.406, 49, 73.416][bar]
    const note = tau * frequency * phase
    const kick = .57 * Math.exp(-13 * phase) * Math.sin(tau * (47 * phase + 1.65 * (1 - Math.exp(-36 * phase))))
    const bass = .195 * (Math.sin(note) + .42 * Math.sin(2 * note)) * Math.min(1, phase * 25) * Math.exp(-7 * phase)
    const hat = .064 * (noise - previous) * Math.exp(-130 * tick) * (phase >= .25 && phase < .375 ? 1 : .24)
    const rim = beat % 2 ? (.095 * noise + .19 * Math.sin(4 * note)) * Math.exp(-35 * phase) : 0
    const chime = [0, 3, 5, 6].includes(bar) ? .054 * Math.sin(note * (bar === 5 ? 12 : 8) + .65 * Math.sin(16 * note)) * Math.exp(-7 * phase) : 0
    const hit = t < 17 ? kick + rim + hat : beat === 34 ? kick : 0
    const mix = (hit + bass + chime) * Math.min(1, t * 280, (length - t) * .55)
    pcm.writeInt16LE(Math.round(28600 * Math.tanh(mix * 1.17)), i * 2)
    previous = noise
  }
  writeFileSync(scratch('music.pcm'), pcm)
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
  await page.setContent(`<style>${css}</style><div id="stripe"></div>`)
  await page.screenshot({ path: scratch('stripe.png'), omitBackground: true })
  score()
  writeFileSync(scratch('cuts.txt'), scenes.map((_, i) => `file 'scene-${i}.mp4'`).join('\n'))
  for (const locale of Object.keys(copy)) {
    for (const [i, scene] of scenes.entries()) {
      await layers(page, locale, i)
      await cut(page, scene, i, locale)
      console.log(locale, 'scene', i + 1)
    }
    const target = join(out, `${locale}-studio.mp4`)
    ffmpeg(['-f', 'concat', '-safe', '1', '-i', 'cuts.txt', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', 'music.pcm',
      '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', target])
    console.log(target)
  }
} finally {
  await browser.close()
  for (const path of paths) {
    try { unlinkSync(path) } catch (error) { if (error.code !== 'ENOENT') throw error }
  }
  rmdirSync(temp)
}
