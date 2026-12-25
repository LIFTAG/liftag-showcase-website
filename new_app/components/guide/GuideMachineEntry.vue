<script setup lang="ts">
import type { MachineView } from '~/utils/guideData'
import { en, sk } from '~/i18n/messages/guides'

withDefaults(defineProps<{ machine: MachineView, eager?: boolean }>(), { eager: false })
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()
</script>

<template>
  <section :id="machine.slug" class="machine-entry">
    <div class="machine-media">
      <img :src="machine.photo" :srcset="machine.srcset" sizes="(max-width: 860px) 100vw, 440px" width="960" height="540" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async" :alt="machine.alt">
    </div>
    <div class="machine-copy">
      <h3>{{ machine.name }}</h3>
      <p v-if="machine.alsoCalled.length" class="machine-also">{{ t('guides.machines.alsoInline') }}: {{ machine.alsoCalled.join(', ') }}</p>
      <p v-if="machine.firstMonth" class="machine-first">{{ t('guides.machines.firstMonth') }}</p>
      <dl>
        <dt>{{ t('guides.machines.trains') }}</dt>
        <dd>{{ machine.muscles }}</dd>
        <dt>{{ t('guides.machines.spot') }}</dt>
        <dd>{{ machine.spot }}</dd>
        <dt>{{ t('guides.machines.setup') }}</dt>
        <dd><ol><li v-for="step in machine.setup" :key="step">{{ step }}</li></ol></dd>
        <dt>{{ t('guides.machines.mistake') }}</dt>
        <dd>{{ machine.mistake }}</dd>
      </dl>
      <p class="machine-links">
        <a :href="href(machine.exercisePath)">{{ t('guides.machines.technique') }}</a>
        <a :href="href(machine.machinePath)">{{ t('guides.machines.page') }}</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.machine-entry { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 20px 40px; padding: 40px 0; border-top: 1px solid var(--guide-line); scroll-margin-top: calc(var(--liftag-nav-h) + 8px); }
.machine-media img { position: sticky; top: calc(var(--liftag-nav-h) + 24px); display: block; width: 100%; height: auto; border: 1px solid var(--guide-line); border-radius: 14px; background: #000; filter: brightness(1.45) contrast(.96); }
.machine-entry h3 { margin: 0; font-family: var(--liftag-font-headline); font-size: clamp(22px, 2.6vw, 28px); font-weight: 500; line-height: 1.2; letter-spacing: -.03em; }
.machine-also { margin: 6px 0 0; color: oklch(68% .008 115); font-size: 14px; line-height: 1.5; }
.machine-first { margin: 10px 0 0; color: var(--liftag-primary); font-size: 13px; font-weight: 600; }
.machine-entry dl { margin: 18px 0 0; }
.machine-entry dt { margin-top: 16px; font-size: 14px; font-weight: 600; }
.machine-entry dd { max-width: 66ch; margin: 4px 0 0; color: var(--guide-soft); font-size: 15px; line-height: 1.65; }
.machine-entry ol { margin: 0; padding-left: 20px; }
.machine-entry li { margin-bottom: 4px; }
.machine-links { display: flex; flex-wrap: wrap; gap: 4px 24px; margin: 18px 0 0; }
.machine-links a { padding: 8px 0; color: var(--liftag-primary); font-size: 14px; text-decoration: underline; text-decoration-color: rgba(204, 255, 0, .4); text-underline-offset: 3px; }
@media (max-width: 860px) {
  .machine-entry { grid-template-columns: minmax(0, 1fr); padding: 32px 0; }
  .machine-media img { position: static; }
}
@media print { .machine-entry { break-inside: avoid; } }
</style>
