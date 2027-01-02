import type { Metadata as NextMetadata } from 'next'

import { getBaseUrl } from '@tiesen/lib'

import { appDescription, appName } from '@/lib/shared'

export interface Metadata extends NextMetadata {
  title?: string
  keywords?: string[]
}

export function createMetadata(override: Metadata = {}): Metadata {
  const baseUrl = getBaseUrl()

  const title = override.title ? `${override.title} | ${appName}` : appName
  const description = override.description ?? appDescription
  const url = override.openGraph?.url
    ? `${baseUrl}${override.openGraph.url}`
    : baseUrl

  return {
    ...override,
    metadataBase: new URL(baseUrl),
    applicationName: appName,
    title,
    description,
    authors: { name: 'Tiesen', url: getBaseUrl() },
    keywords: [
      'Tiesen UI',
      'Shadcn Registry',
      'Source-first UI',
      'React Components',
      'React Native Components',
      'UI Component Registry',
      'Tailwind CSS',
      'Uniwind',
      'TypeScript Utilities',
      'Reusable Components',
      'Copy and Paste Components',
      'Shadcn UI',
      'Web Components',
      'Mobile UI Components',
      ...(override.keywords ?? []),
    ],
    openGraph: {
      ...override.openGraph,
      title,
      description,
      siteName: appName,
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
    alternates: { canonical: url, ...override.alternates },
  }
}
