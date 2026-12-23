import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/seo'

const staticPaths = ['', '/tours', '/destinations', '/about', '/contact']

function entry(path: string, lastModified?: string) {
  return {
    url: `${siteUrl}/${routing.defaultLocale}${path}`,
    lastModified,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
      ),
    },
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })

    const [tours, destinations, pages] = await Promise.all([
        payload.find({ collection: 'tours', depth: 0, limit: 1000 }),
        payload.find({ collection: 'destinations', depth: 0, limit: 1000 }),
        payload.find({ collection: 'pages', depth: 0, limit: 100 }),
    ])

    return [
        ...staticPaths.map((p) => entry(p)),
        ...tours.docs.map((d) => entry(`/tours/${d.slug}`, d.updatedAt)),
        ...destinations.docs.map((d) =>
        entry(`/destinations/${d.slug}`, d.updatedAt),
    ),
    ...pages.docs.map((d) => entry(`/legal/${d.slug}`, d.updatedAt)),
  ]
}