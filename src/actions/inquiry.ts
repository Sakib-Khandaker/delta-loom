'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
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
}

function field(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' && value.trim() !== '' ? value : undefined
}

export async function submitInquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // লুকানো "হানিপট" ফিল্ড: বট এটি পূরণ করে, মানুষ দেখতেই পায় না
  if (field(formData, 'website')) return { status: 'success' }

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
    return { status: 'success' }
  } catch (err) {
    console.error('Inquiry save failed:', err)
    return { status: 'error' }
  }
}