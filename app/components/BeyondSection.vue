<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="beyond" class="sec">
    <div class="container sec-grid">
      <h2 class="sec-title">{{ c.beyond.title }}</h2>
      <div class="row">
        <figure>
          <NuxtImg
            src="/img/portrait.jpg" :alt="c.beyond.photoAlt"
            width="480" height="640" sizes="320px md:400px" format="webp" quality="80" loading="lazy"
          />
          <figcaption class="mono">{{ c.beyond.photoCaption }}</figcaption>
        </figure>
        <p class="sec-lede">{{ c.beyond.body }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.row { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 6fr); gap: 32px var(--pad); align-items: end; }
figure { max-width: 320px; }
figure :deep(img) {
  width: 100%; height: auto; aspect-ratio: 3 / 4; object-fit: cover;
  filter: grayscale(1) contrast(1.08);
  transition: filter 0.6s var(--ease);
}
figure:hover :deep(img) { filter: none; }
figcaption { margin-top: 10px; color: var(--fg-3); }
.sec-lede { font-size: clamp(20px, 2.1vw, 28px); padding-bottom: 1.6em; }

@media (max-width: 820px) {
  .row { grid-template-columns: minmax(0, 1fr); }
  .sec-lede { padding-bottom: 0; }
}
</style>
