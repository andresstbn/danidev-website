import en from '~/content/en'
import es from '~/content/es'

const byLocale = { en, es }

/** The page copy for the active locale. */
export function useContent() {
  const { locale } = useI18n()
  return computed(() => byLocale[locale.value as keyof typeof byLocale] ?? en)
}
