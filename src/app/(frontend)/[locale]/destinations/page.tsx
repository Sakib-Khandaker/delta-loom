import { getPayload } from 'payload'
import config from '@payload-config'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

import type { Metadata } from 'next'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Destinations' })
  const m = await getTranslations({ locale, namespace: 'Meta' })
  return {
    title: t('title'),
    description: m('destinationsDescription'),
    alternates: localizedAlternates(locale, '/destinations'),
  }
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Destinations')

  const payload = await getPayload({ config })
  const { docs: destinations } = await payload.find({
    collection: 'destinations',
    locale: locale as 'en' | 'bn',
    depth: 1,
    limit: 24,
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>

      {destinations.length === 0 ? (
        <p className="mt-6 text-stone-600">{t('empty')}</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => {
            const image = typeof d.heroImage === 'object' ? d.heroImage : null
            return (
              <li
                key={d.id}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
              >
                <Link href={`/destinations/${d.slug}`}>
                  {image?.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image.url}
                      alt={image.alt ?? d.name}
                      className="h-48 w-full object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h2 className="text-lg font-semibold">{d.name}</h2>
                    {d.summary && (
                      <p className="mt-2 line-clamp-3 text-sm text-stone-600">
                        {d.summary}
                      </p>
                    )}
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