import { loader } from 'fumadocs-core/source'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import * as z from 'zod'

const docs = defineDocs({
  dir: 'content',
  docs: {
    schema: pageSchema.extend({
      tags: z.array(z.string()).default([]),
    }),
  },
})

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: '/docs',
})
