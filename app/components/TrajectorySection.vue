<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="trajectory" class="sec">
    <div class="container sec-grid">
      <h2 class="sec-title">{{ c.trajectory.title }}</h2>
      <div>
        <p class="sec-lede">{{ c.trajectory.lede }}</p>

        <ol class="roles">
          <li v-for="r in c.trajectory.roles" :key="r.org + r.from" class="role" :class="{ current: !r.to }">
            <p class="when mono">
              <span>{{ r.from }}</span>
              <span class="dash" aria-hidden="true" />
              <span>{{ r.to || c.trajectory.present }}</span>
            </p>
            <div class="who">
              <h3>{{ r.org }}</h3>
              <p>{{ r.role }}</p>
              <p class="place mono">{{ r.place }}</p>
            </div>
            <p class="body">{{ r.body }}</p>
          </li>
        </ol>

        <h3 class="sub">{{ c.trajectory.foundationsTitle }}</h3>
        <ul class="foundations">
          <li v-for="f in c.trajectory.foundations" :key="f.degree">
            <p class="mono year">{{ f.year }}</p>
            <h4>{{ f.degree }}</h4>
            <p class="school">{{ f.school }}</p>
            <p v-if="f.note" class="note">{{ f.note }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.roles { margin-top: clamp(48px, 6vw, 88px); }
.role {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr) minmax(0, 4fr);
  gap: 10px var(--pad);
  padding: 26px 0 30px;
  border-top: 1px solid var(--line);
}
.when { display: flex; align-items: center; align-self: start; gap: 8px; color: var(--fg-3); padding-top: 4px; white-space: nowrap; }
.dash { width: 14px; height: 1px; background: currentColor; }
.current .when { color: var(--fg); }
.current .when::before { content: ''; width: 7px; height: 7px; background: var(--signal); box-shadow: 0 0 0 1px var(--signal-edge); margin-right: 2px; }

.who h3 { font-size: 20px; font-weight: 640; font-variation-settings: 'wdth' 106; letter-spacing: -0.015em; line-height: 1.2; }
.who p { color: var(--fg-2); font-size: 16px; margin-top: 3px; }
.who .place { color: var(--fg-3); font-size: 12.5px; margin-top: 8px; }
.body { color: var(--fg-2); font-size: 16px; line-height: 1.55; text-wrap: pretty; }

.sub {
  margin-top: clamp(56px, 7vw, 96px);
  font-size: 15px; font-weight: 600; font-variation-settings: 'wdth' 112;
}
.foundations {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px var(--pad);
  margin-top: 18px; padding-top: 26px; border-top: 1px solid var(--line-strong);
}
.year { color: var(--fg-3); }
h4 { margin: 8px 0 0; font-size: 21px; font-weight: 640; font-variation-settings: 'wdth' 106; letter-spacing: -0.018em; line-height: 1.15; text-wrap: balance; }
.school { margin-top: 6px; color: var(--fg-2); font-size: 15px; }
.note { margin-top: 14px; color: var(--fg-2); font-size: 15px; line-height: 1.5; text-wrap: pretty; }

@media (max-width: 1080px) {
  .role { grid-template-columns: minmax(0, 2fr) minmax(0, 7fr); }
  .body { grid-column: 2; }
}
@media (max-width: 820px) {
  .role { grid-template-columns: minmax(0, 1fr); }
  .body { grid-column: auto; }
  .foundations { grid-template-columns: minmax(0, 1fr); }
}
</style>
