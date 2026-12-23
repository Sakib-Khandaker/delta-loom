import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { TourCard } from '@/components/TourCard'
import { JsonLd } from '@/components/JsonLd'
import { localizedAlternates, siteName, siteUrl } from '@/lib/seo'

import { LocationMap } from '@/components/LocationMap'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Meta' })
  return {
    title: { absolute: t('siteTitle') },
    description: t('siteDescription'),
    alternates: localizedAlternates(locale, '/'),
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Home')

  const payload = await getPayload({ config })
  const { docs: featured } = await payload.find({
    collection: 'tours',
    locale: locale as 'en' | 'bn',
    where: { featured: { equals: true } },
    depth: 1,
    limit: 3,
  })

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TravelAgency',
          name: siteName,
          url: siteUrl,
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          {t('title')}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-stone-600">{t('subtitle')}</p>
        <Link
          href="/tours"
          className="mt-8 inline-block rounded-lg bg-stone-900 px-6 py-3 text-white hover:bg-stone-700"
        >
          {t('explore')}
        </Link>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">{t('featured')}</h2>
            <Link href="/tours" className="text-sm underline">
              {t('viewAll')}
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </ul>
        </section>
      )}
      <LocationMap />
    </>
  )
}