import { llms, loader } from 'fumadocs-core/source'
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import * as z from 'zod'

import { docsRoute } from '@/lib/shared'

const docs = defineDocs({
  dir: 'content',
  docs: {
    schema: pageSchema.extend({
      tags: z.array(z.string()).default([]),
    }),
  },
  meta: {
    schema: metaSchema,
  },
})

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
})

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
})
