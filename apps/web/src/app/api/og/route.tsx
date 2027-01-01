import type { NextRequest } from 'next/server'

import manifest from '@public/manifest.json' with { type: 'json' }
import { OpenGraph } from '@tiesen/ui/components/open-graph'
import { ImageResponse } from 'next/og'
import fs from 'node:fs/promises'
import path from 'node:path'

import { createMetadata } from '@/lib/create-metadata'

const meta = createMetadata()

export const GET = async (request: NextRequest) => {
  const { searchParams, hostname } = new URL(request.url)
  const title = searchParams.get('title') ?? meta.title
  const description = searchParams.get('description') ?? meta.description ?? ''
  let image = searchParams.get('image') ?? undefined
  if (image && !image.startsWith('http'))
    image = new URL(image, request.url).toString()

  const logo = await fs.readFile(
    path.join(process.cwd(), '/public/icon-512.png')
  )

  return new ImageResponse(
    <OpenGraph
      logo={
        // oxlint-disable-next-line next/no-img-element
        <img
          src={`data:image/png;base64,${logo.toString('base64')}`}
          alt={title}
        />
      }
      appName={manifest.name}
      title={title}
      description={description}
      image={image}
      caption={hostname}
    />,
    {
      width: 1200,
      height: 630,
    }
  )
}
