<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="principles" class="principles">
    <div class="container sec-grid">
      <h2 class="sec-title">{{ c.principles.title }}</h2>
      <div>
        <p class="sec-lede">{{ c.principles.lede }}</p>
        <ul>
          <li v-for="p in c.principles.items" :key="p.t">
            <h3>{{ p.t }}</h3>
            <p>{{ p.d }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The one inverted band on the page. */
.principles {
  padding: clamp(72px, 10vw, 136px) 0;
  background: var(--inv-bg);
  color: var(--inv-fg);
}
.principles :deep(::selection), .principles ::selection { background: var(--inv-fg); color: var(--inv-bg); }
.sec-title::before { background: var(--inv-fg); }
.sec-lede { color: var(--inv-fg-2); }

ul { margin-top: clamp(40px, 5vw, 72px); }
li {
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 4fr); gap: 12px var(--pad);
  align-items: end;
  padding: clamp(24px, 3vw, 40px) 0;
  border-top: 1px solid var(--inv-line);
}
li:last-child { padding-bottom: 0; }
h3 {
  font-size: clamp(27px, 3.5vw, 50px);
  font-weight: 640;
  font-variation-settings: 'wdth' 100;
  letter-spacing: -0.032em;
  line-height: 1.02;
  text-wrap: balance;
}
li p { color: var(--inv-fg-2); font-size: 16px; line-height: 1.5; max-width: 30em; text-wrap: pretty; padding-bottom: 0.25em; }

@media (max-width: 820px) {
  li { grid-template-columns: minmax(0, 1fr); }
}
</style>
