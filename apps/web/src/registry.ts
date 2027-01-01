import type { Registry } from 'shadcn/schema'

import manifest from '@public/manifest.json' with { type: 'json' }
import libRegistry from '@tiesen/lib/registry'
import nativeRegistry from '@tiesen/native/registry'
import uiRegistry from '@tiesen/ui/registry'

import { getBaseUrl } from '@/lib/create-metadata'

export default {
  name: manifest.name,
  homepage: getBaseUrl(),
  items: [...libRegistry, ...nativeRegistry, ...uiRegistry],
} satisfies Registry
