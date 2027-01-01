import { Typography } from '@tiesen/ui/components/typography'
import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { createMetadata } from '@/lib/create-metadata'
import { baseOptions } from '@/lib/shared'

export const metadata = createMetadata({
  openGraph: {
    images: '/api/og',
  },
})

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className='container py-4'>
        <Typography>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
          porttitor quis velit malesuada volutpat. Nulla ultricies dolor rutrum,
          facilisis sapien nec, consequat neque. Donec vel ullamcorper augue,
          vel bibendum libero. Nunc eleifend, erat eget hendrerit posuere, mi
          dolor posuere ligula, in dignissim nibh magna eget enim. Quisque eu
          convallis nulla, sit amet commodo velit. Nulla ut ligula mi. Nam quis
          dui mollis, eleifend lorem in, gravida neque. Praesent venenatis,
          ligula tincidunt dictum vulputate, purus tellus tristique nisi, vitae
          consectetur sem metus id orci. Ut placerat arcu id dolor interdum
          consequat. Aenean condimentum cursus eros, eleifend mollis ligula
          convallis ut. Ut feugiat vehicula sodales. Integer ut lectus a justo
          malesuada bibendum. Vivamus fringilla blandit neque eget volutpat.
          Nullam aliquet nisl vel tellus vulputate vestibulum. Pellentesque
          volutpat odio vel justo iaculis, in varius nisl auctor.
        </Typography>
      </main>
    </HomeLayout>
  )
}
