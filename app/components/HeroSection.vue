<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section class="hero">
    <div class="container inner">
      <div class="top grid">
        <p class="intro">{{ c.hero.lede }}</p>
        <dl class="facts">
          <div v-for="f in c.hero.facts" :key="f.k">
            <dt>{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>
      </div>

      <h1>
        <span v-for="(l, i) in c.hero.lines" :key="i" class="line" :style="{ '--fit': l.fit, '--i': i }">
          <span>{{ l.text }}</span>
        </span>
      </h1>
    </div>
  </section>
</template>

<style scoped>
/* One screen: the introduction sits at the top, the statement stands on the fold. */
.inner {
  display: flex; flex-direction: column;
  min-height: min(calc(100svh - var(--nav-h)), 940px);
  padding-top: clamp(28px, 4.4vw, 72px);
  padding-bottom: clamp(20px, 2.6vw, 40px);
}

.top { row-gap: 32px; animation: appear 0.9s 0.5s both; }
@keyframes appear { from { opacity: 0; } }
.intro {
  grid-column: 1 / span 6;
  font-size: clamp(18px, 1.5vw, 22px); line-height: 1.42; letter-spacing: -0.008em;
  max-width: 33em; text-wrap: pretty;
}
.facts { grid-column: 9 / -1; display: grid; gap: 6px; align-content: start; font-size: 15px; line-height: 1.4; }
.facts div { display: grid; grid-template-columns: 4.2em minmax(0, 1fr); gap: 12px; }
.facts dt { color: var(--fg-3); }

/* Each line is set to the full measure. The first is heavy, the second light:
   the thing that is built, and the method behind it. */
h1 {
  container-type: inline-size;
  margin-top: auto; padding-top: clamp(56px, 8vw, 120px);
  line-height: 0.94;
}
.line {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  font-size: calc(100cqi / var(--fit));
  font-weight: 720;
  letter-spacing: -0.04em;
  padding-bottom: 0.1em;
}
.line + .line { font-weight: 300; letter-spacing: -0.035em; margin-top: 0.04em; }
/* On load the letters widen until the line reaches the measure. */
.line > span {
  display: inline-block;
  font-variation-settings: 'wdth' 112;
  animation: rise 1s var(--ease) both, widen 1.5s cubic-bezier(0.3, 0, 0.1, 1) both;
  animation-delay: calc(var(--i) * 0.14s + 0.05s);
}
@keyframes rise { from { transform: translateY(104%); } }
@keyframes widen { from { font-variation-settings: 'wdth' 62; } }

@media (max-width: 900px) {
  .intro { grid-column: 1 / -1; }
  .facts { grid-column: 1 / -1; }
  .line { white-space: normal; font-size: clamp(44px, 14.4vw, 96px); letter-spacing: -0.045em; }
  .line + .line { font-size: clamp(30px, 9.4vw, 64px); margin-top: 0.22em; line-height: 1; }
}
</style>
