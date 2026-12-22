import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'

export async function Header() {
  const t = await getTranslations('Nav')

  const items = [
    { href: '/', label: t('home') },
    { href: '/tours', label: t('tours') },
    { href: '/destinations', label: t('destinations') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ]

  return (
    <header className="relative border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Delta Loom Travels
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {items.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <MobileNav items={items} label={t('menu')} />
        </div>
      </div>
    </header>
  )
}