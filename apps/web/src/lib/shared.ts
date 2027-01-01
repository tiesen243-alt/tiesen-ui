import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

import manifest from '@public/manifest.json' with { type: 'json' }

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: manifest.name,
    },
  }
}
