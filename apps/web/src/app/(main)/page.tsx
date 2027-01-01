import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { HeroSection } from '@/app/(main)/_components/hero-section'
import { PrinciplesSection } from '@/app/(main)/_components/principles-section'
import { QuickstartSection } from '@/app/(main)/_components/quickstart-section'
import { RegistrySection } from '@/app/(main)/_components/registry-section'
import { SiteFooter } from '@/app/(main)/_components/site-footer'
import { createMetadata } from '@/lib/create-metadata'
import { baseOptions } from '@/lib/shared'

export const metadata = createMetadata({
  keywords: [
    'React components',
    'React Native',
    'shadcn registry',
    'TypeScript utilities',
  ],
  openGraph: {
    images: '/api/og?title=Build%20with%20the%20source.%20Make%20it%20yours.',
  },
})

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main>
        <HeroSection />
        <RegistrySection />
        <PrinciplesSection />
        <QuickstartSection />
      </main>

      <SiteFooter />
    </HomeLayout>
  )
}
