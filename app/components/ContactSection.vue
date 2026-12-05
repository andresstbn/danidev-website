<script setup lang="ts">
import { site } from '~/content/site'

const c = useContent()
const localePath = useLocalePath()

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch { /* clipboard unavailable: the address is selectable text */ }
}

// Bogotá time, rendered on the client only so the prerendered page never goes stale.
const time = ref('')
let clock: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit' })
  const tick = () => { time.value = fmt.format(new Date()) }
  tick()
  clock = setInterval(tick, 30_000)
})
onUnmounted(() => clearInterval(clock))
</script>

<template>
  <section id="contact" class="sec">
    <div class="container">
      <div class="sec-grid">
        <h2 class="sec-title">{{ c.contact.title }}</h2>
        <p class="sec-lede">{{ c.contact.lede }}</p>
      </div>

      <p class="email"><a :href="`mailto:${site.email}`">{{ site.email }}</a></p>

      <div class="actions mono">
        <button type="button" class="link" @click="copy">
          <span aria-live="polite">{{ copied ? c.contact.copied : c.contact.copy }}</span>
        </button>
        <a class="link" :href="site.linkedin" target="_blank" rel="noopener me">LinkedIn</a>
        <a class="link" :href="site.github" target="_blank" rel="noopener me">GitHub</a>
        <NuxtLink class="link" :to="localePath('/cv')">{{ c.contact.cv }}</NuxtLink>
        <span class="time">{{ c.contact.localTime }} <span class="clock">{{ time || '--:--' }}</span> COT</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.email {
  container-type: inline-size;
  margin-top: clamp(40px, 6vw, 88px);
}
.email a {
  display: inline-block;
  font-size: calc(100cqi / 12.4);
  font-weight: 700;
  font-variation-settings: 'wdth' 112;
  letter-spacing: -0.04em;
  line-height: 1;
  white-space: nowrap;
  transition: font-variation-settings 0.5s var(--ease), letter-spacing 0.5s var(--ease);
}
.email a:hover { text-decoration: underline; text-decoration-thickness: 0.05em; text-underline-offset: 0.12em; text-decoration-color: var(--signal); }
[data-theme='light'] .email a:hover { text-decoration-color: currentColor; }

.actions {
  display: flex; flex-wrap: wrap; align-items: center; gap: 14px 32px;
  margin-top: clamp(24px, 3vw, 40px); padding-top: 16px;
  border-top: 1px solid var(--line);
}
.time { margin-left: auto; color: var(--fg-3); }
.clock { color: var(--fg); font-variant-numeric: tabular-nums; }

@media (max-width: 820px) {
  .time { margin-left: 0; flex-basis: 100%; }
}
</style>
