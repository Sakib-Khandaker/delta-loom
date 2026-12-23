import type { GlobalConfig } from 'payload'
import { revalidateSiteGlobal } from '../hooks/revalidateSite'

// শুধু https:// দিয়ে শুরু হওয়া লিংক গ্রহণ করবে (নিরাপত্তার জন্য)
const httpsUrl = (value?: string | null) =>
  !value || /^https:\/\/\S+$/.test(value) || 'Link must start with https://'

const googleMapsUrl = (value?: string | null) =>
  !value ||
  value.startsWith('https://www.google.com/maps') ||
  'Must be a Google Maps embed link starting with https://www.google.com/maps'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateSiteGlobal],
  },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'phone', type: 'text', admin: { description: 'e.g. +8801XXXXXXXXX' } },
        {
          name: 'whatsapp',
          type: 'text',
          admin: { description: 'Digits with country code, no + or spaces, e.g. 8801XXXXXXXXX' },
        },
        { name: 'email', type: 'email' },
        { name: 'address', type: 'text', localized: true },
        {
          name: 'openingHours',
          type: 'text',
          localized: true,
          admin: { description: 'e.g. Saturday - Thursday, 9:00 AM - 10:00 PM' },
        },
      ],
    },
    {
      name: 'social',
      type: 'group',
      admin: { description: 'Paste full links. Empty ones are hidden on the site.' },
      fields: [
        { name: 'facebook', type: 'text', validate: httpsUrl },
        { name: 'instagram', type: 'text', validate: httpsUrl },
        { name: 'twitter', type: 'text', validate: httpsUrl, label: 'Twitter (X)' },
        { name: 'linkedin', type: 'text', validate: httpsUrl, label: 'LinkedIn' },
      ],
    },
    {
      name: 'mapEmbedUrl',
      type: 'text',
      label: 'Google Maps embed link',
      defaultValue:
        'https://www.google.com/maps?q=Khilgaon,+Dhaka,+Bangladesh&output=embed',
      validate: googleMapsUrl,
      admin: {
        description:
          'Google Maps > your office > Share > Embed a map > copy the src="..." link only.',
      },
    },
    { name: 'showPayments', type: 'checkbox', defaultValue: true },
    {
      name: 'paymentMethods',
      type: 'array',
      admin: { description: 'Show only methods you really accept.' },
      defaultValue: [
        { name: 'bKash' },
        { name: 'Nagad' },
        { name: 'Rocket' },
        { name: 'Islami Bank' },
        { name: 'Agrani Bank' },
      ],
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'logo', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}