import type { CollectionConfig } from 'payload'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'tour', 'status', 'createdAt'],
  },
  access: {
    // শুধু আমাদের সার্ভার অ্যাকশন তৈরি করবে (Local API এই নিয়ম পাশ কাটায়),
    // বাইরের কেউ REST API দিয়ে স্প্যাম পাঠাতে পারবে না
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'tour', type: 'relationship', relationTo: 'tours' },
    { name: 'travelDate', type: 'date' },
    { name: 'travelers', type: 'number', min: 1 },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'language',
      type: 'select',
      options: [
        { label: 'English', value: 'en' },
        { label: 'বাংলা', value: 'bn' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Booked', value: 'booked' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}