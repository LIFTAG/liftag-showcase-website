<script setup lang="ts">
import { en, sk } from '~/i18n/messages/discovery'
import '~/assets/css/discovery.css'
import '~/assets/css/gym-workouts.css'
/**
 * A gym's own page. There is no site navigation here, so nothing competes with
 * the gym's name; each view brings the bar it needs.
 */
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
useHead({ htmlAttrs: { class: 'gw-document' } })
</script>
<template>
  <a class="gw-skip" href="#discovery-content">{{ t('skip') }}</a>
  <div class="discovery-root gw-root"><slot /></div>
</template>
<style scoped>
.gw-skip {
  position: fixed;
  top: calc(8px + var(--liftag-safe-top));
  left: 16px;
  z-index: 101;
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--liftag-primary);
  color: #101405;
  transform: translateY(-300%);
}
.gw-skip:focus {
  transform: none;
}
</style>
