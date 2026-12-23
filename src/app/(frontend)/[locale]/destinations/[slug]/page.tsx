import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { TourCard } from '@/components/TourCard'

import type { Metadata } from 'next'
import { localizedAlternates } from '@/lib/seo'

import { getDestination } from '@/lib/data'
import { absoluteUrl } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const destination = await getDestination(slug, locale as 'en' | 'bn')
  if (!destination) return {}

  const image = typeof destination.heroImage === 'object' ? destination .heroImage : null
  const description = destination.summary ?? undefined

  return {
    title: destination.name,
    description,
    alternates: localizedAlternates(locale, `/destinations/${slug}`),
    openGraph: {
      title: destination.name,
      description,
      images: image?.url ? [absoluteUrl(image.url)] : undefined,
    },
  }
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Destinations')
  const loc = locale as 'en' | 'bn'

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'destinations',
    locale: loc,
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })

  const destination = docs[0]
  if (!destination) notFound()

  const { docs: tours } = await payload.find({
    collection: 'tours',
    locale: loc,
    where: { destinations: { contains: destination.id } },
    depth: 1,
    limit: 12,
  })

  const image =
    typeof destination.heroImage === 'object' ? destination.heroImage : null

  return (
    <article className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tight">{destination.name}</h1>

      {image?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.url}
          alt={image.alt ?? destination.name}
          className="mt-8 h-80 w-full rounded-xl object-cover"
        />
      )}

      {destination.summary && (
        <p className="mt-8 max-w-3xl text-lg">{destination.summary}</p>
      )}

      {destination.description && (
        <div className="mt-8 max-w-3xl">
          <RichText data={destination.description} />
        </div>
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">
          {t('toursIn', { name: destination.name })}
        </h2>
        {tours.length === 0 ? (
          <p className="mt-4 text-stone-600">{t('noTours')}</p>
        ) : (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </ul>
        )}
      </section>
    </article>
  )
}