import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

import manifest from '@public/manifest.json' with { type: 'json' }
import { GlobeIcon } from 'lucide-react'

export const appName = manifest.name
export const appDescription = manifest.description
export const docsRoute = '/docs'
export const gitConfig = {
  user: 'tiesen243-alt',
  repo: 'tiesen-ui',
  branch: 'main',
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      {
        type: 'icon',
        text: 'Portfolio',
        icon: <GlobeIcon />,
        url: 'https://tiesen.id.vn',
      },
    ],
  }
}
