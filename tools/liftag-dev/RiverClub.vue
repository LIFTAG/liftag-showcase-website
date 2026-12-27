<!-- The offline host uses the site's actual model, class and entry components.
     No contact form, tracking, customer information or requests to a server. -->
<script setup lang="ts">
const props = defineProps<{
  locale: 'en' | 'sk'
  service: { intro: string, services: Array<{ title: string }> }
  checks: Array<{ id: string, data: { eligible: boolean, reason: string } }>
  briefs: Array<{ title: string, body: string }>
}>()
const text = useDevText()
const club = useDevClub()
const active = shallowRef(0)
const pass = shallowRef(0)
const selected = computed(() => props.checks[pass.value])
const example = computed(() => props.briefs[active.value])
const sk = computed(() => props.locale === 'sk')
defineEmits<{ language: [] }>()
</script>

<template>
  <div class="dv" id="top">
    <a class="dv-skip" href="#content">{{ text('skip') }}</a>
    <header>
      <div class="dv-container head">
        <a href="#top"><DevWordmark /></a>
        <span>{{ sk ? 'Ukážka bez pripojenia' : 'Offline demo' }}</span>
        <nav :aria-label="text('navLabel')">
          <a href="#services">{{ text('services') }}</a>
          <a href="#sandbox">{{ text('api') }}</a>
        </nav>
        <button type="button" :lang="sk ? 'en' : 'sk'" @click="$emit('language')">{{ sk ? 'English' : 'Slovensky' }}</button>
      </div>
    </header>
    <main id="content" tabindex="-1">
      <DevHero :intro="service.intro" :club="club" @tour="active = $event" />
      <DevServices v-model:active="active" :items="service.services" :club="club" />
      <section id="sandbox" class="dv-section">
        <div class="dv-container api">
          <div>
            <p class="dv-eyebrow">{{ text('api') }} · River Club</p>
            <h2 class="dv-heading">{{ sk ? 'Platí mi tu permanentka?' : 'Will my pass work here?' }}</h2>
            <p class="dv-body">{{ sk
              ? 'Porovnajte tri vzorové odpovede API. Rezervácia miesta a právo vstupu sa overujú osobitne. Údaje sú uložené v tejto ukážke.'
              : 'Compare three sample API responses. Booking a class and checking a pass are separate decisions. The data is built into this demo.' }}</p>
            <div class="options" role="group" :aria-label="text('apiSelect')">
              <button v-for="(sample, i) of checks" :key="sample.id" type="button"
                :aria-pressed="pass === i" @click="pass = i">{{ text(sample.id) }}</button>
            </div>
          </div>
          <div class="response" :class="{ denied: !selected.data.eligible }" role="status" aria-atomic="true">
            <DevApiLane :eligible="selected.data.eligible" />
            <strong>{{ text(selected.data.eligible ? 'apiYes' : 'apiNo') }}</strong>
            <p>{{ text(['apiDay','apiExpired','apiWrong'][pass]) }}</p>
            <code>{{ JSON.stringify({ eligible: selected.data.eligible, reason: selected.data.reason }, null, 2) }}</code>
          </div>
        </div>
      </section>
      <section id="brief" class="dv-section">
        <div class="dv-container brief">
          <div>
            <p class="dv-eyebrow">{{ sk ? 'Vzorové zadanie' : 'Sample brief' }}</p>
            <h2 class="dv-heading">{{ example.title }}</h2>
            <p class="dv-body">{{ example.body }}</p>
            <a class="dv-link" href="#services">{{ sk ? 'Vybrať inú ukážku' : 'Choose another example' }} <DevArrow /></a>
          </div>
          <div>
            <h3>{{ sk ? 'Čo sa má zmeniť vo vašom fitku?' : 'What should change at your gym?' }}</h3>
            <p>{{ sk ? 'Napíšte nám, čo dnes robí recepcia, aký systém používa a čo by ste chceli vyskúšať v jednej pobočke. Vynechajte osobné údaje členov.'
              : 'Tell us how reception handles this today, which tools you use and what you’d like to try in one club. Leave out member details.' }}</p>
            <a class="dv-button" href="mailto:info@liftag.fit?subject=LIFTAG%20Dev%20project%20enquiry">info@liftag.fit <DevArrow /></a>
          </div>
        </div>
      </section>
    </main>
    <footer class="dv-container">
      <span>{{ sk ? 'River Club je fiktívne fitko. Ukážka nevytvára rezervácie ani neovláda turnikety.' : 'River Club is fictional. This demo cannot reserve a place or operate a gate.' }}</span>
      <a href="#top">{{ sk ? 'Hore' : 'Back to top' }} ↑</a>
    </footer>
  </div>
</template>

<style>
:root{
  --liftag-primary:#cf0;--liftag-font-body:Archivo,system-ui,sans-serif;
  --liftag-font-mono:ui-monospace,Consolas,monospace;--ease-out-quart:cubic-bezier(.25,1,.5,1);
  --liftag-safe-left:env(safe-area-inset-left,0px);--liftag-safe-right:env(safe-area-inset-right,0px);
  --liftag-safe-bottom:env(safe-area-inset-bottom,0px)
}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:#0b0e0c;color:#f7f8f6;font:450 1rem/1.5 var(--liftag-font-body)}
a{color:inherit;text-decoration:none}
button{color:inherit;background:none;border:0;padding:0;cursor:pointer;font:inherit;letter-spacing:inherit}
svg,img{display:block;max-width:100%}
header{border-bottom:1px solid var(--dv-line)}
.head,nav,footer{display:flex;align-items:center;gap:clamp(16px,2.4vw,38px)}
.head{min-height:var(--dv-bar);font-weight:550}
.head>span,footer{font-size:.875rem;color:var(--dv-muted)}
.head>span{border-left:1px solid var(--dv-line);padding-left:22px}
nav{margin-left:auto}
.head button,.options button{min-height:44px;border:1px solid var(--dv-line);border-radius:8px;padding:8px 16px}
.head button:hover,.options button:hover,.options button[aria-pressed=true]{border-color:var(--dv-accent);color:var(--dv-accent)}
.api,.brief{display:grid;align-items:center;grid-template-columns:1fr .9fr;gap:var(--dv-gap)}
.api .dv-heading,.brief .dv-heading{font-size:clamp(2.35rem,4.6vw,5.25rem)}
.api .dv-body,.brief .dv-body,.brief p:not(.dv-eyebrow){margin:24px 0}
.options{display:flex;gap:10px;flex-wrap:wrap}
.response{--decision:var(--dv-accent);text-align:center;background:var(--dv-panel);border-radius:18px;padding:26px}
.response.denied{--decision:#ffc494}
.response :is(svg,strong,code){color:var(--decision)}
.response strong{display:block;font:560 2rem/1.2 Archivo,sans-serif;letter-spacing:-.04em;margin-block:8px}
.response code{display:block;width:fit-content;max-width:100%;margin:24px auto 0;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}
#brief{--dv-fg:#101310;background:#f4f4ef;color:var(--dv-fg)}
#brief .dv-body{color:#373a36}
#brief .dv-link{color:#172007}
#brief .dv-eyebrow::before{background:#101310}
#brief .dv-button{background:#101310;color:#f4f4ef}
#brief :focus-visible{outline-color:#101310}
.brief h3{font-size:1.75rem;line-height:1.14;letter-spacing:-.04em}
footer{padding-block:30px;justify-content:space-between}
footer a{color:var(--dv-fg);flex:none}
@media(max-width:880px){
 .api,.brief{grid-template-columns:minmax(0,1fr);gap:44px}
 .head>span{display:none}
}
@media(max-width:680px){
 nav{display:none}.head{justify-content:space-between}
 .head button{font-size:.91rem;padding:6px 12px}
 .response{padding:18px}.response code{font-size:.87rem}
 footer{align-items:flex-start;flex-direction:column}
}
</style>
