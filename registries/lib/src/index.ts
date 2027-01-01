import type { RegistryItem } from 'shadcn/schema'

import { getBaseUrl } from '@/utils'

export default [
  {
    name: 'lib-create-env',
    type: 'registry:lib',
    registryDependencies: [`${getBaseUrl()}/r/lib-standard-schema.json`],
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/create-env.ts',
      },
    ],
  },
  {
    name: 'lib-create-id',
    type: 'registry:lib',
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/create-id.ts',
      },
    ],
  },
  {
    name: 'lib-create-safe-context',
    type: 'registry:lib',
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/create-safe-context.ts',
      },
    ],
  },
  {
    name: 'lib-date-fns',
    type: 'registry:lib',
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/date-fns.ts',
      },
    ],
  },
  {
    name: 'lib-effect-env',
    type: 'registry:lib',
    dependencies: ['effect'],
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/effect-env.ts',
      },
    ],
  },
  {
    name: 'lib-standard-schema',
    type: 'registry:lib',
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/standard-schema.ts',
      },
    ],
  },
  {
    name: 'lib-utils',
    type: 'registry:lib',
    dependencies: ['cn'],
    files: [
      {
        type: 'registry:lib',
        path: '../../registries/lib/src/lib/utils.ts',
      },
    ],
  },
] satisfies RegistryItem[]
