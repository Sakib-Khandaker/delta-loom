'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  travelDate: z.string().optional(),
  travelers: z.coerce.number().int().min(1).max(100).optional(),
  message: z.string().trim().min(10).max(3000),
  tour: z.coerce.number().int().positive().optional(),
  locale: z.enum(['en', 'bn']),
})

export type FormState = {
  status: 'idle' | 'success' | 'error'
  fieldErrors?: Record<string, string[] | undefined>
  captchaFailed?: boolean
}

function field(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' && value.trim() !== '' ? value : undefined
}

async function verifyTurnstile(token: string | undefined) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    console.warn('TURNSTILE_SECRET_KEY is missing')
    // ডেভে চালু থাকবে, লাইভে কী না থাকলে ফর্ম বন্ধ থাকবে
    return process.env.NODE_ENV !== 'production'
  }
  if (!token) return false

  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
    },
  )
  const data = (await res.json()) as { success: boolean }
  return data.success
}

async function sendNotification(args: {
  name: string
  email: string
  phone?: string
  travelers?: number
  travelDate?: string
  language: string
  message: string
  tourTitle?: string
}) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NOTIFY_EMAIL
  if (!apiKey || !to) {
    console.warn('Email not sent: RESEND_API_KEY or NOTIFY_EMAIL is missing')
    return
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'Delta Loom <onboarding@resend.dev>',
    to,
    replyTo: args.email,
    subject: `New inquiry from ${args.name}`.replace(/[\r\n]+/g, ' '),
    text: [
      `Name: ${args.name}`,
      `Email: ${args.email}`,
      `Phone: ${args.phone ?? '-'}`,
      `Tour: ${args.tourTitle ?? '-'}`,
      `Travelers: ${args.travelers ?? '-'}`,
      `Travel date: ${args.travelDate ?? '-'}`,
      `Language: ${args.language}`,
      '',
      'Message:',
      args.message,
    ].join('\n'),
  })

  if (error) console.error('Email send failed:', error)
}

export async function submitInquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // লুকানো "হানিপট" ফিল্ড: বট এটি পূরণ করে, মানুষ দেখতেই পায় না
    if (field(formData, 'website')) return { status: 'success' }

    const captchaOk = await verifyTurnstile(
      field(formData, 'cf-turnstile-response'),
    )
    if (!captchaOk) return { status: 'error', captchaFailed: true }

  const parsed = schema.safeParse({
    name: field(formData, 'name'),
    email: field(formData, 'email'),
    phone: field(formData, 'phone'),
    travelDate: field(formData, 'travelDate'),
    travelers: field(formData, 'travelers'),
    message: field(formData, 'message'),
    tour: field(formData, 'tour'),
    locale: field(formData, 'locale'),
  })

  if (!parsed.success) {
    return { status: 'error', fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const { locale, travelDate, ...rest } = parsed.data

  try {
    const payload = await getPayload({ config })

    await payload.create({
      collection: 'inquiries',
      data: {
        ...rest,
        language: locale,
        ...(travelDate ? { travelDate } : {}),
      },
    })

    // ইনকোয়ারি সেভ হয়ে গেছে; ইমেইল ব্যর্থ হলেও গ্রাহক সফল বার্তা পাবেন
    try {
      let tourTitle: string | undefined
      if (rest.tour) {
        const tourDoc = await payload.findByID({
          collection: 'tours',
          id: rest.tour,
          locale: 'en',
          depth: 0,
        })
        tourTitle = tourDoc.title
      }

      await sendNotification({
        name: rest.name,
        email: rest.email,
        phone: rest.phone,
        travelers: rest.travelers,
        travelDate,
        language: locale,
        message: rest.message,
        tourTitle,
      })
    } catch (mailErr) {
      console.error('Notification failed:', mailErr)
    }

    return { status: 'success' }
  } catch (err) {
    console.error('Inquiry save failed:', err)
    return { status: 'error' }
  }
}