import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

export default async function TourPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Tours')

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'tours',
    locale: locale as 'en' | 'bn',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })

  const tour = docs[0]
  if (!tour) notFound()

  const image = typeof tour.heroImage === 'object' ? tour.heroImage : null

  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tight">{tour.title}</h1>
      <Link
        href={`/contact?tour=${tour.id}`}
        className="mt-6 inline-block rounded-lg bg-stone-900 px-6 py-3 text-white hover:bg-stone-700"
      >
        {t('inquire')}
      </Link>
      
      <p className="mt-3 text-stone-600">
        {t('days', { count: tour.durationDays })} ·{' '}
        <span className="font-semibold">${tour.priceUSD}</span>
      </p>

      {image?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.url}
          alt={image.alt ?? tour.title}
          className="mt-8 h-80 w-full rounded-xl object-cover"
        />
      )}

      {tour.summary && <p className="mt-8 text-lg">{tour.summary}</p>}

      {tour.description && (
        <div className="mt-8">
          <RichText data={tour.description} />
        </div>
      )}

      {tour.itinerary && tour.itinerary.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">{t('itinerary')}</h2>
          <ol className="mt-4 space-y-4">
            {tour.itinerary.map((day, i) => (
              <li key={day.id ?? i} className="rounded-lg border border-stone-200 bg-white p-4">
                <p className="font-semibold">
                  {t('day', { number: i + 1 })}: {day.dayTitle}
                </p>
                {day.details && (
                  <p className="mt-2 text-stone-600">{day.details}</p>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  )
}