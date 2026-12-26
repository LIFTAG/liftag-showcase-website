// Concept artwork for River Club, a fictional gym. Build the UI in the local
// font stack so the phone, OG cards, video and campaign images stay in sync.
const copy = {
  en: {
    demo: 'Demo', ops: 'Club overview', visits: 'Visits today', members: 'Active members',
    schedule: 'Up next', session: 'Strength', guest: 'Class booking', duration: '45 min',
    room: 'Studio 01', seat: '1 place left', book: 'Reserve spot', enter: 'Club access',
    valid: 'Pass valid', door: 'Main entrance', allowed: 'Check-in confirmed', status: 'Today',
    home: 'Club', roster: 'Classes', pass: 'Entry', role: 'Manager', floor: 'Inside now',
  },
  sk: {
    demo: 'Ukážka', ops: 'Prehľad fitka', visits: 'Dnešné návštevy', members: 'Aktívni členovia',
    schedule: 'Najbližšia lekcia', session: 'Silový tréning', guest: 'Rezervácia', duration: '45 min',
    room: 'Sála 01', seat: '1 voľné miesto', book: 'Rezervovať', enter: 'Vstup do fitka',
    valid: 'Platný vstup', door: 'Hlavný vchod', allowed: 'Vstup potvrdený', status: 'Dnes',
    home: 'Fitko', roster: 'Lekcie', pass: 'Vstup', role: 'Manažér', floor: 'Vo fitku',
  },
}

// 2× logical resolution at a fixed aspect ratio. All numbers are illustrations.
const css = `
*{box-sizing:border-box}
body{margin:0;overflow:hidden;font:500 27px/1.26 Inter,sans-serif;letter-spacing:-.03em;color:#f5f6ef;background:#0b0c0b;--green:#cf0;--gray:#bdc1b8;--card:#1b1d1b}
main{width:640px;height:1390px;position:relative;padding:0 40px}
svg{display:block;width:40px;height:40px;fill:none;stroke:currentColor;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.row{display:flex;justify-content:space-between;align-items:center}
.status{position:relative;padding:30px 22px 0;font-size:26px;font-weight:650}
.status i{position:absolute;background:black;width:174px;height:47px;border-radius:33px;left:50%;transform:translateX(-50%)}
.status svg{width:107px;height:38px;stroke-width:2}
header{margin-top:57px}
.logo{display:flex;align-items:center;font-size:30px;font-weight:880;letter-spacing:-.062em}
.logo svg{color:var(--green);width:48px;height:48px;margin-right:13px;stroke-width:5.5}
small,.small{font:550 20px/1.35 'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.04em}
header small{color:var(--gray);font-size:19px;border:1px solid #525650;border-radius:27px;padding:7px 15px}
h1{font-size:66px;letter-spacing:-.07em;font-weight:650;line-height:1.04;margin:48px 0 42px}
article{border-radius:34px;background:var(--card);padding:33px 34px 32px}
.metric{font-size:27px;line-height:1.16;color:#dadcd6;display:block;font-weight:510}
.metric.row{display:flex}
.metric svg{width:34px;color:var(--green)}
strong{font-size:94px;line-height:1.17;letter-spacing:-.075em;font-weight:660;display:block;font-variant-numeric:tabular-nums}
.green{color:var(--green)}
.bars{height:149px;display:flex;gap:8px;align-items:end;margin:20px 0 17px}
.bars i{flex:1;background:#474c40;border-radius:5px 5px 1px 1px}
.bars i:nth-last-child(-n+5){background:var(--green)}
.hours{font:500 20px 'JetBrains Mono';color:var(--gray)}
.stats{display:grid;grid-template-columns:repeat(2,1fr);margin:19px 0 28px;gap:18px}
.stats article{padding:30px 24px}
.stats strong{font-size:63px;margin-top:12px}
.stats .metric{font-size:24px;white-space:nowrap;letter-spacing:-.045em}
h2{font-size:32px;letter-spacing:-.05em;margin:28px 0 20px;font-weight:620}
.up{justify-content:flex-start;gap:19px;padding:16px;border-radius:27px;background:var(--card)}
.up img{width:106px;height:97px;object-fit:cover;border-radius:16px}
.up b{font-size:29px;font-weight:640}
.up small{display:block;color:var(--gray);margin-top:6px;letter-spacing:0;font-size:20px}
.up span{margin-left:auto;margin-right:7px;font:550 24px 'JetBrains Mono';letter-spacing:-.06em}
footer{position:absolute;inset:auto 0 0;padding:27px 48px 66px;border-top:1px solid #373933;background:#111310}
footer div{display:grid;gap:10px;justify-items:center;min-width:100px;font-size:23px;color:var(--gray)}
footer .active{color:var(--green)}
footer:after{content:'';position:absolute;bottom:22px;left:50%;height:8px;transform:translateX(-50%);border-radius:12px;background:white;width:212px}
.photo{position:relative;overflow:hidden;isolation:isolate;border-radius:34px;display:flex;flex-direction:column;justify-content:flex-end;height:395px;padding:31px}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.photo:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 27%,#060805eb);z-index:-1}
.photo b{font:700 72px/1.1 'Big Shoulders',sans-serif;text-transform:uppercase;letter-spacing:-.02em}
.photo small{color:var(--green);margin-bottom:10px;font-size:23px}
.info{padding:35px 3px;border-bottom:1px solid #444740;color:var(--gray);font-size:28px}
.info b{color:#fff;font-weight:620}
.info b.green{color:var(--green)}
.cta{margin-top:32px;display:flex;align-items:center;justify-content:center;gap:22px;color:#0b0c0b;font-size:31px;letter-spacing:-.04em;font-weight:670;background:var(--green);height:94px;border-radius:50px}
.check{margin:48px auto 28px;color:#101310;background:var(--green);width:93px;height:93px;border-radius:80px;display:grid;place-items:center}
.check svg{width:60px;height:60px;stroke-width:4}
.center{text-align:center;font-size:37px;font-weight:650;letter-spacing:-.04em}
`

const icon = d => `<svg viewBox="0 0 40 40"><path d="${d}"/></svg>`

export function screenLayout(locale, view, fonts) {
  const c = copy[locale]
  const bars = [19,28,40,25,18,24,39,57,38,53,43,77,63,74,95,84,100,86]
  const chart = `<article>
    <div class="metric row">${c.visits}${icon('M7 30 18 19 24 24 35 10M24 10H35V21')}</div>
    <strong>284</strong><div class="bars">${bars.map(h=>`<i style="height:${h}%"></i>`).join('')}</div>
    <div class="hours row">${['06:00','10:00','14:00','17:00'].map(t => `<span>${t}</span>`).join('')}</div>
  </article>
  <div class="stats">
    <article><span class="metric">${c.members}</span><strong>1 248</strong></article>
    <article><span class="metric">${c.floor}</span><strong class="green">68</strong></article>
  </div>
  <h2>${c.schedule}</h2><div class="row up"><img src="/images/dev/strength-class.webp"><div>
    <b>${c.session}</b><small>18:00 · ${c.room}</small></div><span class="green">11/12</span></div>`
  const label = view === 'ops' ? c.ops : view === 'member' ? c.guest : c.enter
  const member = `<div class="photo"><img src="/images/dev/strength-class.webp"><small>${c.status} · 18:00</small><b>${c.session}</b></div>
    <div class="info row">${c.room}<b>${c.duration}</b></div><div class="info row">11 / 12<b class="green">${c.seat}</b></div>
    <div class="cta">${c.book}${icon('M5 20H34M23 9 34 20 23 31')}</div>`
  const access = `<div class="photo"><img src="/images/dev/club-entry.webp"><small>River Club · 01</small><b>${c.door}</b></div>
    <div class="check">${icon('M7 20 16 28 33 11')}</div><div class="center">${c.allowed}</div>
    <div class="info row">${c.valid}<b class="green">17:52</b></div>`
  return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><style>${fonts}${css}</style><main>
    <div class="status row">17:52<i></i><svg viewBox="0 0 108 38"><path stroke-width="5" d="M4 28v-4m7 4v-9m7 9V14m7 14V9"/><path stroke-width="4" d="M38 14q12-11 24 0M43 20q7-6 14 0M49 26h2"/><rect x="70" y="9" width="32" height="19" rx="4"/><path d="M105 16v5"/><rect fill="white" x="74" y="13" width="22" height="11" rx="1"/></svg></div>
    <header class="row"><div class="logo">${icon('M5 31 16 9H31Q38 15 27 21H16L26 32M9 10 5 18')}RIVER CLUB</div><small>${c.demo}</small></header>
    <h1>${label}</h1>${view === 'ops' ? chart : view === 'member' ? member : access}
    <footer class="row">${[
      ['ops', c.home, 'M5 34V19H15V34ZM24 34V6H34V34Z'],
      ['member', c.roster, 'M5 10H35V35H5ZM5 17H35M13 5V13M27 5V13'],
      ['access', c.pass, 'M6 33V6H32V33ZM22 20H26M16 7V33'],
    ].map(([id,title,d]) => `<div class="${view === id ? 'active':''}">${icon(d)}${title}</div>`).join('')}</footer>
  </main></html>`
}
