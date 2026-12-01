export const locales = ['fr', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'fr'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Resolves an unknown route segment to a supported locale. */
export function toLocale(value: string | undefined): Locale {
  return value && isLocale(value) ? value : defaultLocale
}

export const localeLabels: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
}

/** The `hreflang` / `lang` attribute value for each locale. */
export const htmlLang: Record<Locale, string> = {
  fr: 'fr-FR',
  en: 'en',
}

export const siteUrl = 'https://riadhben.com'

/** Absolute canonical URL for a locale-prefixed path (`''` for the home page). */
export function localeUrl(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '')
  return clean ? `${siteUrl}/${locale}/${clean}` : `${siteUrl}/${locale}`
}
