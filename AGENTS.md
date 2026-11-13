# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project overview

`mui-material-expressive` is a library that brings Material 3 Expressive to
MUI. Its main export is `createM3Theme`, which generates an MUI `Theme` from a
source color or image. The theme includes M3 color tokens and component style
overrides.

- `src/createM3Theme.ts` is the public entry point that builds the theme.
- `src/tokensGenerator.ts` and `src/getTokensFromDynamicScheme.ts` generate
  color tokens with `@material/material-color-utilities`.
- `src/palette.ts` adds M3 color roles (`tertiary`, `surface`, `outline`,
  `shadow`, etc.) to MUI's palette through module augmentation.
- `src/components/*.ts` holds one file per MUI component, each with style
  overrides. They are wired up in `src/components/index.ts`.
- `src/elevation.ts` provides M3 elevation shadows. Use it instead of
  `theme.shadows`, which are Material 2 shadows.
- `stories/*.stories.tsx` contains the Storybook stories, which serve as the
  demo and visual reference.

## Package manager: pnpm only

**Use `pnpm` for everything. Never use `npm`, `yarn`, or `bun`.**

- Install: `pnpm install`
- Add a dependency: `pnpm add <pkg>` / `pnpm add -D <pkg>`
- Run a script: `pnpm run <script>` or `pnpm <script>`
- Run a binary: `pnpm exec <bin>` (not `npx`)

Do not create or commit `package-lock.json`, `yarn.lock`, or `bun.lockb`. If you
change dependencies, commit the updated `pnpm-lock.yaml` along with
`package.json`.

(The `publish` script calls `npm publish` on purpose. Leave it alone, and don't
run it unless asked.)

## Common commands

| Task                 | Command                    |
| -------------------- | -------------------------- |
| Build the library    | `pnpm build`               |
| Type-check           | `pnpm typecheck`           |
| Run Storybook        | `pnpm storybook` (port 6006) |
| Build Storybook      | `pnpm build-storybook`     |

There is no unit test suite yet (`pnpm test` intentionally fails). Before you
call a change done, make sure `pnpm typecheck` and `pnpm build` pass.

**Skip visual testing.** Don't launch Storybook, open a browser, or take
screenshots to check your changes. The maintainer reviews visuals. Your job is
to write the stories (see below) and make sure the code type-checks and builds.

## Stories are required for new UI

Every new visual capability needs a Storybook story. This includes:

- a new component override in `src/components/`
- a new **variant, color, size, shape, or other mode** added to an existing
  component, such as a new `ButtonPropsVariantOverrides` entry
- a behavior change with visible states, such as toggled, selected, or
  disabled appearance

Guidelines:

- Put stories in `stories/<Component>.stories.tsx`. If the file already exists,
  add to it.
- Use the Storybook 9 CSF3 style that existing stories follow:
  `import type { Meta, StoryObj } from "@storybook/react-vite";`, a
  `meta` object with `satisfies Meta<typeof Component>`, and named story
  exports.
- Import from `./helpers` in every story file. It loads the library's module
  augmentations, so props like `variant="tonal"` type-check. It also provides
  inline icons (`HomeIcon`, `MenuIcon`, ...). Use those instead of adding
  `@mui/icons-material`, and add any new icons there.
- Import components directly from `@mui/material`. The theme is supplied by
  `.storybook/preview.ts`, so don't wrap stories in your own `ThemeProvider`.
- When you add a new variant, color, or size, also add it to the story's prop
  types or `argTypes` so it appears in the Controls panel.
- If a mode has several values, such as sizes, add a story that shows all of
  them side by side so they can be compared visually.

## Code conventions

- TypeScript is `strict`, with `noUncheckedIndexedAccess` and
  `verbatimModuleSyntax`. Use `import type` / inline `type` specifiers for
  type-only imports.
- ESM only (`"type": "module"`).
- Component override files follow this pattern:

  ```ts
  import type { Theme } from "@mui/material";
  import type { MuiComponents } from ".";

  export type Foo = MuiComponents["MuiFoo"];

  declare module "@mui/material/Foo" {
    // prop overrides (variants, colors, sizes) go here
  }

  export default function foo(theme: Theme): Foo {
    return { styleOverrides: { /* ... */ }, variants: [ /* ... */ ] };
  }
  ```

  When you add a new component file, register it in
  `src/components/index.ts` in **three places**: the import, the
  `themedComponents` return object, and the `export {} from "./Foo";` line,
  which keeps the module augmentation in the emitted `.d.ts`. Keep each list
  in alphabetical order.
- Get colors from M3 palette roles (`theme.palette.primary.main`,
  `theme.palette.surface.main`, `theme.palette.outline.main`, ...). Don't
  hard-code hex values.
- Follow the official M3 specs (<https://m3.material.io/components>) for
  dimensions, shapes, state-layer opacities, and motion. When you transcribe
  spec tokens, add a comment that links to the spec page they came from, as
  `src/components/Button.ts` does.
- State layers in M3 use `alpha(color, opacity)` overlays (hover 0.08, focus
  0.1, pressed 0.1). Keep them consistent with the existing components.
- Don't edit `dist/`. It is build output and is gitignored.

## Public API and compatibility

- `src/index.ts` defines the public API. Treat changes to its exports, to the
  `createM3Theme` signature, or to the module augmentations as user-facing, and
  call them out.
- `@mui/material` and `react` are peer dependencies. They're also listed in
  `devDependencies` so that local builds and Storybook work. Keep the two
  version ranges in sync, and never move them into `dependencies`.
- Keep `typescript` on 6.x for now. Don't upgrade to TypeScript 7 (the native
  compiler): `@rollup/plugin-typescript` uses the JS compiler API, and
  TypeScript 7 breaks the build. `tsconfig.json` sets
  `"ignoreDeprecations": "6.0"` to allow `moduleResolution: "node"`. Moving to
  `"bundler"` first requires removing the deep import of
  `@mui/material/styles/createThemeNoVars` in `src/components/index.ts`.

## Git

- Use Conventional Commit prefixes, as the history does: `feat:`, `fix:`,
  `chore:`, `refactor:`.
- **Commit your work** when a task is done and `pnpm typecheck` and
  `pnpm build` pass. You don't need to be asked. Keep commits focused, and
  split unrelated changes into separate commits.
- **Branch naming only applies in a git worktree.** If you're working in a
  linked worktree, which is the case when `git rev-parse --git-dir` differs
  from `git rev-parse --git-common-dir`, create a branch before committing. Use
  a short, descriptive name with a Conventional Commit prefix, e.g.
  `feat/fab-menu`, `fix/chip-outline-color`, or `chore/update-storybook`.
  In the main checkout, commit to the current branch and don't create a new
  one.
- Don't push, merge into `main`, or rewrite published history unless asked.
