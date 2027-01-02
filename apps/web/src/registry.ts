import type { Registry } from 'shadcn/schema'

import manifest from '@public/manifest.json' with { type: 'json' }
import hookRegistry from '@tiesen/hook/registry'
import { getBaseUrl } from '@tiesen/lib'
import libRegistry from '@tiesen/lib/registry'
import nativeRegistry from '@tiesen/native/registry'
import uiRegistry from '@tiesen/ui/registry'

export default {
  name: manifest.name,
  homepage: getBaseUrl(),
  items: [
    ...hookRegistry,
    ...libRegistry,
    ...nativeRegistry,
    ...uiRegistry,

    {
      name: 'example-open-graph',
      type: 'registry:example',
      files: [
        {
          type: 'registry:example',
          path: 'src/components/examples/open-graph.tsx',
        },
      ],
    },
    {
      name: 'example-toast',
      type: 'registry:example',
      files: [
        {
          type: 'registry:example',
          path: 'src/components/examples/toast.tsx',
        },
      ],
    },
    {
      name: 'example-skeleton',
      type: 'registry:example',
      files: [
        {
          type: 'registry:example',
          path: 'src/components/examples/skeleton.tsx',
        },
      ],
    },
    {
      name: 'example-typography',
      type: 'registry:example',
      files: [
        {
          type: 'registry:example',
          path: 'src/components/examples/typography.tsx',
        },
      ],
    },
    {
      name: 'example-use-form',
      type: 'registry:example',
      files: [
        {
          type: 'registry:example',
          path: 'src/components/examples/use-form.tsx',
        },
      ],
    },
  ],
} satisfies Registry
