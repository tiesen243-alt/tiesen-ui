import type { RegistryItem } from 'shadcn/schema'

export default [
  {
    "name": "ui-open-graph",
    "type": "registry:ui",
    "files": [
      {
        "type": "registry:ui",
        "path": "../../registries/ui/src/components/open-graph.tsx"
      }
    ]
  },
  {
    "name": "ui-skeleton",
    "type": "registry:ui",
    "files": [
      {
        "type": "registry:ui",
        "path": "../../registries/ui/src/components/skeleton.tsx"
      }
    ]
  },
  {
    "name": "ui-toast",
    "type": "registry:ui",
    "files": [
      {
        "type": "registry:ui",
        "path": "../../registries/ui/src/components/toast.tsx"
      }
    ]
  },
  {
    "name": "ui-typography",
    "type": "registry:ui",
    "files": [
      {
        "type": "registry:ui",
        "path": "../../registries/ui/src/components/typography.tsx"
      }
    ]
  }
] satisfies RegistryItem[]
