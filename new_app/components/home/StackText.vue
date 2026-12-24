<script setup lang="ts">
import type { FittedLine } from '~/lib/training/fit'

defineProps<{ lines: FittedLine[] }>()
</script>

<template>
  <h1 class="stack-text">
    <span
      v-for="(line, i) in lines"
      :key="i"
      class="stack-text__line"
      :style="{ '--i': i, fontSize: `${(line.size * 100).toFixed(3)}cqi` }"
    >
      <Transition name="ink">
        <span
          :key="line.text"
          class="stack-text__ink"
          :style="{ '--wdth': line.width, marginLeft: `${line.inset.toFixed(4)}em` }"
        >{{ line.text }}</span>
      </Transition>{{ ' ' }}
    </span>
  </h1>
</template>

<style scoped>
@font-face {
  font-family: Anybody;
  font-weight: 900;
  font-stretch: 50% 150%;
  font-display: swap;
  src: url('/assets/fonts/anybody.woff2') format('woff2');
}
.stack-text {
  container-type: inline-size;
  margin: 0;
  font-family: Anybody, var(--liftag-font-nav);
  font-weight: 900;
  font-style: normal;
  text-transform: uppercase;
  font-kerning: none;
  text-align: left;
}
.stack-text__line {
  position: relative;
  display: block;
  height: .8em;
  line-height: .8;
  letter-spacing: .004em;
  white-space: nowrap;
  clip-path: inset(-.4em -.1em -.02em);
}
.stack-text__line:lang(sk) { height: .98em; line-height: .98; }
.stack-text__line:last-child { color: var(--liftag-primary); }
.stack-text__ink {
  display: inline-block;
  font-variation-settings: 'wdth' var(--wdth);
}
.ink-leave-active { position: absolute; inset: 0 auto auto 0; }
@media (prefers-reduced-motion: no-preference) {
  .stack-text__ink {
    transition:
      transform .9s var(--ease) calc(var(--i) * 70ms + 170ms),
      font-variation-settings 1.1s var(--ease) calc(var(--i) * 70ms + 230ms);
  }
  /* The server-rendered heading gets the same entrance as later scenes. */
  @starting-style {
    .stack-text__ink { transform: translate3d(0, 112%, 0); font-variation-settings: 'wdth' 50; }
  }
  .ink-enter-from, .ink-leave-to {
    transform: translate3d(0, 112%, 0);
    font-variation-settings: 'wdth' 50;
  }
  .ink-leave-active {
    transition-duration: .22s;
    transition-delay: 0s;
    transition-timing-function: var(--ease-in);
  }
}
</style>
