import type { Metadata } from 'next'

import manifest from '@public/manifest.json' with { type: 'json' }
import { getBaseUrl } from '@tiesen/lib'
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import { createRelativeLink } from 'fumadocs-ui/mdx'
import { notFound } from 'next/navigation'

import { getMDXComponents } from '@/components/mdx'
import { createMetadata } from '@/lib/create-metadata'
import { gitConfig } from '@/lib/shared'
import { source } from '@/lib/source'

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const { body: MDXContent, toc } = await page.data.load()
  const markdownUrl = `${page.url}.mdx`

  const { title, description = '' } = page.data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `${getBaseUrl()}${page.url}`,
    author: {
      '@type': 'Person',
      name: 'Tiesen',
      url: 'https://tiesen.id.vn',
    },
    publisher: {
      '@type': 'Organization',
      name: manifest.name,
      logo: {
        '@type': 'ImageObject',
        url: `${getBaseUrl()}/icon-512.png`,
      },
    },
    image: `${getBaseUrl()}/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
  }

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className='mb-0'>
        {page.data.description}
      </DocsDescription>
      <div className='flex flex-row items-center gap-2 border-b pb-6'>
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/apps/web/content/${encodeURI(page.path)}`}
        />
      </div>
      <DocsBody>
        <MDXContent
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>

      <script
        type='application/ld+json'
        // oxlint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c'),
        }}
      />
    </DocsPage>
  )
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(
  props: PageProps<'/docs/[[...slug]]'>
): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const { title, description = '' } = page.data

  return createMetadata({
    title,
    description,
    keywords: page.data.tags,
    openGraph: {
      images: `/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
      url: page.url,
    },
  })
}
