<script setup lang="ts">
import { site, type LocaleCode } from '~/content/site'

definePageMeta({ layout: false })

const c = useContent()
const { locale } = useI18n()
const localePath = useLocalePath()

const pdf = computed(() => site.cvPdf[locale.value as LocaleCode])
// Teaching runs alongside industry work, so it is listed after the engineering roles.
const roles = computed(() => {
  const all = c.value.trajectory.roles.map((r, i) => ({ ...r, period: c.value.cv.periods[i]!, points: c.value.cv.highlights[i]! }))
  return [...all.filter((_, i) => i !== 1), all[1]!]
})
const education = computed(() => c.value.trajectory.foundations.slice(0, 2))
const cert = computed(() => c.value.trajectory.foundations[2]!)
const print = () => window.print()
</script>

<template>
  <div class="sheet-wrap">
    <div class="bar mono">
      <NuxtLink :to="localePath('/')">{{ c.cv.back }}</NuxtLink>
      <span>
        <a :href="pdf" download>{{ c.cv.download }}</a>
        <button type="button" @click="print">{{ c.cv.print }}</button>
      </span>
    </div>

    <article class="sheet">
      <header>
        <div>
          <h1>{{ site.name }}</h1>
          <p class="job">{{ c.meta.jobTitle }}</p>
        </div>
        <ul class="mono">
          <li>{{ site.email }}</li>
          <li>danidev.co</li>
          <li>linkedin.com/in/andresstbn</li>
          <li>github.com/andresstbn</li>
        </ul>
      </header>

      <section>
        <h2>{{ c.cv.summaryTitle }}</h2>
        <p class="summary">{{ c.cv.summary }}</p>
      </section>

      <section>
        <h2>{{ c.cv.experienceTitle }}</h2>
        <div class="items">
          <div v-for="r in roles" :key="r.org + r.from" class="item">
            <p class="mono when">{{ r.period }}<template v-if="!r.to"> · {{ c.cv.present }}</template></p>
            <div>
              <h3>{{ r.role }}<span>{{ r.org }}</span></h3>
              <ul>
                <li v-for="p in r.points" :key="p">{{ p }}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>{{ c.cv.educationTitle }}</h2>
        <div class="items">
          <div v-for="e in education" :key="e.degree" class="item">
            <p class="mono when">{{ e.year }}</p>
            <h3>{{ e.degree }}<span>{{ e.school }}</span></h3>
          </div>
          <div class="item">
            <p class="mono when">{{ cert.year }}</p>
            <h3>{{ cert.degree }}<span>{{ cert.school }}</span></h3>
          </div>
        </div>
      </section>

      <section>
        <h2>{{ c.cv.skillsTitle }}</h2>
        <dl class="skills">
          <div v-for="s in c.cv.skills" :key="s.k" class="item">
            <dt class="mono when">{{ s.k }}</dt>
            <dd>{{ s.v }}</dd>
          </div>
          <div class="item">
            <dt class="mono when">{{ c.cv.languagesTitle }}</dt>
            <dd>{{ c.cv.languages }}</dd>
          </div>
        </dl>
      </section>

      <footer class="mono"><span class="sq" />DANIDEV</footer>
    </article>
  </div>
</template>

<style scoped>
/* A printed document: always paper, whatever the site theme. */
.sheet-wrap { background: #dcdbd4; min-height: 100vh; padding: 0 16px 48px; color: var(--carbon); }
.bar { max-width: 210mm; margin: 0 auto; display: flex; justify-content: space-between; padding: 18px 2px; }
.bar span { display: flex; gap: 22px; }
.bar a, .bar button { text-decoration: underline; text-underline-offset: 4px; }

.sheet {
  max-width: 210mm; margin: 0 auto; padding: 15mm 15mm 12mm;
  background: #fff;
  font-size: 9.6pt; line-height: 1.42; word-spacing: 0.06em;
}
header { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding-bottom: 5mm; border-bottom: 1.5pt solid var(--carbon); }
h1 { font-size: 25pt; font-weight: 750; font-variation-settings: 'wdth' 112; letter-spacing: -0.03em; line-height: 1; }
.job { margin-top: 2.5mm; font-size: 11pt; font-weight: 500; }
header ul { text-align: right; font-size: 7.6pt; line-height: 1.55; }

section { margin-top: 5.5mm; }
h2 {
  font-size: 8.4pt; font-weight: 700; font-variation-settings: 'wdth' 115; letter-spacing: 0.01em;
  padding-bottom: 1.4mm; margin-bottom: 2.6mm; border-bottom: 0.5pt solid rgba(16, 17, 17, 0.35);
}
h2::before { content: ''; display: inline-block; width: 5pt; height: 5pt; background: var(--carbon); margin-right: 5pt; }
.summary { max-width: 62em; }

.items { display: grid; gap: 3.2mm; }
.item { display: grid; grid-template-columns: 37mm minmax(0, 1fr); gap: 4mm; break-inside: avoid; }
.when { font-size: 7.4pt; color: #4b4f51; padding-top: 1.2pt; line-height: 1.45; }
h3 { font-size: 10pt; font-weight: 680; line-height: 1.25; }
h3 span { font-weight: 400; }
h3 span::before { content: ', '; }
.item ul { margin-top: 1.2mm; }
.item li { position: relative; padding-left: 9pt; margin-top: 0.6mm; }
.item li::before { content: ''; position: absolute; left: 0; top: 0.62em; width: 4pt; height: 0.5pt; background: var(--carbon); }
.skills { display: grid; gap: 1.6mm; }

footer { margin-top: 7mm; display: flex; align-items: center; gap: 5pt; font-size: 7pt; font-weight: 500; }
.sq { width: 5pt; height: 5pt; background: var(--signal); outline: 0.5pt solid var(--carbon); }

@media (max-width: 640px) {
  .sheet { padding: 24px 18px; }
  header { flex-direction: column; align-items: flex-start; }
  header ul { text-align: left; }
  .item { grid-template-columns: minmax(0, 1fr); gap: 1mm; }
}

@media print {
  .bar { display: none; }
  .sheet-wrap { background: none; padding: 0; min-height: 0; }
  .sheet { max-width: none; padding: 0; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
}
</style>

<style>
/* Page-level print rules cannot be scoped to the component. */
@page { size: A4; margin: 13mm 15mm 12mm; }
@media print {
  html, body { background: #fff !important; color-scheme: light !important; }
}
</style>
