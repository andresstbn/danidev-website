<template>
  <span class="brand">DANIDEV<i aria-hidden="true" /></span>
</template>

<style scoped>
.brand {
  display: inline-flex; align-items: baseline; gap: 0.22em;
  font-weight: 800;
  font-variation-settings: 'wdth' 125;
  letter-spacing: -0.01em;
  line-height: 1;
}
.brand i {
  width: 0.42em; height: 0.42em;
  background: var(--signal);
  box-shadow: 0 0 0 1px var(--signal-edge);
}
</style>
