<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="practice" class="sec">
    <div class="container">
      <h2 class="label">{{ c.practice.title }}</h2>
      <p class="lede">{{ c.practice.lede }}</p>

      <div class="areas">
        <article v-for="a in c.practice.areas" :key="a.name">
          <h3>{{ a.name }}</h3>
          <p class="body">{{ a.body }}</p>
          <dl>
            <div>
              <dt>{{ c.practice.keys.practiced }}</dt>
              <dd>{{ a.practiced }}</dd>
            </div>
            <div v-if="a.exploring">
              <dt>{{ c.practice.keys.exploring }}</dt>
              <dd>{{ a.exploring }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lede { margin-top: clamp(24px, 3vw, 44px); max-width: 25em; font-size: clamp(23px, 2.5vw, 38px); }

/* Four areas on an open two-by-two: a rule above each, nothing around it. */
.areas {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(56px, 6.4vw, 104px) var(--gap);
  margin-top: clamp(64px, 8vw, 128px);
}
article {
  display: grid; grid-template-rows: subgrid; grid-row: span 3; row-gap: 0;
  border-top: 1px solid var(--line-strong);
  padding-top: 20px;
  padding-right: clamp(0px, 4vw, 72px);
}
h3 {
  font-size: clamp(28px, 3.1vw, 46px);
  font-weight: 640;
  letter-spacing: -0.032em;
  line-height: 1.02;
  text-wrap: balance;
}
.body { margin-top: 18px; max-width: 33em; text-wrap: pretty; }

dl { display: grid; gap: 16px; align-content: start; margin-top: 28px; max-width: 33em; font-size: 15px; line-height: 1.45; }
dt { color: var(--fg-3); }
dd { margin-top: 2px; color: var(--fg-2); text-wrap: pretty; }

@media (max-width: 760px) {
  .areas { grid-template-columns: minmax(0, 1fr); }
  article { display: block; padding-right: 0; }
}
</style>
