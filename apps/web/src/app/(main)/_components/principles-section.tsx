import { Badge } from '@tiesen/ui/shadcn/badge'
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@tiesen/ui/shadcn/card'
import {
  Code2Icon,
  GitBranchIcon,
  LayersIcon,
  SlidersHorizontalIcon,
} from 'lucide-react'

const principles = [
  {
    icon: Code2Icon,
    title: 'Own the source',
    description:
      'Registry items are copied into your project. Read the implementation, change it, and keep it for as long as you need.',
  },
  {
    icon: LayersIcon,
    title: 'Compose freely',
    description:
      'Small, focused building blocks are designed to work with your existing app instead of introducing another black box.',
  },
  {
    icon: SlidersHorizontalIcon,
    title: 'Make it yours',
    description:
      'Adjust the markup, styles, behavior, and API to match your product. The source is yours to shape.',
  },
  {
    icon: GitBranchIcon,
    title: 'Built for your stack',
    description:
      'Choose web components, native primitives, hooks, or shared TypeScript utilities without changing the way you work.',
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

        <div className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {principles.map(({ icon: Icon, title, description }, index) => (
            <Card key={title} className='h-full py-5'>
              <CardHeader className='px-5'>
                <div className='mb-3 flex size-10 items-center justify-center rounded-xl border border-border bg-background text-primary shadow-sm'>
                  <Icon className='size-4.5' />
                </div>
                <CardAction>
                  <Badge
                    variant='secondary'
                    className='font-mono text-[11px] tabular-nums'
                  >
                    0{index + 1}
                  </Badge>
                </CardAction>
                <CardTitle className='text-base font-semibold'>
                  {title}
                </CardTitle>
                <CardDescription className='mt-1 leading-6'>
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
