import { getLocale, getTranslations } from 'next-intl/server'
import { getSiteSettings } from '@/lib/data'

export async function LocationMap() {
  const t = await getTranslations('Home')
  const locale = (await getLocale()) as 'en' | 'bn'
  const settings = await getSiteSettings(locale)

  const src = settings.mapEmbedUrl
  if (!src || !src.startsWith('https://www.google.com/maps')) return null

  return (
    <section className="mx-auto mt-20 max-w-6xl px-4">
      <h2 className="text-2xl font-semibold">{t('findUs')}</h2>
      {settings.contact?.address && (
        <p className="mt-2 text-stone-600">{settings.contact.address}</p>
      )}
      <iframe
        src={src}
        title={t('findUs')}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="mt-6 h-64 w-full rounded-xl border-0 md:h-80"
      />
    </section>
  )
}