import Link from 'next/link'

const footerLinks = [
  { label: 'Documentation', href: '/docs' },
  { label: 'UI', href: '/docs/ui' },
  { label: 'Native', href: '/docs/native' },
  { label: 'Hooks', href: '/docs/hooks' },
  { label: 'Lib', href: '/docs/lib' },
]

export function SiteFooter() {
  return (
    <footer className='border-t border-border/70'>
      <div className='container mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8'>
        <div>
          <Link href='/' className='text-sm font-semibold tracking-tight'>
            Tiesen UI
          </Link>
          <p className='mt-1 text-xs text-muted-foreground'>
            Source-first building blocks for your next idea.
          </p>
        </div>

        <nav
          aria-label='Footer navigation'
          className='flex flex-wrap gap-x-5 gap-y-2'
        >
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='text-xs text-muted-foreground transition hover:text-foreground'
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
