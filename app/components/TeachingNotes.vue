<script setup lang="ts">
import { site } from '~/content/site'

const c = useContent()
</script>

<template>
  <section class="sec">
    <div class="container pair">
      <div id="teaching">
        <h2 class="sec-title">{{ c.teaching.title }}</h2>
        <p class="body">{{ c.teaching.body }}</p>
        <p class="mono label">{{ c.teaching.coursesLabel }}</p>
        <ul class="courses">
          <li v-for="course in c.teaching.courses" :key="course">{{ course }}</li>
        </ul>
      </div>

      <div id="notes">
        <h2 class="sec-title">{{ c.notes.title }}</h2>
        <p class="empty">{{ c.notes.empty }}</p>
        <p class="body">
          {{ c.notes.body }}
          <a class="link" :href="site.linkedin" target="_blank" rel="noopener me">{{ c.notes.linkedin }}</a>.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 72px var(--pad); }
.sec-title { position: static; }
.body { margin-top: 28px; color: var(--fg-2); max-width: 32em; text-wrap: pretty; }
.label { margin-top: 32px; color: var(--fg-3); }
.courses { margin-top: 10px; max-width: 32em; }
.courses li { padding: 11px 0; border-top: 1px solid var(--line); font-weight: 500; }
.courses li:last-child { border-bottom: 1px solid var(--line); }

.empty {
  margin-top: 28px;
  font-size: clamp(24px, 2.6vw, 36px); font-weight: 600;
  font-variation-settings: 'wdth' 106; letter-spacing: -0.025em; line-height: 1.1;
}
.empty + .body { margin-top: 16px; }
.body a { color: var(--fg); }

@media (max-width: 820px) {
  .pair { grid-template-columns: minmax(0, 1fr); }
}
</style>
