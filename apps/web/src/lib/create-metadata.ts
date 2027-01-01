import type { Metadata as NextMetadata } from 'next'

import manifest from '@public/manifest.json' with { type: 'json' }

export interface Metadata extends NextMetadata {
  title?: string
  keywords?: string[]
}

export function createMetadata(override: Metadata = {}): Metadata {
  const baseUrl = getBaseUrl()

  const title = override.title
    ? `${override.title} | ${manifest.name}`
    : manifest.name
  const description = override.description ?? manifest.description
  const url = override.openGraph?.url
    ? `${baseUrl}${override.openGraph.url}`
    : baseUrl

  return {
    ...override,
    metadataBase: new URL(baseUrl),
    applicationName: manifest.name,
    title,
    description,
    authors: { name: 'Tiesen', url: getBaseUrl() },
    keywords: ['Tiesen UI', 'Shadcn Registry', ...(override.keywords ?? [])],
    openGraph: {
      ...override.openGraph,
      title,
      description,
      siteName: manifest.name,
      url,
    },
    twitter: {
      ...override.twitter,
      card: 'summary_large_image',
      creatorId: '@tiesen243',
    },
    icons: {
      apple: '/apple-touch-icon.png',
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
    },
    manifest: `${baseUrl}/manifest.json`,
    verification: { google: 'dfsGgsTDdq4IwdTzb4p69XHyrPXvzFNmUMRxpuV4M8Q' },
    other: { 'dmca-site-verification': 'OWtVUlcrSVcreXYvOHpqcytheE0xQT090' },
    alternates: { canonical: url, ...override.alternates },
  }
}

export function getBaseUrl() {
  if (typeof window !== 'undefined') return window.location.origin
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return `http://localhost:${process.env.PORT ?? 3000}`
}
