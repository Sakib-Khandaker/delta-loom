import { setRequestLocale, getTranslations } from 'next-intl/server'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Home')

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
        {t('title')}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-stone-600">{t('subtitle')}</p>
    </section>
  )
}