# Repository guide

## Project shape

This repository is a Bun workspace managed by Turborepo. It contains the public website and documentation in `apps/web`, a React Native showcase in `apps/mobile`, and source registries in `registries/*`.

### Web showcase and documentation

- Documentation source is MDX under `apps/web/content/`: root guides (`index.mdx`) and registry sections (`hooks`, `ui/`, `native/`, `lib/`). Registry index files provide section landing pages and navigation metadata. Item pages generally explain purpose, show install commands via `<InstallComponent comp='…' />`, include source with `<ComponentSource comp='…' />`, and document usage/API. Keep frontmatter `title`, `description`, and `tags` aligned with existing pages.
- Web previews and install/source blocks are backed by the generated registry index in `apps/web/__registry__` (generated output; do not hand-edit). Registry definitions and source are in `registries/ui`, `registries/native`, and `registries/lib`; generation is wired through `scripts/build-registry.ts` and `apps/web/build-registry.ts`.
- Shared web metadata helpers are in `apps/web/src/lib/create-metadata.ts`. Global theme tokens is in `registries/ui/src/tailwind.css` as its stylesheet reference.

### Mobile showcase

- `src/app/components/index.tsx` is the component catalog landing screen. It groups links to individual demos under `src/app/components/` (plural route names); each route showcases one or more native registry components.
- Reusable showcase framing is in `src/components/showcase.tsx` (`Showcase` and `ShowcaseSection`). Use it for component demo pages for consistent safe-area handling, titles, descriptions, and surfaces.

### Registries and shared code

- `registries/hook/src/hooks` contains shared hooks;`registries/ui/src/components` contains web components; `registries/native/src/components` contains React Native components; `registries/lib/src/lib` contains shared utilities. Each package exposes its public registry through `src/index.ts` and builds with `tsdown`.
- Component files generally keep implementation and variant definitions together, use `cva` for variants, and use `cn` from `@tiesen/lib/utils` to combine class names. Native components use Uniwind class names and React Native primitives; web components use React DOM primitives and Tailwind classes.
- `registries/*/src/index.ts` is the package export surface. Add or update exports there when introducing a public registry item.
- The web and mobile apps consume workspace packages through explicit package exports such as `@tiesen/native/components/button`; app-local aliases are `@/*`.

## Coding and formatting conventions

- TypeScript is strict. Prefer inferred types where clear, explicit `interface` declarations for object/component props, and `import type` for type-only dependencies. Avoid `any`, non-null assertions, and unsafe casts; lint rules enforce this.
- Use named exports for library/components and the existing default-export convention for Next.js and Expo route screens. Use function declarations for components and helpers unless a local callback or concise expression is clearer.
- Use single quotes, no semicolons, two spaces, LF endings, trailing commas where supported, and parentheses around arrow-function parameters. JSX attributes use single quotes. Oxfmt sorts imports and Tailwind classes (`cn`/`cva`). Run the formatter instead of manually reordering long class strings.
- Group imports with a blank line between external/package imports and project-local imports. Use the configured aliases and package exports instead of deep relative paths across packages.
- Prefer React/React Native primitives already used in the relevant package, semantic/accessibility props, and small focused components. Keep platform-specific code in its platform package; do not import native implementation into web UI or vice versa.
- Follow nearby files for naming: kebab-case filenames, PascalCase components/types, camelCase values/functions, and uppercase constants for stable module-level data.
- Always import Lucide icons (`lucide-react` / `lucide-react-native`) using the `Icon` suffix (e.g., `CheckIcon` instead of `Check`).
- MDX uses standard Markdown headings, fenced code blocks with language identifiers, and project MDX components for registry installation, source, and previews. Match the surrounding registry docs' heading order and frontmatter.

## Required checks after every task

After completing any task, run all three repository checks from the root, even if the change seems limited:

```bash
bun run format
bun run lint
bun run typecheck
```

`format` is a check (`oxfmt --check`); if it reports formatting differences, run `bun run format:fix`, then rerun all three checks. `lint` is Oxlint. `typecheck` runs the workspace TypeScript checks through Turborepo. Report any failures and distinguish pre-existing issues from issues introduced by the task.

Other useful root commands: `bun run dev`, `bun run build`, and `bun run clean`. Use package scripts when a task is scoped to one workspace.
