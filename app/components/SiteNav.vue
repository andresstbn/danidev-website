<script setup lang="ts">
const c = useContent()
const { locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const colorMode = useColorMode()
const route = useRoute()

const links = computed(() => [
  { id: 'practice', label: c.value.nav.practice },
  { id: 'principles', label: c.value.nav.principles },
  { id: 'trajectory', label: c.value.nav.trajectory },
  { id: 'teaching', label: c.value.nav.teaching },
  { id: 'contact', label: c.value.nav.contact }
])

const scrolled = ref(false)
const current = ref('')
const open = ref(false)

function onScroll() { scrolled.value = window.scrollY > 8 }
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') open.value = false }

watch(open, (v) => { document.documentElement.style.overflow = v ? 'hidden' : '' })
watch(() => route.fullPath, () => { open.value = false })

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)

  // The link of the section crossing the middle of the screen is the current one.
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) current.value = e.target.id
      else if (current.value === e.target.id) current.value = ''
    }
  }, { rootMargin: '-45% 0px -55% 0px' })
  for (const l of links.value) {
    const el = document.getElementById(l.id)
    if (el) spy.observe(el)
  }
  onUnmounted(() => spy.disconnect())
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})

// The new theme opens as a circle from the switch itself.
function toggleTheme(e: MouseEvent) {
  const apply = () => { colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark' }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || still) return apply()

  const box = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const vt = document.startViewTransition(async () => {
    apply()
    await nextTick()
  })
  vt.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.1, 1)', pseudoElement: '::view-transition-new(root)' }
    )
  }).catch(() => {})
}
</script>

<template>
  <header class="nav" :class="{ scrolled, open }">
    <div class="container inner">
      <NuxtLink :to="localePath('/')" class="home" :aria-label="`DANIDEV, ${c.meta.jobTitle}`">
        <BrandMark />
      </NuxtLink>

      <nav class="links" aria-label="Sections">
        <NuxtLink
          v-for="l in links" :key="l.id"
          :to="{ path: localePath('/'), hash: `#${l.id}` }"
          :class="{ current: current === l.id }"
          :aria-current="current === l.id ? 'location' : undefined"
        >{{ l.label }}</NuxtLink>
      </nav>

      <div class="tools">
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
        <button
          class="menu" type="button"
          :aria-expanded="open" aria-controls="sheet"
          @click="open = !open"
        >{{ open ? c.nav.close : c.nav.menu }}</button>
      </div>
    </div>

    <nav id="sheet" class="sheet" aria-label="Sections" :inert="!open">
      <div class="container">
        <NuxtLink
          v-for="(l, i) in links" :key="l.id"
          :to="{ path: localePath('/'), hash: `#${l.id}` }"
          :style="{ '--i': i }"
          @click="open = false"
        >{{ l.label }}</NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: sticky; top: 0; z-index: 50;
  background: color-mix(in srgb, var(--bg) 84%, transparent);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s;
}
.nav.scrolled { border-bottom-color: var(--line); }
.inner { display: flex; align-items: center; justify-content: space-between; height: var(--nav-h); gap: 24px; }
.home { font-size: 17px; padding: 8px 0; }

.links { display: flex; gap: clamp(20px, 2.8vw, 40px); font-size: 14.5px; color: var(--fg-2); }
.links a { padding: 8px 0; position: relative; transition: color 0.2s; }
/* The brand's square marks where you are. */
.links a::before {
  content: ''; position: absolute; left: -13px; top: 50%;
  width: 6px; height: 6px; margin-top: -3px;
  background: var(--signal); box-shadow: 0 0 0 1px var(--signal-edge);
  transform: scale(0);
  transition: transform 0.3s var(--ease);
}
.links a:hover, .links a.current { color: var(--fg); }
.links a.current::before { transform: none; }

.tools { display: flex; align-items: center; gap: 14px; }
.lang { display: flex; font-size: 13px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
.lang a { padding: 8px 6px; color: var(--fg-3); transition: color 0.2s; }
.lang a:hover, .lang a[aria-current] { color: var(--fg); }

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

.menu { display: none; font-size: 14.5px; font-weight: 600; padding: 8px 0 8px 6px; min-width: 3.6em; text-align: right; }
.sheet { display: none; }

@media (max-width: 900px) {
  .links { display: none; }
  .menu { display: block; }
  .nav.open { background: var(--bg); backdrop-filter: none; -webkit-backdrop-filter: none; }

  /* Sections as a full-screen index. */
  .sheet {
    display: block;
    position: fixed; inset: var(--nav-h) 0 0;
    background: var(--bg);
    padding-top: 6vh;
    visibility: hidden; opacity: 0;
    transition: opacity 0.25s, visibility 0s 0.25s;
  }
  .open .sheet { visibility: visible; opacity: 1; transition: opacity 0.25s; }
  .sheet a {
    display: block;
    padding: 0.14em 0;
    font-size: clamp(40px, 12.5vw, 72px); font-weight: 680; letter-spacing: -0.04em; line-height: 1.08;
    opacity: 0; transform: translateY(0.3em);
    transition: opacity 0.3s, transform 0.5s var(--ease);
  }
  .open .sheet a { opacity: 1; transform: none; transition-delay: calc(var(--i) * 45ms + 60ms); }
}
</style>
