import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/**/*.{ts,tsx}'],
  deps: { neverBundle: 'uniwind' },
  dts: true,
  minify: true,
  shims: true,
})
