<script setup lang="ts">
const c = useContent()
</script>

<template>
  <div>
    <a class="skip mono" href="#main">{{ c.nav.skip }}</a>
    <SiteNav />
    <main id="main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.skip {
  position: fixed; top: 8px; left: 8px; z-index: 100;
  padding: 10px 14px;
  background: var(--signal); color: var(--carbon);
  transform: translateY(-200%);
}
.skip:focus { transform: none; }
</style>
