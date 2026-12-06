<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="trajectory" class="sec">
    <div class="container">
      <h2 class="label">{{ c.trajectory.title }}</h2>
      <p class="lede">{{ c.trajectory.lede }}</p>

      <ol class="roles">
        <li v-for="r in c.trajectory.roles" :key="r.org + r.from" class="role grid" :class="{ current: !r.to }">
          <p class="when">
            <span>{{ r.from }}</span>
            <span class="dash" aria-hidden="true" />
            <span>{{ r.to || c.trajectory.present }}</span>
          </p>
          <div class="who">
            <h3>{{ r.org }}</h3>
            <p>{{ r.role }}</p>
            <p class="small">{{ r.place }}</p>
          </div>
          <p class="body">{{ r.body }}</p>
        </li>
      </ol>

      <div class="foundations grid">
        <h3 class="label">{{ c.trajectory.foundationsTitle }}</h3>
        <ul>
          <li v-for="f in c.trajectory.foundations" :key="f.degree" :class="{ minor: !f.note }">
            <h4>{{ f.degree }}</h4>
            <p class="school">{{ f.school }}, {{ f.year }}</p>
            <p v-if="f.note" class="note">{{ f.note }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lede { margin-top: clamp(24px, 3vw, 44px); max-width: 25em; font-size: clamp(23px, 2.5vw, 38px); }

/* An index: years, names, and what was done. Read down the middle column. */
.roles { margin-top: clamp(64px, 8vw, 128px); border-bottom: 1px solid var(--line); }
.role {
  row-gap: 14px;
  padding: clamp(22px, 2.4vw, 34px) 0 clamp(26px, 2.8vw, 40px);
  border-top: 1px solid var(--line);
}
.when {
  grid-column: 1 / span 2;
  display: flex; align-items: center; gap: 8px; align-self: start;
  padding-top: 0.5em;
  font-size: 14.5px; font-variant-numeric: tabular-nums; color: var(--fg-3); white-space: nowrap;
}
.dash { width: 12px; height: 1px; background: currentColor; }
.current .when { color: var(--fg); }
.current .when::before {
  content: ''; width: 7px; height: 7px; margin-right: 4px;
  background: var(--signal); box-shadow: 0 0 0 1px var(--signal-edge);
}

.who { grid-column: 3 / span 4; }
.who h3 {
  font-size: clamp(22px, 2.15vw, 31px); font-weight: 640;
  letter-spacing: -0.028em; line-height: 1.08; text-wrap: balance;
  max-width: 13em;
}
.who p { margin-top: 8px; color: var(--fg-2); font-size: 16px; line-height: 1.35; }
.who .small { margin-top: 2px; color: var(--fg-3); font-size: 14.5px; }
.body { grid-column: 7 / -1; color: var(--fg-2); font-size: 16px; line-height: 1.52; max-width: 40em; text-wrap: pretty; padding-top: 0.3em; }
.current .body { color: var(--fg); }

.foundations { margin-top: clamp(72px, 9vw, 144px); row-gap: 28px; align-items: baseline; }
.foundations .label { grid-column: 1 / span 2; }
.foundations ul {
  grid-column: 3 / -1;
  display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 4fr) minmax(0, 2fr); gap: 40px var(--gap);
  align-items: baseline;
}
h4 {
  font-size: clamp(24px, 2.5vw, 36px); font-weight: 640;
  letter-spacing: -0.03em; line-height: 1.04; text-wrap: balance;
  max-width: 11em;
}
.school { margin-top: 12px; font-size: 15px; line-height: 1.4; color: var(--fg-3); }
.note { margin-top: 18px; color: var(--fg-2); font-size: 16px; line-height: 1.5; max-width: 26em; text-wrap: pretty; }
.minor h4 { font-size: 19px; letter-spacing: -0.015em; line-height: 1.2; }

@media (max-width: 1000px) {
  .who { grid-column: 3 / -1; }
  .body { grid-column: 3 / -1; }
  .foundations ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .when, .who, .body, .foundations .label, .foundations ul { grid-column: 1 / -1; }
  .when { padding-top: 0; }
  .foundations ul { grid-template-columns: minmax(0, 1fr); }
}
</style>
