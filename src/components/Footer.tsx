import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

export async function Footer() {
  const t = await getTranslations('Footer')

  return (
    <footer className="mt-20 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600">
        <p className="font-medium text-stone-900">Delta Loom Travels</p>
        <p className="mt-1">{t('tagline')}</p>
        <nav className="mt-4 flex gap-4">
          <Link href="/legal/privacy-policy" className="underline">
            {t('privacy')}
          </Link>
          <Link href="/legal/terms" className="underline">
            {t('terms')}
          </Link>
        </nav>
        <p className="mt-6">
          © {new Date().getFullYear()} Delta Loom Travels. {t('rights')}
        </p>
      </div>
    </footer>
  )
}