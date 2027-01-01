import {
  Code2,
  GitBranch,
  Layers,
  SlidersHorizontal,
} from 'lucide-react'

const principles = [
  {
    icon: Code2,
    title: 'Own the source',
    description:
      'Registry items are copied into your project. Read the implementation, change it, and keep it for as long as you need.',
  },
  {
    icon: Layers,
    title: 'Compose freely',
    description:
      'Small, focused building blocks are designed to work with your existing app instead of introducing another black box.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Make it yours',
    description:
      'Adjust the markup, styles, behavior, and API to match your product. The source is yours to shape.',
  },
  {
    icon: GitBranch,
    title: 'Built for your stack',
    description:
      'Choose web components, native primitives, or shared TypeScript utilities without changing the way you work.',
  },
]

export function PrinciplesSection() {
  return (
    <section className='border-y border-border/70 bg-muted/30 py-20 sm:py-24'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl'>
          <p className='text-xs font-semibold tracking-[0.18em] text-primary'>
            LESS MAGIC. MORE OWNERSHIP.
          </p>
          <h2 className='mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl'>
            Your project should
            <span className='text-muted-foreground'> stay yours.</span>
          </h2>
          <p className='mt-4 text-sm leading-7 text-muted-foreground sm:text-base'>
            Tiesen UI gives you a practical starting point without hiding the
            decisions that make your application unique.
          </p>
        </div>

        <div className='mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4'>
          {principles.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className='relative'>
              <div className='flex size-10 items-center justify-center rounded-xl border border-border bg-background text-primary shadow-sm'>
                <Icon className='size-[18px]' />
              </div>
              <p className='mt-5 text-xs font-semibold tabular-nums text-muted-foreground'>
                0{index + 1}
              </p>
              <h3 className='mt-1 text-base font-semibold'>{title}</h3>
              <p className='mt-2 text-sm leading-6 text-muted-foreground'>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
