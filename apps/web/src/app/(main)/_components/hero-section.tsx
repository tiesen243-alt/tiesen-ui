import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Sparkles,
} from 'lucide-react'

function CodePreview() {
  return (
    <div className='relative mx-auto w-full max-w-[620px]'>
      <div className='absolute -inset-5 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(63,94,194,0.20),transparent_68%)] blur-2xl' />

      <div className='absolute -right-3 -top-5 z-20 hidden items-center gap-2 rounded-full border border-border/80 bg-background/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur sm:flex'>
        <span className='size-2 rounded-full bg-emerald-500' />
        Type-safe by design
      </div>

      <div className='relative overflow-hidden rounded-2xl border border-white/10 bg-[#101218] shadow-2xl shadow-black/20'>
        <div className='flex items-center justify-between border-b border-white/10 px-4 py-3'>
          <div className='flex items-center gap-2'>
            <span className='size-2.5 rounded-full bg-[#ff5f57]' />
            <span className='size-2.5 rounded-full bg-[#febc2e]' />
            <span className='size-2.5 rounded-full bg-[#28c840]' />
          </div>
          <div className='flex items-center gap-2 text-[11px] text-slate-400'>
            <Code2 className='size-3.5' />
            components/ui/toast.tsx
          </div>
          <span className='rounded-md border border-white/10 px-2 py-1 text-[10px] font-medium text-slate-400'>
            TSX
          </span>
        </div>

        <div className='grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 px-4 py-5 font-mono text-[11px] leading-6 sm:px-6 sm:text-xs'>
          <div className='select-none text-right text-slate-600'>
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <div className='overflow-hidden whitespace-nowrap text-slate-300'>
            <div><span className='text-violet-300'>import</span> {'{'} <span className='text-sky-300'>ToastProvider</span> {'}'} <span className='text-violet-300'>from</span> <span className='text-emerald-300'>'@/components/ui/toast'</span></div>
            <div />
            <div><span className='text-violet-300'>export function</span> <span className='text-amber-200'>App</span>() {'{'}</div>
            <div className='pl-4'><span className='text-violet-300'>return</span> (</div>
            <div className='pl-8 text-sky-200'>&lt;ToastProvider position=<span className='text-emerald-300'>'bottom-right'</span>&gt;</div>
            <div className='pl-12 text-slate-400'>{'{'}children{'}'}</div>
            <div className='pl-8 text-sky-200'>&lt;/ToastProvider&gt;</div>
            <div className='pl-4'>)</div>
            <div>{'}'}</div>
          </div>
        </div>

        <div className='border-t border-white/10 bg-[#171a22] p-4 sm:p-5'>
          <div className='mb-3 flex items-center justify-between'>
            <span className='text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500'>
              Component preview
            </span>
            <span className='rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-medium text-emerald-300'>
              Example
            </span>
          </div>

          <div className='rounded-xl border border-white/10 bg-[#20242e] p-3 shadow-xl sm:p-4'>
            <div className='flex items-start gap-3'>
              <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300'>
                <Check className='size-4' />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-sm font-semibold text-white'>Changes saved</p>
                <p className='mt-1 text-xs leading-5 text-slate-400'>
                  Your component is ready to use in the project.
                </p>
              </div>
              <span className='text-xs text-slate-500'>now</span>
            </div>
          </div>
        </div>
      </div>

      <div className='absolute -bottom-5 -left-3 z-20 hidden items-center gap-2 rounded-xl border border-border/80 bg-background/95 px-3 py-2.5 text-xs shadow-xl backdrop-blur sm:flex'>
        <span className='flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary'>
          <Check className='size-3.5' />
        </span>
        <span className='font-medium'>Your code. Your rules.</span>
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className='relative isolate overflow-hidden border-b border-border/70'>
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(63,94,194,0.12),transparent_52%)]' />
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]' />

      <div className='container mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-8 lg:py-28'>
        <div className='relative z-10 max-w-2xl'>
          <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary'>
            <Sparkles className='size-3.5' />
            SOURCE-FIRST COMPONENT REGISTRY
          </div>

          <h1 className='text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl lg:text-[4.35rem] lg:leading-[1.05]'>
            Build with the source.
            <span className='mt-1 block text-muted-foreground'>
              Make it yours.
            </span>
          </h1>

          <p className='mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8'>
            Thoughtful building blocks for React, React Native, and TypeScript.
            Install what you need, own the code, and shape every detail around
            your product.
          </p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Link
              href='/docs/installation'
              className='group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90'
            >
              Get started
              <ArrowRight className='size-4 transition-transform group-hover:translate-x-0.5' />
            </Link>
            <Link
              href='/docs/ui'
              className='inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background/80 px-5 text-sm font-semibold transition hover:bg-muted'
            >
              Explore the registry
              <ArrowUpRight className='size-4 text-muted-foreground' />
            </Link>
          </div>

          <div className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground'>
            <span className='inline-flex items-center gap-1.5'>
              <Check className='size-3.5 text-primary' />
              Copyable source
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Check className='size-3.5 text-primary' />
              TypeScript-first
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Check className='size-3.5 text-primary' />
              Web and mobile
            </span>
          </div>
        </div>

        <div className='relative py-4 sm:px-4'>
          <CodePreview />
        </div>
      </div>

      <div className='container mx-auto flex max-w-7xl justify-center pb-7 text-muted-foreground'>
        <a
          href='#registries'
          className='inline-flex items-center gap-2 text-xs font-medium transition hover:text-foreground'
        >
          Explore what you can build
          <ArrowDown className='size-3.5' />
        </a>
      </div>
    </section>
  )
}
