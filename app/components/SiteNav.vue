<script setup lang="ts">
const c = useContent()
const { locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const colorMode = useColorMode()

const links = computed(() => [
  { id: 'practice', label: c.value.nav.practice },
  { id: 'principles', label: c.value.nav.principles },
  { id: 'trajectory', label: c.value.nav.trajectory },
  { id: 'notes', label: c.value.nav.notes },
  { id: 'contact', label: c.value.nav.contact }
])

const scrolled = ref(false)
function onScroll() { scrolled.value = window.scrollY > 8 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="nav" :class="{ scrolled }">
    <div class="container inner">
      <NuxtLink :to="localePath('/')" class="home" :aria-label="`DANIDEV, ${c.meta.jobTitle}`">
        <BrandMark />
      </NuxtLink>

      <nav class="links" aria-label="Sections">
        <NuxtLink v-for="l in links" :key="l.id" :to="{ path: localePath('/'), hash: `#${l.id}` }">{{ l.label }}</NuxtLink>
      </nav>

      <div class="tools mono">
        <div class="lang" role="group" :aria-label="c.nav.language">
          <NuxtLink
            v-for="l in locales" :key="l.code"
            :to="switchLocalePath(l.code)"
            :hreflang="l.language"
            :aria-current="l.code === locale ? 'true' : undefined"
            :aria-label="l.name"
          >{{ l.code }}</NuxtLink>
        </div>
        <button class="theme" type="button" :aria-label="c.nav.theme" @click="toggleTheme">
          <span aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky; top: 0; z-index: 50;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s;
}
.nav.scrolled { border-bottom-color: var(--line); }
.inner { display: flex; align-items: center; justify-content: space-between; height: 64px; gap: 24px; }
.home { font-size: 17px; padding: 8px 0; }

.links { display: flex; gap: clamp(18px, 2.6vw, 36px); font-size: 14px; color: var(--fg-2); }
.links a { padding: 8px 0; position: relative; transition: color 0.2s; }
.links a::after {
  content: ''; position: absolute; left: 0; bottom: 2px;
  width: 6px; height: 6px; background: var(--signal); box-shadow: 0 0 0 1px var(--signal-edge);
  opacity: 0; transform: translateY(4px);
  transition: opacity 0.2s, transform 0.2s var(--ease);
}
.links a:hover { color: var(--fg); }
.links a:hover::after { opacity: 1; transform: none; }

.tools { display: flex; align-items: center; gap: 18px; text-transform: uppercase; }
.lang { display: flex; }
.lang a { padding: 8px 7px; color: var(--fg-3); transition: color 0.2s; }
.lang a:hover { color: var(--fg); }
.lang a[aria-current] { color: var(--fg); text-decoration: underline; text-underline-offset: 5px; }

/* Half-filled disc: the fill swaps sides with the theme. */
.theme { width: 36px; height: 36px; display: grid; place-items: center; }
.theme span {
  width: 15px; height: 15px; border-radius: 50%;
  border: 1.5px solid var(--fg);
  background: linear-gradient(90deg, var(--fg) 50%, transparent 50%);
  transition: transform 0.45s var(--ease);
}
[data-theme='light'] .theme span { transform: rotate(180deg); }
.theme:hover span { transform: rotate(45deg); }
[data-theme='light'] .theme:hover span { transform: rotate(225deg); }

@media (max-width: 820px) {
  .inner { height: 56px; }
  .links { display: none; }
}
</style>
