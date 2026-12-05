<script setup lang="ts">
import { site } from '~/content/site'

const c = useContent()
const route = useRoute()
const i18nHead = useLocaleHead()

const isCv = computed(() => route.path.endsWith('/cv'))
const title = computed(() => (isCv.value ? c.value.meta.cvTitle : c.value.meta.title))

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  link: i18nHead.value.link,
  meta: i18nHead.value.meta,
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': site.name,
      'alternateName': site.brand,
      'url': site.url,
      'email': `mailto:${site.email}`,
      'jobTitle': c.value.meta.jobTitle,
      'image': `${site.url}/img/portrait.jpg`,
      'sameAs': [site.github, site.linkedin],
      'alumniOf': [
        { '@type': 'CollegeOrUniversity', 'name': 'Universidad Francisco de Paula Santander' },
        { '@type': 'CollegeOrUniversity', 'name': 'Universidad Internacional de La Rioja' }
      ],
      'knowsAbout': [
        'Software architecture', 'Distributed systems', 'Agentic engineering',
        'Applied cryptography', 'Payment systems', 'EMV'
      ]
    })
  }]
}))

useSeoMeta({
  title,
  description: () => c.value.meta.description,
  author: site.name,
  ogType: 'profile',
  ogSiteName: site.brand,
  ogTitle: title,
  ogDescription: () => c.value.meta.description,
  ogImage: `${site.url}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'DANIDEV. I build systems. I engineer how they get built.',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: () => c.value.meta.description,
  twitterImage: `${site.url}/og.png`
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
