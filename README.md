# Tiesen UI

Tiesen UI is an evolving collection of reusable interface components and developer utilities for modern application development. It is distributed through a shadcn-compatible registry workflow, so you can add only what you need and keep the implementation directly in your own codebase.

Rather than treating components as a black box, Tiesen UI gives you source code you can read, adapt, extend, and maintain alongside your application.

## Why source-first?

- **Own your code.** Installed items become part of your project. There is no hidden component runtime tying your application to an opaque package.
- **Customize without limits.** Adjust the implementation, styling, and behavior to fit your product and conventions.
- **Build with TypeScript.** APIs are designed to provide useful types and editor support.
- **Work across platforms.** Build for browser and native application environments with a consistent source-first workflow.
- **Compose with your stack.** Use the pieces that make sense for your project and combine them with your existing tools.

Tiesen UI is continuously evolving. New ideas and improvements can be added without requiring consumers to adopt an entirely new architecture.

## Getting started

Visit the [Tiesen UI documentation](https://ui.tiesen.id.vn) and follow the [installation guide](https://ui.tiesen.id.vn/docs/installation) to configure the shadcn CLI for your project.

Once the registry is configured, browse the documentation, choose an item, and install it with the CLI. The generated source is placed in your project, where you can customize it like the rest of your code.

Check each item's documentation for its requirements and setup notes before using it.

## Development

### Requirements

- [Bun](https://bun.sh/) **1.5.0** or newer
- [Node.js](https://nodejs.org/) **24.20.0** or newer

The repository uses Bun workspaces and [Turborepo](https://turbo.build/repo) to manage development tasks across the project.

### Set up the project

Clone the repository and install dependencies:

```bash
git clone https://github.com/tiesen243-alt/tiesen-ui.git
cd tiesen-ui
bun install
```

### Run the project

Start the development tasks configured for the workspace:

```bash
bun dev
```

To work on an individual application, run its script from the corresponding directory.

**Web application**

```bash
cd apps/web
bun run dev
```

**Mobile preview application**

```bash
cd apps/mobile
bun run start
```

### Common commands

Run these commands from the repository root:

| Command              | Description                                                         |
| -------------------- | ------------------------------------------------------------------- |
| `bun run build`      | Build workspace packages and applications that define a build task. |
| `bun run typecheck`  | Run TypeScript checks across the workspace.                         |
| `bun run lint`       | Check the codebase with Oxlint.                                     |
| `bun run lint:fix`   | Apply available Oxlint fixes.                                       |
| `bun run format`     | Check formatting with Oxfmt.                                        |
| `bun run format:fix` | Format supported files with Oxfmt.                                  |
| `bun run clean`      | Remove generated build artifacts and workspace caches.              |

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a branch for your change:

   ```bash
   git checkout -b feature/my-change
   ```

3. Install dependencies with `bun install`.
4. Make your changes and run the relevant checks:

   ```bash
   bun run typecheck
   bun run lint
   bun run format
   ```

5. Commit your changes and open a pull request.

For larger changes, consider opening an issue first to discuss the approach.

## License

Tiesen UI is open source under the [MIT License](LICENSE).
