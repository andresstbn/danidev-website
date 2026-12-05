<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="practice" class="sec">
    <div class="container sec-grid">
      <h2 class="sec-title">{{ c.practice.title }}</h2>
      <div>
        <p class="sec-lede">{{ c.practice.lede }}</p>

        <div class="areas">
          <article v-for="a in c.practice.areas" :key="a.name" class="area">
            <h3>{{ a.name }}</h3>
            <div>
              <p class="body">{{ a.body }}</p>
              <dl class="evidence">
                <div>
                  <dt class="mono">{{ c.practice.keys.practiced }}</dt>
                  <dd>{{ a.practiced }}</dd>
                </div>
                <div v-if="a.exploring">
                  <dt class="mono">{{ c.practice.keys.exploring }}</dt>
                  <dd>{{ a.exploring }}</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.areas { margin-top: clamp(48px, 6vw, 88px); }
.area {
  display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 5fr); gap: 16px var(--pad);
  padding: clamp(28px, 3.4vw, 44px) 0;
  border-top: 1px solid var(--line);
}
.area:last-child { padding-bottom: 0; }
h3 {
  font-size: clamp(26px, 2.9vw, 40px);
  font-weight: 620;
  font-variation-settings: 'wdth' 108;
  letter-spacing: -0.025em;
  line-height: 1.05;
  text-wrap: balance;
}
.body { color: var(--fg-2); max-width: 34em; text-wrap: pretty; }
.evidence { display: grid; gap: 10px; margin-top: 22px; max-width: 34em; }
.evidence div { display: grid; grid-template-columns: 8.5em minmax(0, 1fr); gap: 12px; align-items: baseline; }
.evidence dt { color: var(--fg-3); }
.evidence dd { font-size: 15px; line-height: 1.45; }

@media (max-width: 820px) {
  .area { grid-template-columns: minmax(0, 1fr); }
  .evidence div { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
</style>
