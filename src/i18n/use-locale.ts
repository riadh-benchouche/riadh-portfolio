'use client'

import { usePathname } from 'next/navigation'
import { toLocale, type Locale } from './config'

/**
 * Reads the active locale from the first URL segment. Client components
 * use this instead of taking a prop, so every page gets a localized
 * header and footer without threading `params.lang` through each one.
 */
export function useLocale(): Locale {
  const pathname = usePathname() ?? ''
  return toLocale(pathname.split('/')[1])
}

/** Swaps the locale segment while keeping the reader on the same page. */
export function swapLocale(pathname: string, next: Locale): string {
  const parts = pathname.split('/')
  if (parts.length > 1 && (parts[1] === 'fr' || parts[1] === 'en')) {
    parts[1] = next
    return parts.join('/') || `/${next}`
  }
  return `/${next}${pathname === '/' ? '' : pathname}`
}
