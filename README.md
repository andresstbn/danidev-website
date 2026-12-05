# danidev-website

Personal site of Daniel A. Esteban (DANIDEV), software engineer and architect. Live at [danidev.co](https://danidev.co).

A prerendered, bilingual (English and Spanish) Nuxt site with a dark and a light theme and no client-side data fetching.

## Stack

| Layer | Choice |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com), pages prerendered |
| Routing and hreflang | [@nuxtjs/i18n](https://i18n.nuxtjs.org): `/` is English, `/es` is Spanish |
| Theme | `@nuxtjs/color-mode`, dark by default |
| Fonts | Archivo (variable, width axis) and IBM Plex Mono, self-hosted through Fontsource |
| Images | `@nuxt/image` |
| Styling | Plain CSS with design tokens in `app/assets/css/tokens.css` |
| Deployment | Docker, self-hosted with [Coolify](https://coolify.io) |

## Project structure

```
app/
  assets/css/      tokens.css (palette, type, theme) and base.css
  components/      one component per section, plus ControlLoop (the hero figure)
  composables/     useContent: the copy for the active locale
  content/         en.ts, es.ts (all copy) and site.ts (links, email)
  layouts/         default.vue (nav and footer); /cv renders without it
  pages/           index.vue and cv.vue
public/            favicon, og.png, robots, sitemap, cv/*.pdf
scripts/           render-assets.sh and og.html
```

## Editing content

All copy lives in `app/content/en.ts`. `es.ts` is typed against it, so a missing or misnamed
translation fails `pnpm typecheck` instead of rendering blank.

The two hero lines are scaled to fill the full width. If you change their text, update the `fit`
value next to each line (the line's width in ems at the headline font).

## Local development

```bash
pnpm install
pnpm dev
```

```bash
pnpm lint
pnpm typecheck
pnpm build && pnpm preview
```

## Derived assets

`public/og.png` and the two PDFs under `public/cv/` are rendered from the site with headless
Chrome and committed. Regenerate them after changing the CV content or the share image:

```bash
./scripts/render-assets.sh
```

## Deployment

```bash
docker build -t danidev-website .
docker run -p 3000:3000 danidev-website
```
