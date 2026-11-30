# @rk/ui

UI components and behaviors for rk, built on ui-sdk (`@ui-sdk/core` plus one
adapter package per framework). Source is consumed directly by the workspace's
Vite apps; there is no build step.

## Setup

- Package: `@rk/ui` (`packages/ui`), pnpm + Turborepo.
- Run commands from the repo root with the package filter, for example
  `pnpm --filter @rk/ui test`.
- Local scripts: `lint`, `lint:fix`, `test`, `typecheck`. There is no `build`
  script.
- Entries: `@rk/ui/primitive` exports the framework-free primitives;
  `@rk/ui/react` exports the React parts; `@rk/ui/global.css` exports the
  Tailwind and theme stylesheet.
- Before using ui-sdk, follow the ui-sdk skill if it is installed.
- Read `node_modules/@ui-sdk/react/docs/llms.txt` to see what is available.
- To build a new component, also search
  `node_modules/@ui-sdk/react/docs/core.md` by heading, and read
  `node_modules/@ui-sdk/react/docs/rendering.md` next to it.
- Shared dependency versions come from the workspace `catalog` in
  `pnpm-workspace.yaml`; never pin shared versions here.
- See the repository root `AGENTS.md` for workspace-wide rules.

## Layout

- `src/primitive/<name>/primitive.ts` — the framework-free primitive: state,
  changes, parts, and ARIA. No React, no DOM.
- `src/primitive/<name>/index.ts` — exports one primitive and its options type.
- `src/primitive/index.ts` — primitive exports for the `@rk/ui/primitive` entry.
- `src/primitive/primitives.test.ts` — Vitest coverage for primitive state and
  part attributes.
- `src/react/<name>/<name>.tsx` — the React rendering of a primitive via
  `createParts`; every file starts with `"use client"`. Each component owns its
  Tailwind classes in this file and merges the caller's `className` with `cn`.
- `src/react/<name>/index.ts` — exports one component's React parts. Multi-part
  components export a composite object such as `Dialog.Root` and
  `Dialog.Trigger`; single-part components stay callable.
- `src/react/index.ts` — React component exports for the `@rk/ui/react` entry.
- `src/lib/cn.ts` — the `cn` class-name helper (`clsx` + `tailwind-merge`) and
  `cnPart`, which resolves state-dependent `className` functions.
- `src/style/global.css` — the exported `@rk/ui/global.css` stylesheet:
  Tailwind import, theme tokens, `@theme` utilities, base styles, and the
  `@source` directive that scans `src/react` for component classes. It contains
  no component styles.
- `oxfmt.config.ts` and `oxlint.config.ts` — package formatting and lint rules.
- `README.md`, `vitest.config.ts`, and `tsconfig.json` — package introduction,
  test setup, and typechecking.

## Rules

- Follow the ui-sdk skill and the docs listed in Setup before implementing or
  changing a component.
- Keep primitives framework-free: no React imports, no DOM access, and no
  styling. Each framework renders them from its own folder.
- React parts must come from `createParts`, or `usePart`/`usePrimitive` for
  hand-written components, in `src/react/<name>/<name>.tsx` and re-export from
  `src/react/<name>/index.ts` and `src/react/index.ts`. Primitives re-export
  from `src/primitive/<name>/index.ts` and `src/primitive/index.ts`.
- Export multi-part components as composite objects, for example
  `<Dialog.Root>`, `<Dialog.Trigger>`, `<HColumn.Root>`, `<HColumn.Cell>`,
  `<Sidebar.Root>`, `<Sidebar.Container>`, and `<Sidebar.ToggleButton>`.
  Single-part components stay callable, such as `Button` and
  `ThemeToggleButton`.
- To support another frontend library, add `src/<framework>/`, a
  `./<framework>` export, and the matching `@ui-sdk/<framework>` adapter
  package. The primitives do not change.
- Primitives report changes through `createChange` and declare
  `agent: { actions }`; the app controls values with `<key>` / `on<Key>Change`.
- Components own their Tailwind styles in their React file. Do not add component
  styles to `src/style/global.css`; it holds only the Tailwind import, theme
  tokens, base styles, and the `@source` directive. Apps import
  `@rk/ui/global.css`.
- Style parts with Tailwind utilities and `data-slot`/state variants. Write the
  Tailwind classes directly in the component's `className` prop and merge the
  caller's `className` with `cn`; use `cnPart` when the caller may pass a
  state-dependent `className` function. Do not add component CSS classes.
- Use `cva` from `class-variance-authority` for component variants. Call the
  cva function with the selected variant and merge its output with `cn`; do not
  write variant class strings as separate variables.
- `src/style/global.css` declares `@layer ui-sdk;` and scans `src/react` with
  `@source "../react"` so Tailwind generates the component classes.
- `tailwindcss`, `class-variance-authority`, `clsx`, and `tailwind-merge` are
  package dependencies so the exported stylesheet and components can resolve
  them.
- Keep this package source-only. Do not add a build step unless the consumption
  model changes.
- Add or update Vitest coverage for primitive state, part attributes, and
  controlled behavior.
- Keep TypeScript strict; no `any` without a comment explaining why.

## Building and checking

- `pnpm --filter @rk/ui test` runs the primitive test suite.
- `pnpm --filter @rk/ui typecheck` checks the package with tsc.
- `pnpm --filter @rk/ui lint` applies Oxlint/Oxfmt fixes, then checks the
  package.
- There is no build script; verify React integrations through the playground
  pages at `/ui/react/*`.
- Run `pnpm check` from the repo root for cross-package changes.

## Documents

- No package-specific documents. Workspace guidance lives in the root
  `AGENTS.md` and `docs/`.
