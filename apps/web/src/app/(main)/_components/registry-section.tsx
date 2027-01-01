import { ArrowUpRight, Braces, Layers3, Smartphone } from 'lucide-react'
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
    items: ['Button', 'Bottom Sheet', 'Select', 'Toast'],
    stack: 'React Native · Uniwind',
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
      className='group relative flex min-h-[292px] flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-7'
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${registry.accent} opacity-80`}
      />
      <div className='relative flex items-start justify-between'>
        <div
          className={`flex size-11 items-center justify-center rounded-xl ${registry.iconClass}`}
        >
          <Icon className='size-5' />
        </div>
        <span className='flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground'>
          <ArrowUpRight className='size-4' />
        </span>
      </div>

      <div className='relative mt-7'>
        <p className='text-[10px] font-semibold tracking-[0.18em] text-muted-foreground'>
          {registry.eyebrow}
        </p>
        <h3 className='mt-1 text-2xl font-semibold tracking-tight'>
          {registry.name}
        </h3>
        <p className='mt-3 max-w-sm text-sm leading-6 text-muted-foreground'>
          {registry.description}
        </p>
      </div>

      <div className='relative mt-auto pt-7'>
        <div className='flex flex-wrap gap-1.5'>
          {registry.items.map((item) => (
            <span
              key={item}
              className='rounded-md border border-border/80 bg-background/70 px-2 py-1 text-[11px] text-muted-foreground'
            >
              {item}
            </span>
          ))}
        </div>
        <div className='mt-4 border-t border-border/70 pt-3 text-xs font-medium text-muted-foreground'>
          {registry.stack}
        </div>
      </div>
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
              THREE COLLECTIONS, ONE WORKFLOW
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

        <div className='grid gap-4 md:grid-cols-3'>
          {registries.map((registry) => (
            <RegistryCard key={registry.name} registry={registry} />
          ))}
        </div>
      </div>
    </section>
  )
}
