import { Badge } from '@tiesen/ui/shadcn/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@tiesen/ui/shadcn/card'
import {
  ArrowUpRight,
  Braces,
  Layers3,
  Smartphone,
  Webhook,
} from 'lucide-react'
import Link from 'next/link'

const registries = [
  {
    name: 'UI',
    eyebrow: 'FOR THE WEB',
    description:
      'Composable React components for polished interfaces, styled with Tailwind CSS.',
    href: '/docs/ui',
    icon: Layers3,
    accent: 'from-blue-500/15 via-indigo-500/10 to-transparent',
    iconClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    items: ['Toast', 'Skeleton', 'Typography', 'Open Graph'],
    stack: 'React · Tailwind CSS',
  },
  {
    name: 'Native',
    eyebrow: 'FOR MOBILE',
    description:
      'Native-first interface primitives for iOS and Android, styled with Uniwind.',
    href: '/docs/native',
    icon: Smartphone,
    accent: 'from-violet-500/15 via-fuchsia-500/10 to-transparent',
    iconClass: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    items: ['Button', 'Bottom Sheet', 'Field', 'Toast'],
    stack: 'React Native · Uniwind',
  },
  {
    name: 'Hooks',
    eyebrow: 'FOR STATE',
    description:
      'Lightweight React hooks for form state, validation, and lifecycle effects.',
    href: '/docs/hooks',
    icon: Webhook,
    accent: 'from-amber-500/15 via-orange-500/10 to-transparent',
    iconClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    items: ['useForm', 'Standard Schema'],
    stack: 'React · TypeScript',
  },
  {
    name: 'Lib',
    eyebrow: 'FOR YOUR LOGIC',
    description:
      'Small TypeScript utilities for shared application logic and everyday workflows.',
    href: '/docs/lib',
    icon: Braces,
    accent: 'from-emerald-500/15 via-teal-500/10 to-transparent',
    iconClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    items: ['Environment', 'Date helpers', 'Safe context', 'Identifiers'],
    stack: 'TypeScript',
  },
]

function RegistryCard({ registry }: { registry: (typeof registries)[number] }) {
  const Icon = registry.icon

  return (
    <Link
      href={registry.href}
      className='group block h-full rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
    >
      <Card className='relative h-full min-h-72 gap-6 rounded-2xl py-6 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-primary/5 group-hover:ring-primary/30'>
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b ${registry.accent} opacity-80`}
        />

        <CardHeader className='relative px-6'>
          <div
            className={`mb-4 flex size-11 items-center justify-center rounded-xl ${registry.iconClass}`}
          >
            <Icon className='size-5' />
          </div>
          <p className='text-[10px] font-semibold tracking-[0.18em] text-muted-foreground'>
            {registry.eyebrow}
          </p>
          <CardTitle className='text-2xl font-semibold tracking-tight'>
            {registry.name}
          </CardTitle>
          <CardDescription className='mt-1 leading-6'>
            {registry.description}
          </CardDescription>
          <CardAction>
            <span className='flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground'>
              <ArrowUpRight className='size-4' />
            </span>
          </CardAction>
        </CardHeader>

        <CardContent className='relative mt-auto px-6'>
          <div className='flex flex-wrap gap-1.5'>
            {registry.items.map((item) => (
              <Badge
                key={item}
                variant='outline'
                className='rounded-md bg-background/70 text-[11px] font-normal text-muted-foreground'
              >
                {item}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className='relative bg-transparent px-6 py-4 text-xs font-medium text-muted-foreground'>
          {registry.stack}
        </CardFooter>
      </Card>
    </Link>
  )
}

export function RegistrySection() {
  return (
    <section id='registries' className='scroll-mt-20 py-20 sm:py-24'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between'>
          <div className='max-w-2xl'>
            <p className='text-xs font-semibold tracking-[0.18em] text-primary'>
              FOUR COLLECTIONS, ONE WORKFLOW
            </p>
            <h2 className='mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl'>
              The right building blocks
              <span className='text-muted-foreground'> for every layer.</span>
            </h2>
          </div>
          <p className='max-w-sm text-sm leading-6 text-muted-foreground'>
            Pick a collection, install one item at a time, and keep the source
            right alongside the rest of your application.
          </p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {registries.map((registry) => (
            <RegistryCard key={registry.name} registry={registry} />
          ))}
        </div>
      </div>
    </section>
  )
}
