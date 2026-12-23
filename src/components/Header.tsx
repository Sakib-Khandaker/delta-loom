import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { getSiteSettings } from '@/lib/data'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'

export async function Header() {
  const t = await getTranslations('Nav')
  const locale = (await getLocale()) as 'en' | 'bn'
  const settings = await getSiteSettings(locale)
  const logo = typeof settings.logo === 'object' ? settings.logo : null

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
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight"
        >
          {logo?.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo.url}
              alt=""
              className="h-9 w-9 rounded-full object-cover"
            />
          )}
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