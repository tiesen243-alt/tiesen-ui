import type { MetadataRoute } from 'next'

import { getBaseUrl } from '@tiesen/lib'

import { source } from '@/lib/source'

const url = (path: string): string => new URL(path, getBaseUrl()).toString()

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getPages()

  return [
    {
      changeFrequency: 'yearly',
      priority: 1,
      url: url('/'),
    },
    ...pages.map((page) => ({
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      url: url(page.url),
    })),
  ]
}
