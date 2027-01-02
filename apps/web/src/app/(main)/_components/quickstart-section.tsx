import { Badge } from '@tiesen/ui/shadcn/badge'
import { Button } from '@tiesen/ui/shadcn/button'
import { Card } from '@tiesen/ui/shadcn/card'
import { Separator } from '@tiesen/ui/shadcn/separator'
import { ArrowRightIcon, CheckIcon, TerminalIcon } from 'lucide-react'
import Link from 'next/link'

import { PackageCommand } from '@/components/registry'

const steps = [
  {
    number: '01',
    title: 'Initialize shadcn',
    description: 'Set up the CLI and create your components.json file.',
    cmd: 'shadcn@latest init',
  },
  {
    number: '02',
    title: 'Register Tiesen UI',
    description: 'Add the registry namespace once to your project.',
    cmd: 'shadcn@latest registry add @tiesen=https://ui.tiesen.id.vn/r/{name}.json',
  },
  {
    number: '03',
    title: 'Install what you need',
    description: 'Choose an item and start making the source your own.',
    cmd: 'shadcn add @tiesen/ui-toast',
  },
]

export function QuickstartSection() {
  return (
    <section className='py-20 sm:py-24'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <Card className='gap-0 overflow-hidden rounded-3xl py-0 shadow-sm'>
          <div className='grid min-w-0 lg:grid-cols-[0.9fr_1.1fr]'>
            <div className='relative min-w-0 overflow-hidden border-b border-border bg-muted/35 p-5 sm:p-10 lg:border-r lg:border-b-0'>
              <div className='pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/10 blur-3xl' />
              <div className='relative'>
                <div className='flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm'>
                  <TerminalIcon className='size-5' />
                </div>
                <p className='mt-8 text-xs font-semibold tracking-[0.18em] text-primary'>
                  READY WHEN YOU ARE
                </p>
                <h2 className='mt-3 max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl'>
                  Add a little Tiesen to your project.
                </h2>
                <p className='mt-4 max-w-md text-sm leading-7 text-muted-foreground'>
                  No extra component runtime. Use the shadcn CLI to pull in
                  exactly what you need, then customize it in your own codebase.
                </p>
                <Button
                  variant='link'
                  nativeButton={false}
                  render={<Link href='/docs' />}
                  className='group mt-7 h-auto px-0 text-sm font-semibold text-primary'
                >
                  Read the getting started guide
                  <ArrowRightIcon
                    data-icon='inline-end'
                    className='transition-transform group-hover:translate-x-0.5'
                  />
                </Button>
              </div>
            </div>

            <div className='min-w-0 p-5 sm:p-10'>
              <div className='mb-7 flex items-center justify-between gap-3'>
                <div className='min-w-0'>
                  <p className='text-sm font-semibold'>
                    Get started in three steps
                  </p>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    One-time setup, then install by item name.
                  </p>
                </div>
                <Badge
                  variant='outline'
                  className='bg-muted/50 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase'
                >
                  shadcn CLI
                </Badge>
              </div>

              <div className='space-y-6'>
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className='flex min-w-0 gap-3 sm:gap-4'
                  >
                    <div className='flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-xs font-semibold text-muted-foreground tabular-nums'>
                      {step.number}
                    </div>
                    <div className='min-w-0 flex-1'>
                      <h3 className='text-sm font-semibold'>{step.title}</h3>
                      <p className='mt-1 text-xs leading-5 text-muted-foreground'>
                        {step.description}
                      </p>
                      <div className='mt-3 w-full max-w-full min-w-0'>
                        <PackageCommand cmd={step.cmd} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className='my-6' />

              <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                <CheckIcon className='size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400' />
                <span>Installed files become part of your source code.</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
