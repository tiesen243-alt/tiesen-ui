import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { HeroSection } from './_components/hero-section'
import { PrinciplesSection } from './_components/principles-section'
import { QuickstartSection } from './_components/quickstart-section'
import { RegistrySection } from './_components/registry-section'
import { SiteFooter } from './_components/site-footer'

import { createMetadata } from '@/lib/create-metadata'
import { baseOptions } from '@/lib/shared'

export const metadata = createMetadata({
  title: 'Source-first components for web and mobile',
  description:
    'A source-first registry of React, React Native, and TypeScript building blocks. Install what you need, own the code, and make it yours.',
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
