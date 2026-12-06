<script setup lang="ts">
import { site } from '~/content/site'

const c = useContent()
</script>

<template>
  <footer class="foot">
    <div class="container inner">
      <BrandMark class="mark" />
      <span>{{ c.footer.colophon }}</span>
      <span>© 2026 {{ site.name }}</span>
    </div>
  </footer>
</template>

<style scoped>
.foot { padding: 20px 0 36px; color: var(--fg-3); font-size: 14px; }
.inner { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px 32px; }
.mark { font-family: var(--font-sans); font-size: 14px; color: var(--fg); }
</style>
