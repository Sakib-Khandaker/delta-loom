'use client'

import { useActionState, useEffect, useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { submitInquiry, type FormState } from '@/actions/inquiry'

import { Link } from '@/i18n/navigation'

type TourOption = { id: number; title: string }

const initialState: FormState = { status: 'idle' }

const inputClass =
  'mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-stone-900 focus:outline-none'

export function ContactForm({
  tours,
  defaultTour,
}: {
  tours: TourOption[]
  defaultTour?: string
}) {
  const t = useTranslations('Contact')
  const locale = useLocale()
  const [state, formAction, pending] = useActionState(submitInquiry, initialState)
  const turnstileRef = useRef<TurnstileInstance>(null)

  // প্রতিটি টোকেন একবারই কাজ করে, তাই ব্যর্থ হলে নতুন টোকেন নিন
  useEffect(() => {
    if (state.status === 'error') turnstileRef.current?.reset()
  }, [state])

  if (state.status === 'success') {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6">
        <p className="font-semibold text-green-900">{t('successTitle')}</p>
        <p className="mt-2 text-green-800">{t('successText')}</p>
      </div>
    )
  }

  const err = (name: string) =>
    state.fieldErrors?.[name] ? (
      <p className="mt-1 text-xs text-red-600">{t('invalid')}</p>
    ) : null

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="locale" value={locale} />

      {/* হানিপট: মানুষের চোখে পড়ে না */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t('name')}
          <input name="name" required minLength={2} className={inputClass} />
          {err('name')}
        </label>
        <label className="block text-sm font-medium">
          {t('email')}
          <input name="email" type="email" required className={inputClass} />
          {err('email')}
        </label>
        <label className="block text-sm font-medium">
          {t('phone')}
          <input name="phone" type="tel" className={inputClass} />
          {err('phone')}
        </label>
        <label className="block text-sm font-medium">
          {t('travelers')}
          <input
            name="travelers"
            type="number"
            min={1}
            max={100}
            className={inputClass}
          />
          {err('travelers')}
        </label>
        <label className="block text-sm font-medium">
          {t('travelDate')}
          <input name="travelDate" type="date" className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          {t('tour')}
          <select
            name="tour"
            defaultValue={defaultTour ?? ''}
            className={inputClass}
          >
            <option value="">{t('anyTour')}</option>
            {tours.map((tour) => (
              <option key={tour.id} value={tour.id}>
                {tour.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium">
        {t('message')}
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          className={inputClass}
        />
        {err('message')}
      </label>

      <p className="text-xs text-stone-500">
        {t.rich('consent', {
          link: (chunks) => (
            <Link href="/legal/privacy-policy" className="underline">
              {chunks}
            </Link>
          ),
        })}
      </p>

      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''}
        options={{ language: locale === 'bn' ? 'bn' : 'en' }}
      />

      {state.status === 'error' && state.captchaFailed && (
        <p className="text-sm text-red-600">{t('captchaError')}</p>
      )}
      {state.status === 'error' && !state.fieldErrors && !state.captchaFailed && (
        <p className="text-sm text-red-600">{t('error')}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-stone-900 px-6 py-3 text-white hover:bg-stone-700 disabled:opacity-50"
      >
        {pending ? t('sending') : t('submit')}
      </button>
    </form>
  )
}