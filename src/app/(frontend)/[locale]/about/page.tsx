import { setRequestLocale, getTranslations } from 'next-intl/server'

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