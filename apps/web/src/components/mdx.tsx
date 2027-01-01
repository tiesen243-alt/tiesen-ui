import type { MDXComponents } from 'mdx/types'

import * as steps from 'fumadocs-ui/components/steps'
import * as tabs from 'fumadocs-ui/components/tabs'
import defaultMdxComponents from 'fumadocs-ui/mdx'

import * as registries from '@/components/registry'

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...components,
    ...steps,
    ...tabs,

    ...registries,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
