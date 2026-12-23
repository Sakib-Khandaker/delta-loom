import { getPayload } from 'payload'
import config from '@payload-config'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { TourCard } from '@/components/TourCard'

import type { Metadata } from 'next'
import { localizedAlternates } from '@/lib/seo'

import { JsonLd } from '@/components/JsonLd'
import { absoluteUrl, siteName, siteUrl } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Tours' })
  const m = await getTranslations({ locale, namespace: 'Meta' })
  return {
    title: t('title'),
    description: m('toursDescription'),
    alternates: localizedAlternates(locale, '/tours'),
  }
}

export default async function ToursPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Tours')

  const payload = await getPayload({ config })
  const { docs: tours } = await payload.find({
    collection: 'tours',
    locale: locale as 'en' | 'bn',
    depth: 1,
    limit: 24,
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>

      {tours.length === 0 ? (
        <p className="mt-6 text-stone-600">{t('empty')}</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => {
            <TourCard key={tour.id} tour={tour} />
            const image =
              typeof tour.heroImage === 'object' ? tour.heroImage : null
            return (
              <li
                key={tour.id}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
              >
                <Link href={`/tours/${tour.slug}`}>
                  {image?.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image.url}
                      alt={image.alt ?? tour.title}
                      className="h-48 w-full object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h2 className="text-lg font-semibold">{tour.title}</h2>
                    {tour.summary && (
                      <p className="mt-2 line-clamp-3 text-sm text-stone-600">
                        {tour.summary}
                      </p>
                    )}
                    <p className="mt-4 text-sm text-stone-700">
                      {t('days', { count: tour.durationDays })} ·{' '}
                      <span className="font-semibold">
                        ${tour.priceUSD}
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}