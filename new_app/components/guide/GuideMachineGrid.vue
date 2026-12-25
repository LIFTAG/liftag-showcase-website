<script setup lang="ts">
import type { MachineCard } from '~/utils/guideData'
import { en, sk } from '~/i18n/messages/guides'

defineProps<{ machines: MachineCard[] }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()
</script>

<template>
  <ul class="machine-grid">
    <li v-for="machine in machines" :key="machine.slug">
      <a :href="href(machine.entryPath)">
        <img :src="machine.photo" :srcset="machine.srcset" sizes="(max-width: 700px) 46vw, 260px" width="960" height="540" loading="lazy" decoding="async" :alt="machine.alt">
        <h3>{{ machine.name }}</h3>
        <p>{{ machine.muscles }}</p>
        <span v-if="machine.firstMonth" class="machine-first">{{ t('guides.machines.firstMonth') }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.machine-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 30px 20px; margin: 0; padding: 0; list-style: none; }
.machine-grid a { display: block; color: inherit; text-decoration: none; }
.machine-grid img { display: block; width: 100%; height: auto; border: 1px solid var(--guide-line); border-radius: 12px; background: #000; filter: brightness(1.45) contrast(.96); transition: border-color .2s; }
.machine-grid h3 { margin: 12px 0 0; font-family: var(--liftag-font-headline); font-size: 17px; font-weight: 500; line-height: 1.3; letter-spacing: -.02em; }
.machine-grid p { margin: 4px 0 0; color: var(--guide-soft); font-size: 13px; line-height: 1.5; }
.machine-first { display: inline-block; margin-top: 8px; color: var(--liftag-primary); font-size: 12px; }
.machine-grid a:hover img { border-color: var(--liftag-primary); }
@media (max-width: 960px) { .machine-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 700px) { .machine-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 14px; } .machine-grid h3 { font-size: 15px; } }
</style>
