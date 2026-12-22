import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { LanguageSwitcher } from './LanguageSwitcher'

export async function Header() {
  const t = await getTranslations('Nav')

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Delta Loom Travels
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link href="/">{t('home')}</Link>
          <Link href="/tours">{t('tours')}</Link>
          <Link href="/destinations">{t('destinations')}</Link>
          <Link href="/about">{t('about')}</Link>
          <Link href="/contact">{t('contact')}</Link>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  )
}