import { readdir, writeFile } from 'node:fs/promises'
import { basename, join, relative, sep } from 'node:path'

const [registry, source] = Bun.argv.slice(2)

if (!registry || !source)
  throw new Error('Usage: build-registry <registry> <source>')

const ROOT = process.cwd()
const SOURCE = join(ROOT, 'src', source)
const OUTPUT = join(ROOT, 'src/index.ts')

const CONFIG = {
  hook: { type: 'registry:hook', destination: 'hooks' },
  lib: { type: 'registry:lib', destination: 'lib' },
  native: { type: 'registry:ui', destination: 'components' },
  ui: { type: 'registry:ui', destination: 'components' },
} as const
const { type, destination } = CONFIG[registry as keyof typeof CONFIG]

async function getFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })

  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = join(dir, entry.name)

      if (entry.isDirectory()) {
        return getFiles(path)
      }

      if (
        entry.isFile() &&
        /\.(?<extension>ts|tsx)$/u.test(entry.name) &&
        !entry.name.endsWith('.d.ts')
      ) {
        return [path]
      }

      return []
    })
  )

  return files.flat()
}

async function buildRegistry() {
  const files = (await getFiles(SOURCE)).sort()

  const items = files.map((file) => {
    const path = relative(SOURCE, file).split(sep).join('/')

    return {
      name: `${registry}-${basename(file).replace(/\.(?<extension>tsx|ts)$/u, '')}`,
      type,
      files: [
        {
          type,
          path: `../../registries/${registry}/src/${destination}/${path}`,
        },
      ],
    }
  })

  const output = `import type { RegistryItem } from 'shadcn/schema'

export default ${JSON.stringify(items, null, 2)} satisfies RegistryItem[]
`

  await writeFile(OUTPUT, output)

  console.log(
    `Generated ${items.length} ${registry} registry items → ${relative(ROOT, OUTPUT)}`
  )
}

await buildRegistry()
