import { getDefaultConfig } from 'expo/metro-config'
import path from 'node:path'
import { withUniwindConfig } from 'uniwind/metro'

const projectRoot = import.meta.dirname
const monorepoRoot = path.resolve(projectRoot, '../../')

const config = getDefaultConfig(projectRoot)

config.watchFolders = [monorepoRoot]
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
]

config.resolver.blockList = [/\.conform.*$/u]

export default withUniwindConfig(config, {
  cssEntryFile: './src/globals.css',
  dtsFile: './src/uniwind-types.d.ts',
})
