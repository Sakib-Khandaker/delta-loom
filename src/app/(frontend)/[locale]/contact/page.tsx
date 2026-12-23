import { getPayload } from 'payload'
import config from '@payload-config'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { ContactForm } from '@/components/ContactForm'

import type { Metadata } from 'next'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Contact' })
  const m = await getTranslations({ locale, namespace: 'Meta' })
  return {
    title: t('title'),
    description: m('contactDescription'),
    alternates: localizedAlternates(locale, '/contact'),
  }
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ tour?: string }>
}) {
  const { locale } = await params
  const { tour } = await searchParams
  setRequestLocale(locale)
  const t = await getTranslations('Contact')

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'tours',
    locale: locale as 'en' | 'bn',
    depth: 0,
    limit: 100,
  })

  const tours = docs.map((d) => ({ id: d.id, title: d.title }))

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
      <p className="mt-3 text-stone-600">{t('intro')}</p>
      <div className="mt-8">
        <ContactForm tours={tours} defaultTour={tour} />
      </div>
    </section>
  )
}