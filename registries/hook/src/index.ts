import type { RegistryItem } from 'shadcn/schema'

export default [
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
