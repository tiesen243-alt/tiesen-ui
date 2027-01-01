import { ArrowRight, Check, Terminal } from 'lucide-react'
import Link from 'next/link'

import { PackageCommand } from '@/components/registry'

const steps = [
  {
    number: '01',
    title: 'Initialize shadcn',
    description: 'Set up the CLI and create your components.json file.',
  },
  {
    number: '02',
    title: 'Register Tiesen UI',
    description: 'Add the registry namespace once to your project.',
  },
  {
    number: '03',
    title: 'Install what you need',
    description: 'Choose an item and start making the source your own.',
  },
]

export function QuickstartSection() {
  return (
    <section className='py-20 sm:py-24'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='overflow-hidden rounded-3xl border border-border bg-card shadow-sm'>
          <div className='grid lg:grid-cols-[0.9fr_1.1fr]'>
            <div className='relative overflow-hidden border-b border-border bg-muted/35 p-7 sm:p-10 lg:border-r lg:border-b-0'>
              <div className='pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/10 blur-3xl' />
              <div className='relative'>
                <div className='flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm'>
                  <Terminal className='size-5' />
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
                <Link
                  href='/docs/installation'
                  className='group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline'
                >
                  Read the installation guide
                  <ArrowRight className='size-4 transition-transform group-hover:translate-x-0.5' />
                </Link>
              </div>
            </div>

            <div className='p-7 sm:p-10'>
              <div className='mb-7 flex items-center justify-between gap-3'>
                <div>
                  <p className='text-sm font-semibold'>
                    Get started in three steps
                  </p>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    One-time setup, then install by item name.
                  </p>
                </div>
                <span className='rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase'>
                  shadcn CLI
                </span>
              </div>

              <div className='space-y-5'>
                {steps.map((step, index) => (
                  <div key={step.number} className='flex gap-4'>
                    <div className='flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-xs font-semibold text-muted-foreground'>
                      {step.number}
                    </div>
                    <div className='min-w-0 flex-1 pb-5'>
                      <h3 className='text-sm font-semibold'>{step.title}</h3>
                      <p className='mt-1 text-xs leading-5 text-muted-foreground'>
                        {step.description}
                      </p>
                      {index === 0 ? (
                        <div className='mt-3'>
                          <PackageCommand cmd='shadcn@latest init' />
                        </div>
                      ) : null}
                      {index === 1 ? (
                        <div className='mt-3'>
                          <PackageCommand cmd='shadcn@latest registry add @tiesen=https://ui.tiesen.id.vn/r/{name}.json' />
                        </div>
                      ) : null}
                      {index === 2 ? (
                        <div className='mt-3'>
                          <PackageCommand cmd='shadcn add @tiesen/ui-toast' />
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <div className='mt-1 flex items-center gap-2 border-t border-border pt-5 text-xs text-muted-foreground'>
                <Check className='size-3.5 text-emerald-600 dark:text-emerald-400' />
                <span>Installed files become part of your source code.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
