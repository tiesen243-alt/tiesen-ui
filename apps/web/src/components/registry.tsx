'use client'

import { Callout } from 'fumadocs-ui/components/callout'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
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

export { ComponentSource, PreviewComponent }
