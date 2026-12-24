<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const milestones = computed(() => (tm('marketing.roadmap.items') as typeof en.marketing.roadmap.items)
  .map(item => ({
    title: rt(item.title),
    version: rt(item.version),
    detail: rt(item.detail),
    features: item.branches.map(feature => rt(feature)),
  })))
const ready = useControlsReady()
const selected = shallowRef(0)
</script>

<template>
  <section id="roadmap" data-studio aria-labelledby="roadmap-title">
    <div class="container">
      <header>
        <h2 class="display reveal" id="roadmap-title">{{ t('marketing.roadmap.title') }}</h2>
        <p>{{ t('marketing.roadmap.lead') }}</p>
      </header>
      <div class="sleeve reveal equipment-entry" aria-hidden="true">
        <div class="plates" data-travel="32">
          <img
            v-for="(item, i) of milestones" :key="item.version"
            :src="`/assets/training/props/v${i + 1}.webp`" alt="" width="800" height="800" loading="lazy"
            :style="{ '--layer': (i - selected + milestones.length) % milestones.length }"
          >
        </div>
      </div>
      <ol class="versions">
        <li v-for="(item, i) of milestones" :key="item.version" :class="{ selected: selected === i }">
          <p v-if="i === 1" class="planned">{{ t('marketing.roadmap.planned') }}</p>
          <div class="edition">
            <h3>
              <button type="button" class="display" :disabled="!ready" :aria-expanded="selected === i" :aria-controls="'version-' + i" @click="selected = i">
                <span>{{ item.version }}</span>{{ item.title }}
              </button>
            </h3>
            <ul>
              <li v-for="feature of item.features" :key="feature">{{ feature }}</li>
            </ul>
            <p :id="'version-' + i" v-show="selected === i" class="detail">{{ item.detail }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
#roadmap {
  overflow: clip;
  padding-block: clamp(56px, 6vw, 100px);
  background: radial-gradient(ellipse at 22% 64%, #293439, var(--liftag-ink) 54%);
  color: var(--liftag-chalk);
}
.container {
  display: grid;
  grid-template: 'intro versions' auto 'rack versions' 1fr / minmax(0, .92fr) minmax(0, 1fr);
  column-gap: clamp(42px, 6vw, 104px);
}
header { grid-area: intro; }
h2 { font-size: clamp(60px, 8.6vw, 137px); font-stretch: 66%; }
p { margin: 0; }
header p {
  margin-top: 16px;
  max-width: 39ch;
  font-size: clamp(17px, 1.3vw, 20px);
  color: var(--liftag-fg-mid);
  line-height: 1.5;
}
.sleeve {
  grid-area: rack;
  position: relative;
  width: 96%;
  align-self: center;
  aspect-ratio: 1.23;
  margin-top: 26px;
  pointer-events: none;
}
.sleeve::before {
  content: '';
  position: absolute;
  inset: 84% 3% -8% 0;
  background: radial-gradient(closest-side, #020304e6, transparent);
}
.plates { width: 78%; aspect-ratio: 1; position: absolute; top: 4%; left: -4%; }
.plates img {
  position: absolute;
  width: 100%;
  height: auto;
  inset: 0;
  z-index: calc(4 - var(--layer));
  transform: translate(calc(var(--layer) * 13%), calc(var(--layer) * -2%)) rotate(calc(var(--layer) * 16deg)) scale(calc(1 - var(--layer) * .063));
  filter: brightness(calc(1 - var(--layer) * .13)) drop-shadow(10px 6px 6px #0204058c);
}
.versions {
  grid-area: versions;
  padding: 0;
  margin: 0;
  align-self: center;
  list-style: none;
}
.versions > li { --accent: var(--liftag-primary); }
.versions > li:nth-child(2) { --accent: #ecece8; }
.versions > li:nth-child(3) { --accent: #ff7447; }
.versions > li:nth-child(4) { --accent: #ffc96a; }
.planned {
  margin-top: clamp(22px, 3vw, 46px);
  margin-bottom: 12px;
  font: 650 16px/1.2 var(--liftag-font-body);
  color: var(--liftag-fg-mid);
}
.edition { --key: clamp(55px, 5.6vw, 82px); position: relative; border-top: 1px solid var(--liftag-rule); padding: 22px 0; }
.selected .edition { border-color: var(--accent); }
h3 { margin: 0; }
button {
  background: none;
  border: none;
  padding: 0;
  display: grid;
  grid-template-columns: var(--key) 1fr;
  text-align: left;
  color: inherit;
  font-size: clamp(28px, 3vw, 46px);
  font-stretch: 67%;
  cursor: pointer;
}
button::after { position: absolute; content: ''; inset: 0; }
button:focus-visible { outline: none; }
button:focus-visible::after { outline: 2px solid currentColor; outline-offset: 4px; }
button span { color: var(--accent); opacity: .63; }
.selected button span, button:hover span { opacity: 1; }
.selected button { color: var(--accent); }
ul {
  list-style: none;
  padding: 0;
  margin: 10px 0 0 var(--key);
  color: var(--liftag-fg-mid);
  font: 400 clamp(16px, 1.22vw, 19px)/1.44 var(--liftag-font-body);
  text-wrap: pretty;
}
ul li { display: inline; }
ul li + li::before { content: ' · '; margin-inline: .12em; }
@media (prefers-reduced-motion: no-preference) {
  .plates img { transition: transform .75s var(--ease-out-quint), filter .4s, z-index .28s; }
  button { transition: color .24s; }
  button span { transition: transform .4s var(--ease-out-expo), opacity .3s; }
  button:hover span { transform: translateX(5px); }
}
@media (max-width: 840px) {
  #roadmap { background: radial-gradient(ellipse 75% 30% at 47% 30%, #263438, transparent), var(--liftag-ink); }
  .container { display: block; }
  h2 { font-size: clamp(47px, 14vw, 98px); }
  .sleeve { width: min(81%, 358px); margin: 24px auto; }
  .edition { padding-block: 16px; }
  button { font-size: clamp(27px, 7vw, 40px); }
}
.detail { margin: 8px 0 0 var(--key); color: var(--liftag-chalk); font-size: clamp(16px, 1.22vw, 19px); line-height: 1.42; text-wrap: pretty; }
@media (prefers-reduced-motion: no-preference) {
  .detail { animation: settle .38s var(--ease-out-quint); }
}
@keyframes settle { from { opacity: 0; transform: translateY(6px); } }
</style>
