<script setup lang="ts">
import { site } from '~/content/site'

const c = useContent()
</script>

<template>
  <section id="teaching" class="band">
    <div class="container grid">
      <div class="main">
        <h2 class="label">{{ c.teaching.title }}</h2>
        <p class="statement">{{ c.teaching.body }}</p>
      </div>

      <div class="side">
        <h3 class="small">{{ c.teaching.coursesLabel }}</h3>
        <ul>
          <li v-for="course in c.teaching.courses" :key="course">{{ course }}</li>
        </ul>

        <div id="notes" class="notes">
          <h3 class="small">{{ c.notes.title }}</h3>
          <p>
            {{ c.notes.empty }} {{ c.notes.body }}
            <a class="link" :href="site.linkedin" target="_blank" rel="noopener me">{{ c.notes.linkedin }}</a>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* A quiet passage on the raised surface: one paragraph, one short list. */
.band { background: var(--surface); padding: clamp(80px, 9.5vw, 152px) 0; }
.grid { row-gap: 56px; }
.main { grid-column: 1 / span 7; }
.statement {
  margin-top: clamp(24px, 3vw, 44px);
  font-size: clamp(21px, 2.15vw, 32px); line-height: 1.24; letter-spacing: -0.018em; font-weight: 440;
  text-wrap: pretty;
}
.side { grid-column: 9 / -1; align-self: end; }
h3.small { font-weight: 400; }
ul { margin-top: 10px; }
li { font-size: clamp(19px, 1.6vw, 23px); font-weight: 560; letter-spacing: -0.02em; line-height: 1.42; }
.notes { margin-top: clamp(36px, 4vw, 56px); }
.notes p { margin-top: 10px; color: var(--fg-2); font-size: 16px; max-width: 28em; text-wrap: pretty; }
.notes a { color: var(--fg); }

@media (max-width: 900px) {
  .main, .side { grid-column: 1 / -1; }
}
</style>
