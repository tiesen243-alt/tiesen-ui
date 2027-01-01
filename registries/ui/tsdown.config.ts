import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/**/*.{ts,tsx}'],
  copy: ['./src/tailwind.css'],
  dts: true,
  minify: true,
  shims: true,
})
