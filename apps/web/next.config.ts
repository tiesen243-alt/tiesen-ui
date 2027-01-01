import type { NextConfig } from 'next'

import { createMDX } from 'fumadocs-mdx/next'

const withMDX = createMDX()

const nextConfig = {
  reactStrictMode: true,
  typescript: { ignoreBuildErrors: true },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },

  images: {
    localPatterns: [
      {
        pathname: '/api/og',
      },
    ],
  },

  agentRules: false,
  experimental: { agentUpgrade: false },
} satisfies NextConfig

export default withMDX(nextConfig)
