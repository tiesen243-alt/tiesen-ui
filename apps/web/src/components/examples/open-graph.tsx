import { getBaseUrl } from '@tiesen/lib'
import { OpenGraph } from '@tiesen/ui/components/open-graph'
import Image from 'next/image'
import * as React from 'react'

import { appName } from '@/lib/shared'

const caption = getBaseUrl().replace(/^https?:\/\//u, '')
const EXAMPLES = [
  {
    name: 'Default',
    appName,
    title: 'Open Graph Demo',
    description: 'A simple example demonstrating the Open Graph component.',
    caption,
    logo: (
      <Image
        src='/icon-512.png'
        alt={appName}
        width={52}
        height={52}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    ),
  },
  {
    name: 'With image',
    appName,
    title: 'Open Graph Demo',
    description: 'A simple example demonstrating the Open Graph component.',
    caption,
    image:
      'https://1.gravatar.com/avatar/48b8ec4ce6c85e06c11bda4381a3ac6cb8161a23e5ea540544c809063090815d?size=400',
    logo: (
      <Image
        src='/icon-512.png'
        alt='Tiesen UI'
        width={52}
        height={52}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    ),
  },
  {
    name: 'Image only',
    image: 'https://tiesen.id.vn/assets/logotype.png',
    caption,
  },
] as const

function ScaledPreview({ children }: Readonly<{ children: React.ReactNode }>) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0.5)

  React.useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const updateScale = () => {
      setScale(Math.min(node.clientWidth / 1200, 1))
    }

    updateScale()

    const observer = new ResizeObserver(updateScale)
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className='relative aspect-1200/630 w-full overflow-hidden rounded-lg border border-border bg-black'
    >
      <div
        className='origin-top-left'
        style={{
          width: 1200,
          height: 630,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default function OpenGraphDemo() {
  return (
    <ul className='flex w-full flex-col gap-6 p-4'>
      {EXAMPLES.map(({ name, ...props }) => (
        <li key={name} className='flex flex-col gap-2'>
          <p className='text-lg font-semibold'>{name}</p>
          <ScaledPreview>
            <OpenGraph {...props} />
          </ScaledPreview>
        </li>
      ))}
    </ul>
  )
}
