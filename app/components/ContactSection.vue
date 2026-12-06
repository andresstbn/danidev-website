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
  <section id="contact" class="contact">
    <div class="container">
      <h2 class="label">{{ c.contact.title }}</h2>
      <p class="lede">{{ c.contact.lede }}</p>

      <p class="email"><a :href="`mailto:${site.email}`">{{ site.email }}</a></p>

      <div class="actions">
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
.contact { padding: clamp(88px, 11vw, 176px) 0 clamp(40px, 5vw, 72px); }
.lede { margin-top: clamp(24px, 3vw, 44px); max-width: 20em; }

/* The address is the call to action, set to the full measure. */
.email { container-type: inline-size; margin-top: clamp(64px, 10vw, 168px); }
.email a {
  display: inline-block;
  font-size: calc(100cqi / 12.4);
  font-weight: 700;
  font-variation-settings: 'wdth' 112;
  letter-spacing: -0.04em;
  line-height: 1;
  white-space: nowrap;
  background: linear-gradient(var(--active), var(--active)) 0 100% / 0 0.045em no-repeat;
  padding-bottom: 0.06em;
  transition: background-size 0.6s var(--ease);
}
.email a:hover { background-size: 100% 0.045em; }

.actions {
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 14px clamp(24px, 3vw, 44px);
  margin-top: clamp(20px, 2.4vw, 32px);
  font-size: 15px;
}
.time { margin-left: auto; color: var(--fg-3); }
.clock { color: var(--fg); font-variant-numeric: tabular-nums; }

@media (max-width: 760px) {
  .time { margin-left: 0; flex-basis: 100%; }
}
</style>
