<script setup lang="ts">
import { en, sk } from '~/i18n/messages/homeStart'
import { en as partsEn, sk as partsSk } from '~/i18n/messages/machineParts'

const { t } = useI18n({ useScope: 'local', messages: { en: { ...en, ...partsEn }, sk: { ...sk, ...partsSk } } })
const { href } = useSiteLocale()

const PARTS = [
  { id: 'legs', photo: 'leg-press-machine' },
  { id: 'glutes', photo: 'hip-thrust-machine' },
  { id: 'back', photo: 'lat-pulldown-machine' },
  { id: 'chest', photo: 'chest-press-machine' },
  { id: 'shoulders', photo: 'lateral-raise-machine' },
  { id: 'arms', photo: 'preacher-curl-machine' },
  { id: 'abs', photo: 'seated-ab-crunch-machine' },
  { id: 'cardio', photo: 'elliptical-machine' },
]

const LINKS = [
  { id: 'plans', path: '/workout-plans' },
  { id: 'generator', path: '/tools/workout-plan-generator' },
  { id: 'weight', path: '/tools/starting-weight-calculator' },
  { id: 'firstDay', path: '/journal/first-day-at-the-gym' },
]
</script>

<template>
  <section id="start" class="home-start" aria-labelledby="home-start-title">
    <div class="container">
      <header class="home-start-head">
        <h2 id="home-start-title" class="display home-start-title reveal plate-title">
          <span class="plate-wipe" v-html="t('homeStart.title')" />
        </h2>
        <p class="reveal">{{ t('homeStart.lead') }}</p>
      </header>

      <div class="home-start-machines reveal">
        <div class="home-start-row">
          <h3>{{ t('homeStart.machines') }}</h3>
          <a :href="href('/gym-machine-names')">{{ t('homeStart.allMachines') }}</a>
        </div>
        <ul>
          <li v-for="part in PARTS" :key="part.id">
            <a :href="href(`/gym-machine-names/${part.id}`)">
              <img
                :src="`/assets/gym-machines/${part.photo}-480.webp`"
                width="480"
                height="270"
                loading="lazy"
                decoding="async"
                alt=""
              >
              <span>{{ t(`machineParts.${part.id}`) }}</span>
            </a>
          </li>
        </ul>
      </div>

      <ul class="home-start-links reveal">
        <li v-for="link in LINKS" :key="link.id">
          <a :href="href(link.path)">
            <strong>{{ t(`homeStart.links.${link.id}`) }}</strong>
            <span>{{ t(`homeStart.links.${link.id}Body`) }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.home-start {
  padding: 120px 0;
  border-top: 1px solid var(--liftag-border-soft);
  background: #050607;
}

.home-start-head {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 24px clamp(28px, 5vw, 72px);
  align-items: end;
}

.home-start-title {
  max-width: 12ch;
  font-size: clamp(36px, 4.4vw, 64px);
}

.home-start-head p {
  max-width: 46ch;
  margin: 0;
  color: rgba(255, 255, 255, 0.68);
  font-size: 17px;
  line-height: 1.6;
}

.home-start-machines {
  margin: 56px 0;
}

.home-start-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 18px;
}

.home-start-row h3 {
  margin: 0;
  font-family: var(--liftag-font-headline);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.home-start-row a {
  color: var(--liftag-primary);
  font-size: 15px;
  text-underline-offset: 4px;
}

.home-start ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.home-start-machines ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px 18px;
}

.home-start-machines li a {
  display: block;
  color: inherit;
  text-decoration: none;
}

.home-start-machines img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--liftag-border-soft);
  border-radius: 12px;
  background: #000;
  filter: brightness(1.45) contrast(0.96);
  transition: border-color 0.2s;
}

.home-start-machines li span {
  display: block;
  margin-top: 10px;
  font-size: 15px;
  font-weight: 500;
}

.home-start-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(28px, 5vw, 72px);
}

.home-start-links a {
  display: grid;
  gap: 6px;
  height: 100%;
  padding: 22px 0;
  border-top: 1px solid var(--liftag-border-soft);
  color: inherit;
  text-decoration: none;
}

.home-start-links strong {
  font-family: var(--liftag-font-headline);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  transition: color 0.2s;
}

.home-start-links span {
  color: rgba(255, 255, 255, 0.62);
  font-size: 15px;
  line-height: 1.55;
}

.home-start-machines li a:hover img,
.home-start-machines li a:focus-visible img {
  border-color: var(--liftag-primary);
}

.home-start-links a:hover strong,
.home-start-links a:focus-visible strong {
  color: var(--liftag-primary);
}

@media (max-width: 860px) {
  .home-start {
    padding: 88px 0;
  }

  .home-start-head,
  .home-start-links {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-start-machines ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 12px;
  }
}
</style>
