<template>
  <span class="dv-mark">
    <img src="/assets/logo.svg" width="42" height="42" alt="" />
    <span>LIFTAG <span class="dv-mark__dev">DEV</span></span>
  </span>
</template>

<style scoped>
.dv-mark {
  display: inline-flex;
  align-items: center;
  font: 850 1.65rem/.97 var(--liftag-font-body);
  letter-spacing: -.05em;
  white-space: nowrap;
}
.dv-mark img {
  width: 1.56em;
  height: 1.56em;
  margin-right: .25em;
  filter: brightness(0) saturate(100%) invert(86%) sepia(92%) saturate(1649%) hue-rotate(15deg) brightness(108%);
}
.dv-mark__dev { color: var(--dv-accent); font-weight: 580; }
@media (max-width: 760px) {
  .dv-mark { font-size: 1.27rem; }
}
</style>
