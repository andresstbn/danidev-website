<script setup lang="ts">
// The delivery loop as a control system. One stage is live at a time; the
// wire leaving it draws toward the next. Pointing at a stage holds the loop there.
const c = useContent()
const stages = computed(() => c.value.loop.stages)

const STEP_MS = 2600
const RETURN = 6 // the feedback stage is drawn as the wire back to the start
const AGENTS = 2 // its outgoing wire fans into three parallel lanes

const GLYPHS = [
  '',
  'M3.5 8H7M7 8l5.5-4M7 8h5.5M7 8l5.5 4',
  'M5 3h6M5 8h6M5 13h6',
  'M4 5l3 3-3 3M9 11.5h3.5',
  'M3.5 8.5l3 3 6-7',
  '',
  'M12.5 4.5v4.5h-9M6 6.5L3.5 9 6 11.5'
]

const phase = ref(-1)
const root = ref<HTMLElement>()
let timer: ReturnType<typeof setInterval> | undefined
let held = false
let visible = false
let reduced = false

function play() {
  if (timer || held || reduced || !visible || document.hidden) return
  timer = setInterval(() => { phase.value = (phase.value + 1) % stages.value.length }, STEP_MS)
}
function stop() {
  clearInterval(timer)
  timer = undefined
}
function hold(i: number) {
  held = true
  stop()
  phase.value = i
}
function release() {
  held = false
  play()
}
function onVisibility() {
  if (document.hidden) stop()
  else play()
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    // No autoplay: show the whole loop closed. Stages still respond to focus.
    phase.value = RETURN
    return
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    if (visible) {
      if (phase.value < 0) phase.value = 0
      play()
    } else {
      stop()
    }
  }, { threshold: 0.25 })
  if (root.value) io.observe(root.value)
  document.addEventListener('visibilitychange', onVisibility)
  onUnmounted(() => {
    io.disconnect()
    stop()
    document.removeEventListener('visibilitychange', onVisibility)
  })
})

const shown = computed(() => stages.value[Math.max(phase.value, 0)]!)
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <section class="band" aria-labelledby="loop-title">
    <div class="container">
      <h2 id="loop-title" class="label">{{ c.loop.title }}</h2>
      <p class="readout" aria-hidden="true">
        <Transition name="swap" mode="out-in">
          <span :key="Math.max(phase, 0)">{{ shown.desc }}</span>
        </Transition>
      </p>

  <figure ref="root" class="loop" :aria-label="c.loop.label">
    <div class="rails mono" aria-hidden="true">
      <div class="rail human"><span>{{ c.loop.railHuman }}</span></div>
      <div class="rail delegated"><span>{{ c.loop.railDelegated }}</span></div>
    </div>

    <ol class="stages" @mouseleave="release" @focusout="release">
      <li
        v-for="(s, i) in stages" :key="i"
        class="stage"
        :class="{ on: i === phase, done: i < phase, human: s.human, ret: i === RETURN }"
      >
        <button
          type="button" class="hit"
          :aria-current="i === phase ? 'step' : undefined"
          @mouseenter="hold(i)" @focus="hold(i)" @click="hold(i)"
        >
          <span class="idx mono">{{ pad(i) }}</span>
          <span class="name">{{ s.name }}</span>
        </button>

        <span class="track" aria-hidden="true">
          <span class="node">
            <svg v-if="GLYPHS[i]" viewBox="0 0 16 16"><path :d="GLYPHS[i]" /></svg>
            <i v-else />
          </span>
          <span v-if="i < RETURN - 1" class="wire" :class="{ lanes: i === AGENTS }">
            <span v-for="l in (i === AGENTS ? 3 : 1)" :key="l" class="lane" :style="{ '--l': l - (i === AGENTS ? 2 : 1) }"><i /></span>
          </span>
        </span>

        <p class="desc">{{ s.desc }}</p>
      </li>
      <li class="back" :class="{ on: phase === RETURN }" role="presentation" aria-hidden="true">
        <span v-for="seg in ['a', 'b', 'c']" :key="seg" class="fb" :class="seg"><i /></span>
      </li>
    </ol>

    <figcaption class="mono">
      <span>{{ c.loop.caption }}</span>
      <span class="legend" aria-hidden="true">
        <span><i class="k round" />{{ c.loop.legendHuman }}</span>
        <span><i class="k" />{{ c.loop.legendDelegated }}</span>
      </span>
    </figcaption>
  </figure>
    </div>
  </section>
</template>

<style scoped>
/* A band of its own: the second sentence of the headline, drawn. */
.band {
  --bg: var(--surface);
  background: var(--bg);
  padding: clamp(56px, 7vw, 112px) 0 clamp(40px, 4.4vw, 64px);
}
.readout {
  margin-top: clamp(24px, 3vw, 44px);
  min-height: 2.36em;
  font-size: clamp(24px, 3.3vw, 50px); line-height: 1.12; letter-spacing: -0.026em; font-weight: 460;
  max-width: 24em; text-wrap: balance;
}
.readout span { display: block; }
.swap-enter-active, .swap-leave-active { transition: opacity 0.22s, transform 0.3s var(--ease); }
.swap-enter-from { opacity: 0; transform: translateY(0.18em); }
.swap-leave-to { opacity: 0; }

.loop {
  --n: 40px;
  --draw: 2.3s;
  margin-top: clamp(40px, 5vw, 80px);
}

/* ── accountability rails ───────────────────────────────────────── */
.rails { display: grid; gap: 12px; margin-bottom: 34px; color: var(--fg-3); }
.rail { position: relative; height: 18px; border-top: 1px solid var(--line-strong); }
.rail::before, .rail::after { content: ''; position: absolute; top: 0; width: 1px; height: 6px; background: var(--line-strong); }
.rail::before { left: 0; }
.rail::after { right: 0; }
.rail span { position: absolute; top: -0.75em; left: 14px; padding: 0 8px; background: var(--bg); white-space: nowrap; }
.rail.human { margin-right: calc(100% / 6 - var(--n)); color: var(--fg); }
.rail.delegated { margin-left: calc(100% / 6); margin-right: calc(100% / 6 + 14px); }

/* ── stages ─────────────────────────────────────────────────────── */
.stages { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); }
.stage { display: grid; grid-template-rows: auto var(--n); row-gap: 18px; }

.hit { display: grid; gap: 2px; text-align: left; justify-items: start; padding: 4px 8px 4px 0; color: var(--fg-3); transition: color 0.3s; }
.idx { color: inherit; }
.name { font-size: clamp(16px, 1.5vw, 21px); font-weight: 600; font-variation-settings: 'wdth' 108; letter-spacing: -0.005em; }
.stage.on .hit, .stage.done .hit, .hit:hover { color: var(--fg); }

.track { position: relative; display: block; height: var(--n); }
.node {
  position: relative; z-index: 1;
  display: grid; place-items: center;
  width: var(--n); height: var(--n);
  border: 1px solid var(--line-strong);
  background: var(--bg);
  color: var(--fg-3);
  transition: background-color 0.3s, border-color 0.3s, color 0.3s;
}
.human .node { border-radius: 50%; }
.node svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: square; }
.node i { width: 9px; height: 9px; background: currentColor; }
.human .node i { border-radius: 50%; }
.done .node { border-color: var(--fg); color: var(--fg); }
.on .node { background: var(--signal); border-color: var(--signal); color: var(--carbon); box-shadow: 0 0 0 1px var(--signal-edge); }

/* a wire, and the live trace that is drawn over it */
.wire { position: absolute; left: var(--n); right: 0; top: 50%; }
.lane { position: absolute; left: 0; right: 0; top: calc(var(--l) * 11px); height: 1px; background: var(--line-strong); }
.lane i { position: absolute; left: 0; top: -0.5px; height: 2px; width: 0; background: var(--active); }
.lane i::after {
  content: ''; position: absolute; right: -3px; top: -2px; width: 6px; height: 6px;
  background: var(--signal); opacity: 0; box-shadow: 0 0 0 1px var(--signal-edge);
}
.on .lane i { width: 100%; transition: width var(--draw) linear; }
.on .lane i::after { opacity: 1; }
.done .lane i { width: 100%; background: var(--fg); height: 1px; top: 0; }
/* parallel lanes finish at different times */
.lanes .lane:nth-child(1) i { transition-duration: calc(var(--draw) * 0.62); }
.lanes .lane:nth-child(3) i { transition-duration: calc(var(--draw) * 0.82); }
.lanes::before, .lanes::after { content: ''; position: absolute; top: -11px; width: 1px; height: 23px; background: var(--line-strong); }
.lanes::before { left: 0; }
.lanes::after { right: 0; }

/* ── the return path: a U under the row, from production back to intent ── */
.ret, .back { grid-row: 2; grid-column: 1 / -1; height: 58px; }
.ret { position: relative; display: block; margin-left: calc(var(--n) / 2); }
.ret .track { display: none; }
.ret .hit { position: absolute; left: 26px; bottom: 12px; display: flex; gap: 10px; align-items: baseline; padding: 0; }
.back { position: relative; margin-left: calc(var(--n) / 2); margin-right: calc(100% / 6 - var(--n) / 2); pointer-events: none; }
.fb { position: absolute; background: var(--line-strong); }
.fb i { position: absolute; background: var(--active); }
.fb.a { right: 0; top: 0; bottom: 0; width: 1px; }
.fb.a i { top: 0; left: -0.5px; width: 2px; height: 0; }
.fb.b { left: 0; right: 0; bottom: 0; height: 1px; }
.fb.b i { right: 0; top: -0.5px; height: 2px; width: 0; }
.fb.c { left: 0; top: 0; bottom: 0; width: 1px; }
.fb.c i { bottom: 0; left: -0.5px; width: 2px; height: 0; }
.fb.c::before {
  content: ''; position: absolute; left: -4px; top: -1px;
  border: 4.5px solid transparent; border-top: 0; border-bottom: 7px solid var(--fg-3);
}
.back.on .fb.a i { height: 100%; transition: height 0.2s linear; }
.back.on .fb.b i { width: 100%; transition: width 1s linear 0.2s; }
.back.on .fb.c i { height: 100%; transition: height 0.2s linear 1.2s; }
.back.on .fb.c::before { border-bottom-color: var(--active); transition: border-color 0.1s 1.4s; }

/* ── readout and caption ────────────────────────────────────────── */
.desc { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
figcaption {
  display: flex; justify-content: space-between; gap: 24px; flex-wrap: wrap;
  margin-top: clamp(40px, 5vw, 72px);
  color: var(--fg-3);
}
figcaption > span:first-child { max-width: 62em; }
.legend { display: flex; gap: 20px; }
.legend span { display: inline-flex; align-items: center; gap: 8px; }
.k { width: 9px; height: 9px; border: 1px solid var(--fg-3); }
.k.round { border-radius: 50%; }

/* ── narrow screens: the loop turns vertical and every stage is spelled out ── */
@media (max-width: 820px) {
  .loop { --n: 28px; }
  .readout { display: none; }
  .name { font-size: 17px; }
  .rails { display: none; }
  .stages { grid-template-columns: minmax(0, 1fr); padding-left: 22px; }
  .stage {
    grid-template-columns: var(--n) minmax(0, 1fr); grid-template-rows: auto auto;
    column-gap: 16px; row-gap: 0;
  }
  .track { grid-column: 1; grid-row: 1 / span 2; height: auto; }
  .hit { grid-column: 2; grid-row: 1; display: flex; gap: 10px; align-items: baseline; padding: 3px 0 0; }
  .desc {
    position: static; width: auto; height: auto; overflow: visible; clip-path: none;
    grid-column: 2; grid-row: 2;
    padding: 2px 0 26px; font-size: 15px; line-height: 1.45; color: var(--fg-3);
    transition: color 0.3s;
  }
  .stage.on .desc { color: var(--fg); }
  .wire { left: 50%; right: auto; top: var(--n); bottom: 0; }
  .lane { left: calc(var(--l) * 7px); right: auto; top: 0; bottom: 0; width: 1px; height: auto; }
  .lane i { left: -0.5px; top: 0; width: 2px; height: 0; }
  .lane i::after { right: -2px; top: auto; bottom: -3px; }
  .on .lane i { width: 2px; height: 100%; transition: height var(--draw) linear; }
  .done .lane i { width: 1px; height: 100%; left: 0; }
  .lanes::before, .lanes::after { left: -7px; width: 15px; height: 1px; }
  .lanes::before { top: 0; }
  .lanes::after { top: auto; bottom: 0; }

  /* the return stage is a row like the others; its rail climbs the left edge */
  .stages { grid-template-columns: 22px minmax(0, 1fr); padding-left: 0; }
  .stage { grid-column: 2; }
  .ret { position: static; display: grid; grid-row: auto; height: auto; margin: 0; }
  .ret .track { display: block; }
  .ret .hit { position: static; padding: 3px 0 0; }
  .ret .desc { padding-bottom: 0; }
  .back {
    grid-column: 1; grid-row: 1 / 7; height: auto;
    margin: calc(var(--n) / 2) 0 calc(var(--n) / -2);
  }
  .fb.a { left: 0; right: 0; top: auto; bottom: 0; width: auto; height: 1px; }
  .fb.a i { left: auto; right: 0; top: -0.5px; height: 2px; width: 0; }
  .fb.b { left: 0; right: auto; top: 0; bottom: 0; width: 1px; height: auto; }
  .fb.b i { right: auto; left: -0.5px; top: auto; bottom: 0; width: 2px; height: 0; }
  .fb.c { left: 0; right: 0; top: 0; bottom: auto; width: auto; height: 1px; }
  .fb.c i { left: 0; bottom: auto; top: -0.5px; height: 2px; width: 0; }
  .fb.c::before {
    left: auto; right: 0; top: -4px;
    border: 4.5px solid transparent; border-right: 0; border-left: 7px solid var(--fg-3);
  }
  .back.on .fb.a i { width: 100%; height: 2px; transition: width 0.2s linear; }
  .back.on .fb.b i { height: 100%; width: 2px; transition: height 1s linear 0.2s; }
  .back.on .fb.c i { width: 100%; height: 2px; transition: width 0.2s linear 1.2s; }
  .back.on .fb.c::before { border-bottom-color: transparent; border-left-color: var(--active); }
}
</style>
