import type { RegistryItem } from 'shadcn/schema'

export default [
  {
    name: 'ui-open-graph',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/ui/src/components/open-graph.tsx',
      },
    ],
  },
  {
    name: 'ui-skeleton',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/ui/src/components/skeleton.tsx',
      },
    ],
    css: {
      '--animate-shimmer': 'shimmer 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      '@keyframes shimmer': {
        '0%': {
          'background-position': '200% 0',
        },
        '100%': {
          'background-position': '-200% 0',
        },
      },
    },
  },
  {
    name: 'ui-toast',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/ui/src/components/toast.tsx',
      },
    ],
  },
  {
    name: 'ui-typography',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/ui/src/components/typography.tsx',
      },
    ],
  },
] satisfies RegistryItem[]
