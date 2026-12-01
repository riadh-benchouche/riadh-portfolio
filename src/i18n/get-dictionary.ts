import { toLocale, type Locale } from './config'
import { en } from './dictionaries/en'
import { fr } from './dictionaries/fr'
import type { Dictionary } from './dictionaries/types'

const dictionaries: Record<Locale, Dictionary> = { fr, en }

export function getDictionary(locale: string | undefined): Dictionary {
  return dictionaries[toLocale(locale)]
}

export type { Dictionary }
