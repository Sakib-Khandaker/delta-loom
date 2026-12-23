import { getLocale, getTranslations } from 'next-intl/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6'
import { Link } from '@/i18n/navigation'
import { getSiteSettings } from '@/lib/data'

const iconButton =
  'flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20'

export async function Footer() {
  const t = await getTranslations('Footer')
  const nav = await getTranslations('Nav')
  const locale = (await getLocale()) as 'en' | 'bn'

  const payload = await getPayload({ config })
  const [settings, { docs: destinations }] = await Promise.all([
    getSiteSettings(locale),
    payload.find({
      collection: 'destinations',
      locale,
      depth: 0,
      limit: 5,
    }),
  ])

  const logo = typeof settings.logo === 'object' ? settings.logo : null
  const contact = settings.contact
  const waDigits = contact?.whatsapp?.replace(/\D/g, '')

  const socials = [
    { url: settings.social?.facebook, label: 'Facebook', Icon: FaFacebookF },
    { url: settings.social?.instagram, label: 'Instagram', Icon: FaInstagram },
    { url: settings.social?.twitter, label: 'X (Twitter)', Icon: FaXTwitter },
    { url: settings.social?.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  ].filter((s) => s.url)

  const quickLinks = [
    { href: '/', label: nav('home') },
    { href: '/tours', label: nav('tours') },
    { href: '/destinations', label: nav('destinations') },
    { href: '/about', label: nav('about') },
    { href: '/contact', label: nav('contact') },
  ]

  const payments = settings.paymentMethods ?? []

  return (
    <footer className="mt-20 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        {/* ব্র্যান্ড */}
        <div>
          <div className="flex items-center gap-3">
            {logo?.url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logo.url}
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
            )}
            <p className="text-xl font-semibold text-white">Delta Loom Travels</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{t('tagline')}</p>

          {(socials.length > 0 || waDigits) && (
            <div className="mt-5 flex gap-3">
              {socials.map(({ url, label, Icon }) => (
                <a
                  key={label}
                  href={url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={iconButton}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
              {waDigits && (
                <a
                  href={`https://wa.me/${waDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('whatsapp')}
                  className={iconButton}
                >
                  <FaWhatsapp aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white">{t('quickLinks')}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Destinations */}
        <div>
          <h3 className="font-semibold text-white">{t('destinations')}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {destinations.map((d) => (
              <li key={d.id}>
                <Link href={`/destinations/${d.slug}`} className="hover:text-white">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <h3 className="font-semibold text-white">{t('getInTouch')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {contact?.address && (
              <li className="flex items-start gap-3">
                <FaLocationDot className="mt-0.5 shrink-0 text-orange-400" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
            )}
            {contact?.phone && (
              <li className="flex items-center gap-3">
                <FaPhone className="shrink-0 text-orange-400" aria-hidden="true" />
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </li>
            )}
            {contact?.email && (
              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-orange-400" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  aria-label={t('email')}
                  className="hover:text-white"
                >
                  {t('email')}
                </a>
              </li>
            )}
            {contact?.openingHours && (
              <li className="flex items-start gap-3">
                <FaClock className="mt-0.5 shrink-0 text-orange-400" aria-hidden="true" />
                <span>{contact.openingHours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Pay with */}
      {settings.showPayments && payments.length > 0 && (
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-5 text-sm">
            <span className="font-medium text-white">{t('payWith')}</span>
            {payments.map((p, i) => {
              const logoImg = typeof p.logo === 'object' ? p.logo : null
              return logoImg?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p.id ?? i}
                  src={logoImg.url}
                  alt={p.name}
                  className="h-7 rounded bg-white px-2 py-1"
                />
              ) : (
                <span
                  key={p.id ?? i}
                  className="rounded bg-white/10 px-3 py-1 text-xs text-white"
                >
                  {p.name}
                </span>
              )
            })}
          </div>
        </div>
      )}

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Delta Loom Travels. {t('rights')}
          </p>
          <nav className="flex gap-4">
            <Link href="/legal/privacy-policy" className="underline hover:text-white">
              {t('privacy')}
            </Link>
            <Link href="/legal/terms" className="underline hover:text-white">
              {t('terms')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}