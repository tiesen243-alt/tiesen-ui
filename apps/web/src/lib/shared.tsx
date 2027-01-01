import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

import manifest from '@public/manifest.json' with { type: 'json' }
import { GlobeIcon } from 'lucide-react'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: manifest.name,
    },
    githubUrl: 'https://github.com/tiesen243-alt/tiesen-ui',
    links: [
      {
        icon: <GlobeIcon />,
        text: 'Portfolio',
        type: 'icon',
        url: 'https://tiesen.id.vn',
      },
    ],
  }
}
