# @valley-ho/ui

The production component package: 15 shared React components and the Valley Ho' design tokens (color, type), consumed by every app in `apps/*` via `import { Button } from "@valley-ho/ui"`.

This package is generated from [`design-system-source`](../../design-system-source) — the Figma-built brand/design-system reference and the Claude Code skill used for exploring new UI directions and throwaway mockups. When the brand system changes there (new component, new token), port the change here to ship it in real apps.

No build step: consuming apps compile this package's TypeScript/JSX directly (see `transpilePackages` in each app's `next.config.ts`).
