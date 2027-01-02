'use client'

import { Callout } from 'fumadocs-ui/components/callout'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
import { Tab, Tabs } from 'fumadocs-ui/components/tabs'
import { Suspense, useMemo } from 'react'

import { Index } from '../../__registry__'

function ComponentSource({ comp }: { comp: keyof typeof Index }) {
  const code = Index[comp]?.files?.at(0)?.content
  if (typeof code === 'undefined')
    return <Callout type='error'>Source code not available</Callout>
  return <DynamicCodeBlock lang='tsx' code={code} />
}

function PreviewComponent({ comp }: { comp: keyof typeof Index }) {
  const Comp = useMemo(() => {
    const Component = Index[comp]?.component
    if (typeof Component === 'undefined') return null

    return <Component />
  }, [comp])

  return (
    <Suspense
      fallback={
        <div className='h-96 w-full animate-pulse rounded-sm bg-muted' />
      }
    >
      <div className='not-prose flex min-h-96 flex-col items-center justify-center overflow-x-auto overflow-y-hidden'>
        {Comp}
      </div>
    </Suspense>
  )
}

const items = [
  { key: 'npm', cmd: 'npx' },
  { key: 'yarn', cmd: 'yarn dlx' },
  { key: 'pnpm', cmd: 'pnpm dlx' },
  { key: 'bun', cmd: 'bunx --bun' },
]

function PackageCommand({ cmd }: { cmd: string }) {
  return (
    <div className='w-full max-w-full min-w-0'>
      <Tabs items={items.map((i) => i.key)}>
        {items.map((item) => (
          <Tab key={item.key} value={item.key} className='min-w-0'>
            <DynamicCodeBlock lang='sh' code={`${item.cmd} ${cmd}`} />
          </Tab>
        ))}
      </Tabs>
    </div>
  )
}

function InstallComponent({ comp }: { comp: keyof typeof Index }) {
  return <PackageCommand cmd={`shadcn add @tiesen/${comp}`} />
}

export { ComponentSource, PreviewComponent, PackageCommand, InstallComponent }
