import { getTranslations } from 'next-intl/server'

export async function Footer() {
  const t = await getTranslations('Footer')

  return (
    <footer className="mt-20 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600">
        <p className="font-medium text-stone-900">Delta Loom Travels</p>
        <p className="mt-1">{t('tagline')}</p>
        <p className="mt-6">
          © {new Date().getFullYear()} Delta Loom Travels. {t('rights')}
        </p>
      </div>
    </footer>
  )
}