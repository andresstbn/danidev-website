export const site = {
  url: 'https://danidev.co',
  name: 'Daniel A. Esteban',
  brand: 'DANIDEV',
  email: 'daestebanc@gmail.com',
  github: 'https://github.com/andresstbn',
  linkedin: 'https://www.linkedin.com/in/andresstbn/',
  cvPdf: { en: '/cv/daniel-esteban-cv-en.pdf', es: '/cv/daniel-esteban-cv-es.pdf' }
} as const

export type LocaleCode = keyof typeof site.cvPdf
