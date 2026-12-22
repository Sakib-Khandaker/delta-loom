import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Tour } from '@/payload-types'

export async function TourCard({ tour }: { tour: Tour }) {
  const t = await getTranslations('Tours')
  const image = typeof tour.heroImage === 'object' ? tour.heroImage : null

  return (
    <li className="overflow-hidden rounded-xl border border-stone-200 bg-white">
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
            <span className="font-semibold">${tour.priceUSD}</span>
          </p>
        </div>
      </Link>
    </li>
  )
}