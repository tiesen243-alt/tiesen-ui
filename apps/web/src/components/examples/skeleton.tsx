'use client'

import { Skeleton } from '@tiesen/ui/components/skeleton'

export default function SkeletonShowcase() {
  return (
    <div className='flex w-full flex-col gap-8 p-4'>
      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Shapes</h2>
          <p className='text-sm text-muted-foreground'>
            Use the shape that matches the content being loaded.
          </p>
        </div>

        <div className='flex items-center gap-4'>
          <Skeleton variant='circular' className='size-12' />
          <div className='flex flex-1 flex-col gap-2'>
            <Skeleton variant='text' className='h-4 w-40' />
            <Skeleton variant='text' className='h-3 w-56' />
          </div>
        </div>

        <Skeleton variant='rectangular' className='h-28 w-full' />
      </section>

      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Animations</h2>
          <p className='text-sm text-muted-foreground'>
            Choose a pulse, shimmer, or static loading treatment.
          </p>
        </div>

        <Skeleton animation='pulse' className='h-4 w-full' />
        <Skeleton animation='shimmer' className='h-4 w-4/5' />
        <Skeleton animation='solid' className='h-4 w-3/5' />
      </section>
    </div>
  )
}
