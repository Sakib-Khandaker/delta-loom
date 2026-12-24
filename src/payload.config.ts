import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { Destinations } from './collections/Destinations'
import { Tours } from './collections/Tours'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Inquiries } from './collections/Inquiries'
import { Pages } from './collections/Pages'
import { SiteSettings } from './globals/SiteSettings'

import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Destinations, Tours, Inquiries, Pages],
  globals: [SiteSettings],
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'বাংলা', code: 'bn' },
    ],
    defaultLocale: 'en',
    fallback: true, // বাংলা খালি থাকলে ইংরেজি দেখাবে
  },
  
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
    plugins: [
    vercelBlobStorage({
      // টোকেন না থাকলে (লোকালে) আগের মতো ডিস্কেই সংরক্ষণ হবে
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // ব্রাউজার থেকে সরাসরি আপলোড, Vercel-এর ৪.৫ MB অনুরোধ-সীমা এড়াতে
      clientUploads: true,
    }),
  ],

})
