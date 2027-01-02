import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const REGISTRY_DIR = join(process.cwd(), 'public/r')

const PATH_RULES = {
  example: { from: 'src/', to: '' },
  hook: { from: '../../registries/hook/src/', to: '' },
  lib: { from: '../../registries/lib/src/', to: '' },
  native: {
    from: '../../registries/native/src/components/',
    to: 'components/native/',
  },
  ui: {
    from: '../../registries/ui/src/components/',
    to: 'components/ui/',
  },
} as const

type RegistryKind = keyof typeof PATH_RULES

interface UpdateResult<T> {
  changed: boolean
  value: T
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getRegistryKind(name: string): RegistryKind | null {
  if (name.startsWith('example-')) return 'example'
  if (name.startsWith('hook-')) return 'hook'
  if (name.startsWith('lib-')) return 'lib'
  if (name.startsWith('native-')) return 'native'
  if (name.startsWith('ui-')) return 'ui'

  return null
}

function updateFilePath(name: string, filePath: string): string {
  const kind = getRegistryKind(name)
  if (!kind) return filePath

  const { from, to } = PATH_RULES[kind]
  if (!filePath.startsWith(from)) return filePath

  return `${to}${filePath.slice(from.length)}`
}

function updateItem(item: unknown): UpdateResult<unknown> {
  if (
    !isRecord(item) ||
    typeof item.name !== 'string' ||
    !Array.isArray(item.files)
  ) {
    return { changed: false, value: item }
  }

  const itemName = item.name
  let changed = false
  const files: unknown[] = []

  for (const file of item.files) {
    if (!isRecord(file) || typeof file.path !== 'string') {
      files.push(file)
      continue
    }

    const nextPath = updateFilePath(itemName, file.path)
    if (nextPath !== file.path) {
      changed = true
      files.push({ ...file, path: nextPath })
      continue
    }

    files.push(file)
  }

  if (!changed) return { changed: false, value: item }
  return { changed: true, value: { ...item, files } }
}

function updateRegistry(data: unknown): UpdateResult<unknown> {
  if (!isRecord(data)) return { changed: false, value: data }

  if (Array.isArray(data.items)) {
    let changed = false
    const items: unknown[] = []

    for (const item of data.items) {
      const result = updateItem(item)
      if (result.changed) changed = true
      items.push(result.value)
    }

    if (!changed) return { changed: false, value: data }
    return { changed: true, value: { ...data, items } }
  }

  return updateItem(data)
}

async function updatePaths() {
  const entries = await readdir(REGISTRY_DIR, { withFileTypes: true })
  const jsonFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .toSorted()

  const results = await Promise.all(
    jsonFiles.map(async (fileName) => {
      const filePath = join(REGISTRY_DIR, fileName)
      const raw = await readFile(filePath, 'utf8')
      const parsed: unknown = JSON.parse(raw)
      const result = updateRegistry(parsed)

      if (!result.changed) return false

      await writeFile(filePath, JSON.stringify(result.value, null, 2))
      return true
    })
  )

  const updatedCount = results.filter(Boolean).length
  console.log(`Updated ${updatedCount} registry file(s) in apps/web/public/r`)
}

await updatePaths()
