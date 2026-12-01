import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales } from './i18n/config'

/**
 * Picks the best supported locale from the Accept-Language header.
 * Falls back to French, which is the audience's language.
 */
function negotiate(header: string | null): string {
  if (!header) return defaultLocale

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';')
      const q = params.find((p) => p.trim().startsWith('q='))
      const quality = q ? Number.parseFloat(q.split('=')[1]) : 1
      return { tag: tag.trim().toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality }
    })
    .sort((a, b) => b.quality - a.quality)

  for (const { tag } of ranked) {
    const base = tag.split('-')[0]
    const match = locales.find((locale) => locale === base)
    if (match) return match
  }

  return defaultLocale
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  )
  if (hasLocale) return NextResponse.next()

  const locale = negotiate(request.headers.get('accept-language'))
  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`

  return NextResponse.redirect(url)
}

export const config = {
  // Everything except API routes, Next internals, the Studio, the feed,
  // the sitemap and any file with an extension.
  matcher: ['/((?!api|admin|_next|blog/feed.xml|sitemap.xml|.*\\..*).*)'],
}
