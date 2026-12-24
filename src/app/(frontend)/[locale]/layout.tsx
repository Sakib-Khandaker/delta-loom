import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Inter, Noto_Sans_Bengali } from 'next/font/google'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import '../globals.css'

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { siteName, siteUrl } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  variable: '--font-bengali',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Meta' })

  return {
    metadataBase: new URL(siteUrl),
    robots:
      process.env.ALLOW_INDEXING === 'true'
        ? undefined
        : { index: false, follow: false },
    title: { default: t('siteTitle'), template: `%s | ${siteName}` },
    description: t('siteDescription'),
    openGraph: {
      siteName,
      type: 'website',
      locale: locale === 'bn' ? 'bn_BD' : 'en_US',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <html lang={locale} className={`${inter.variable} ${bengali.variable}`}>
      <body>
        <NextIntlClientProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}