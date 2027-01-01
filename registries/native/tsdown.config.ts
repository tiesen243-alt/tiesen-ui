import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/**/*.{ts,tsx}'],
  dts: true,
  minify: true,
  shims: true,
})
