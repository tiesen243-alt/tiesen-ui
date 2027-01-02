import type { RegistryItem } from 'shadcn/schema'

import { getBaseUrl } from '@tiesen/lib'

export default [
  {
    name: 'hook-use-form',
    type: 'registry:hook',
    registryDependencies: [`${getBaseUrl()}/r/lib-standard-schema.json`],
    files: [
      {
        type: 'registry:hook',
        path: '../../registries/hook/src/hooks/use-form.tsx',
      },
    ],
  },
  {
    name: 'hook-use-isomorphic-layout-effect',
    type: 'registry:hook',
    files: [
      {
        type: 'registry:hook',
        path: '../../registries/hook/src/hooks/use-isomorphic-layout-effect.ts',
      },
    ],
  },
] satisfies RegistryItem[]
