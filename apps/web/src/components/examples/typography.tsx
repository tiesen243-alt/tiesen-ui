'use client'

import { Typography } from '@tiesen/ui/components/typography'

const samples = [
  { variant: 'h1', label: 'Heading 1', text: 'Design with clarity' },
  { variant: 'h2', label: 'Heading 2', text: 'A clear section heading' },
  { variant: 'h3', label: 'Heading 3', text: 'A smaller heading' },
  { variant: 'h4', label: 'Heading 4', text: 'A compact heading' },
  {
    variant: 'p',
    label: 'Paragraph',
    text: 'Typography creates a consistent reading rhythm across the interface.',
  },
  {
    variant: 'small',
    label: 'Small',
    text: 'Supporting information and secondary labels.',
  },
  {
    variant: 'blockquote',
    label: 'Blockquote',
    text: 'Good interfaces make complex tasks feel simple.',
  },
  { variant: 'code', label: 'Code', text: 'const ready = true' },
  {
    variant: 'caption',
    label: 'Caption',
    text: 'A caption for a visual or example.',
  },
] as const

export default function TypographyShowcase() {
  return (
    <div className='flex w-full flex-col gap-5 p-4'>
      {samples.map(({ variant, label, text }) => (
        <section key={variant} className='flex flex-col gap-2'>
          <p className='text-xs font-medium text-muted-foreground'>{label}</p>
          <Typography variant={variant}>{text}</Typography>
        </section>
      ))}
    </div>
  )
}
