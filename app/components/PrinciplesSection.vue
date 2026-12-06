<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="principles" class="principles">
    <div class="container">
      <div class="head grid">
        <h2 class="label">{{ c.principles.title }}</h2>
        <p>{{ c.principles.lede }}</p>
      </div>

      <ul>
        <li v-for="p in c.principles.items" :key="p.t" class="grid">
          <h3>{{ p.t }}</h3>
          <p>{{ p.d }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* The one inverted band on the page, and its loudest passage. */
.principles {
  padding: clamp(88px, 11vw, 176px) 0 clamp(96px, 12vw, 200px);
  background: var(--inv-bg);
  color: var(--inv-fg);
}
.principles ::selection { background: var(--inv-fg); color: var(--inv-bg); }

.head { row-gap: 20px; align-items: baseline; }
.head .label { grid-column: 1 / span 6; }
.head p { grid-column: 7 / -1; color: var(--inv-fg-2); font-size: clamp(17px, 1.4vw, 20px); max-width: 28em; }

ul { margin-top: clamp(56px, 8vw, 128px); display: grid; gap: clamp(56px, 7.6vw, 124px); }
li { row-gap: clamp(16px, 1.8vw, 28px); }
h3 {
  grid-column: 1 / -1;
  font-size: clamp(38px, 6.7vw, 104px);
  font-weight: 680;
  letter-spacing: -0.046em;
  line-height: 0.95;
  max-width: 13.2em;
  text-wrap: balance;
}
li p {
  grid-column: 7 / span 5;
  color: var(--inv-fg-2); font-size: clamp(16px, 1.3vw, 19px); line-height: 1.45;
  max-width: 30em; text-wrap: pretty;
}

/* Reading focus: a position is at full strength while it crosses the middle of the screen. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    li {
      animation: focus linear both;
      animation-timeline: view();
      animation-range: entry 0% exit 100%;
    }
  }
}
@keyframes focus {
  0% { opacity: 0.2; }
  24%, 72% { opacity: 1; }
  100% { opacity: 0.2; }
}

@media (max-width: 760px) {
  .head .label, .head p, li p { grid-column: 1 / -1; }
  h3 { letter-spacing: -0.04em; line-height: 0.98; }
}
</style>
