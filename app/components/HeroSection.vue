<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section class="hero">
    <div class="container">
      <h1>
        <span v-for="(l, i) in c.hero.lines" :key="i" class="line" :style="{ '--fit': l.fit, '--i': i }">
          <span>{{ l.text }}</span>
        </span>
      </h1>

      <div class="below">
        <p class="lede">{{ c.hero.lede }}</p>
        <dl class="facts mono">
          <div v-for="f in c.hero.facts" :key="f.k">
            <dt>{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>
      </div>

      <ControlLoop />
    </div>
  </section>
</template>

<style scoped>
.hero { padding: clamp(32px, 4.6vw, 68px) 0 clamp(64px, 8vw, 112px); }

/* Each line is scaled to span the full measure, like a poster. */
h1 {
  container-type: inline-size;
  font-weight: 700;
  font-variation-settings: 'wdth' 112;
  letter-spacing: -0.035em;
  line-height: 0.98;
}
.line {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  font-size: calc(100cqi / var(--fit));
  padding-bottom: 0.08em;
}
.line > span {
  display: inline-block;
  animation: rise 0.9s var(--ease) both;
  animation-delay: calc(var(--i) * 0.12s + 0.05s);
}
@keyframes rise { from { transform: translateY(108%); } }

.below {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: var(--pad);
  align-items: end;
  margin-top: clamp(28px, 4vw, 56px);
  animation: appear 0.8s 0.45s both;
}
@keyframes appear { from { opacity: 0; } }

.lede { font-size: clamp(17px, 1.45vw, 20px); line-height: 1.5; color: var(--fg-2); max-width: 36em; text-wrap: pretty; }

.facts { display: grid; gap: 7px; justify-self: end; width: min(100%, 420px); }
.facts div { display: grid; grid-template-columns: 5.5em 1fr; gap: 12px; padding-top: 7px; border-top: 1px solid var(--line); }
.facts dt { color: var(--fg-3); }

@media (max-width: 820px) {
  .line { white-space: normal; font-size: clamp(38px, 12.4vw, 76px); }
  .line + .line { margin-top: 0.14em; }
  .below { grid-template-columns: minmax(0, 1fr); }
  .facts { justify-self: start; width: 100%; }
}
</style>
