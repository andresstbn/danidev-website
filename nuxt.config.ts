// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/image',
    '@nuxtjs/color-mode'
  ],

  devtools: { enabled: true },

  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#101111' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', sizes: '32x32', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: [
    '@fontsource-variable/archivo/wdth.css',
    '@fontsource/ibm-plex-mono/latin-400.css',
    '@fontsource/ibm-plex-mono/latin-500.css',
    '~/assets/css/tokens.css',
    '~/assets/css/base.css'
  ],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    dataValue: 'theme',
    classSuffix: ''
  },

  routeRules: {
    '/': { prerender: true },
    '/es': { prerender: true },
    '/cv': { prerender: true },
    '/es/cv': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  i18n: {
    baseUrl: 'https://danidev.co',
    locales: [
      { code: 'en', name: 'English', language: 'en' },
      { code: 'es', name: 'Español', language: 'es-419' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false
  }
})
