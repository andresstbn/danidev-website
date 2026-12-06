<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="beyond" class="sec">
    <div class="container grid">
      <figure>
        <NuxtImg
          src="/img/portrait.jpg" :alt="c.beyond.photoAlt"
          width="480" height="640" sizes="90vw md:440px" format="webp" quality="82" loading="lazy"
        />
        <figcaption class="small">{{ c.beyond.photoCaption }}</figcaption>
      </figure>
      <div class="text">
        <h2 class="label">{{ c.beyond.title }}</h2>
        <p class="lede">{{ c.beyond.body }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sec { padding-bottom: clamp(24px, 3vw, 48px); }
.grid { row-gap: 40px; align-items: end; }
figure { grid-column: 1 / span 4; position: relative; }
figure :deep(img) {
  width: 100%; height: auto; aspect-ratio: 3 / 4; object-fit: cover;
  filter: grayscale(1) contrast(1.06);
  transition: filter 0.7s var(--ease);
}
figure:hover :deep(img) { filter: none; }
figcaption { margin-top: 10px; }
.text { grid-column: 6 / span 7; padding-bottom: 34px; }
.lede { margin-top: clamp(20px, 2.4vw, 36px); font-size: clamp(22px, 2.5vw, 38px); max-width: 21em; }

@media (max-width: 900px) {
  figure { grid-column: 1 / span 8; }
  .text { grid-column: 1 / -1; padding-bottom: 0; }
}
</style>
