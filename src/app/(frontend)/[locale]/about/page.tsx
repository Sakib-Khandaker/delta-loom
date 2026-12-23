import { setRequestLocale, getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'About' })
  const m = await getTranslations({ locale, namespace: 'Meta' })
  return {
    title: t('title'),
    description: m('aboutDescription'),
    alternates: localizedAlternates(locale, '/about'),
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('About')

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
      <p className="mt-6 text-lg">{t('p1')}</p>
      <p className="mt-4 text-stone-700">{t('p2')}</p>
      <p className="mt-4 text-stone-700">{t('p3')}</p>
    </section>
  )
}