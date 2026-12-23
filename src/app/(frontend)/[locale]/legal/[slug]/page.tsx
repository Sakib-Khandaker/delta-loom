import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { setRequestLocale } from 'next-intl/server'
import { getPage } from '@/lib/data'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const page = await getPage(slug, locale as 'en' | 'bn')
  if (!page) return {}
  return {
    title: page.title,
    alternates: localizedAlternates(locale, `/legal/${slug}`),
  }
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const page = await getPage(slug, locale as 'en' | 'bn')
  if (!page) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{page.title}</h1>
      {page.content && (
        <div className="mt-8">
          <RichText data={page.content} />
        </div>
      )}
    </article>
  )
} 