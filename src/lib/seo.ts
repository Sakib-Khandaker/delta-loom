import { routing } from '@/i18n/routing'

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
).replace(/\/$/, '')

export const siteName = 'Delta Loom Travels'

export function absoluteUrl(path: string) {
  return path.startsWith('http') ? path : `${siteUrl}${path}`
}

// canonical ও hreflang (ভাষাভিত্তিক বিকল্প ঠিকানা) তৈরি করে
export function localizedAlternates(locale: string, path: string) {
  const clean = path === '/' ? '' : path
  return {
    canonical: `${siteUrl}/${locale}${clean}`,
    languages: {
      ...Object.fromEntries(
        routing.locales.map((l) => [l, `${siteUrl}/${l}${clean}`]),
      ),
      'x-default': `${siteUrl}/${routing.defaultLocale}${clean}`,
    },
  }
}