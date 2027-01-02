import { Badge } from '@tiesen/ui/shadcn/badge'
import { Button } from '@tiesen/ui/shadcn/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from '@tiesen/ui/shadcn/card'
import { Separator } from '@tiesen/ui/shadcn/separator'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  Code2Icon,
  SparklesIcon,
} from 'lucide-react'
import Link from 'next/link'

const SAMPLE_CODE = `import { ToastProvider } from '@/components/ui/toast'

export function App({ children }: React.PropsWithChildren) {
  return (
    <ToastProvider position='bottom-right'>
      {children}
    </ToastProvider>
  )
}`

function CodePreview() {
  return (
    <div className='relative mx-auto w-full max-w-155 min-w-0'>
      <div className='pointer-events-none absolute -inset-5 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(63,94,194,0.20),transparent_68%)] blur-2xl' />

      <Card className='relative gap-0 overflow-hidden rounded-2xl bg-primary/10 py-0 shadow-2xl shadow-black/20 ring-primary/40'>
        <div className='flex items-center justify-between gap-2 px-4 py-3'>
          <div className='flex items-center gap-2'>
            <span className='size-2.5 rounded-full bg-[#ff5f57]' />
            <span className='size-2.5 rounded-full bg-[#febc2e]' />
            <span className='size-2.5 rounded-full bg-[#28c840]' />
          </div>
          <div className='flex min-w-0 items-center gap-2 truncate text-[11px] text-muted-foreground'>
            <Code2Icon className='size-3.5 shrink-0' />
            <span className='truncate'>components/ui/toast.tsx</span>
          </div>
          <Badge
            variant='outline'
            className='px-2 text-[10px] text-accent-foreground'
          >
            TSX
          </Badge>
        </div>

        <Separator className='bg-primary/40' />

        <CardContent className='min-w-0 p-4 sm:p-5'>
          <div className='w-full min-w-0'>
            <DynamicCodeBlock lang='tsx' code={SAMPLE_CODE} />
          </div>
        </CardContent>

        <CardFooter className='flex-col items-stretch gap-3 rounded-none border-t border-ring/40 bg-primary/5 p-4 sm:p-5'>
          <div className='flex items-center justify-between gap-2'>
            <span className='text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase'>
              Component preview
            </span>
            <Badge className='bg-emerald-600/10 text-xs text-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-300'>
              Example
            </Badge>
          </div>

          <Card size='sm' className='border shadow-xl ring-0'>
            <CardContent className='flex items-start gap-3'>
              <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-300'>
                <CheckIcon className='size-4' />
              </div>
              <div className='min-w-0 flex-1'>
                <CardTitle>Changes saved</CardTitle>
                <CardDescription>
                  Your component is ready to use in the project.
                </CardDescription>
              </div>
              <span className='text-xs text-muted-foreground'>now</span>
            </CardContent>
          </Card>
        </CardFooter>
      </Card>

      <Badge
        variant='outline'
        className='absolute -bottom-4 -left-3 z-20 hidden h-auto gap-2 rounded-xl bg-background/95 px-3 py-2 text-xs font-medium shadow-xl backdrop-blur sm:inline-flex'
      >
        <span className='flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary'>
          <CheckIcon className='size-3.5' />
        </span>
        Your code. Your rules.
      </Badge>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className='relative isolate overflow-hidden border-b border-border/70'>
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(63,94,194,0.12),transparent_52%)]' />
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent_88%)] bg-size-[64px_64px]' />

      <div className='container mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-8 lg:py-28'>
        <div className='relative z-10 max-w-2xl min-w-0'>
          <Badge
            variant='outline'
            className='mb-6 h-auto gap-1.5 border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wide text-primary'
          >
            <SparklesIcon data-icon='inline-start' />
            SOURCE-FIRST COMPONENT REGISTRY
          </Badge>

          <h1 className='text-4xl font-semibold tracking-[-0.055em] text-balance sm:text-5xl lg:text-[4.35rem] lg:leading-[1.05]'>
            Build with the source.
            <span className='mt-1 block text-muted-foreground'>
              Make it yours.
            </span>
          </h1>

          <p className='mt-6 max-w-xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8'>
            Thoughtful building blocks for React, React Native, and TypeScript.
            Install what you need, own the code, and shape every detail around
            your product.
          </p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Button
              size='lg'
              nativeButton={false}
              render={<Link href='/docs' />}
              className='group h-11 px-5 font-semibold shadow-sm'
            >
              Get started
              <ArrowRightIcon
                data-icon='inline-end'
                className='transition-transform group-hover:translate-x-0.5'
              />
            </Button>
            <Button
              variant='outline'
              size='lg'
              nativeButton={false}
              render={<Link href='/docs/ui' />}
              className='h-11 bg-background/80 px-5 font-semibold'
            >
              Explore the registry
              <ArrowUpRightIcon
                data-icon='inline-end'
                className='text-muted-foreground'
              />
            </Button>
          </div>

          <div className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground'>
            <span className='inline-flex items-center gap-1.5'>
              <CheckIcon className='size-3.5 text-primary' />
              Copyable source
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <CheckIcon className='size-3.5 text-primary' />
              TypeScript-first
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <CheckIcon className='size-3.5 text-primary' />
              Web and mobile
            </span>
          </div>
        </div>

        <div className='relative min-w-0 py-4 sm:px-4'>
          <CodePreview />
        </div>
      </div>

      <div className='container mx-auto flex max-w-7xl justify-center pb-7'>
        <Button
          variant='ghost'
          size='sm'
          nativeButton={false}
          render={
            <a href='#registries' aria-label='Explore what you can build' />
          }
          className='text-xs text-muted-foreground hover:text-foreground'
        >
          Explore what you can build
          <ArrowDownIcon data-icon='inline-end' />
        </Button>
      </div>
    </section>
  )
}
