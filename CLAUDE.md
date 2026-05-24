# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

LightUI — a React component library. Single npm package `lightui` with per-component subpath exports (`lightui/button`, `lightui/dialog`, …). Personal-but-open-source.

**Read first:** `README.md` (consumer-facing API) and `STYLE-GUIDE.md` (the full design language — tokens, motion, component anatomy). Don't restate things from those files; cite them.

## Commands

Bun is the package manager. Scripts:

```sh
bun install
bun run dev               # playground at http://localhost:5173 — imports src/ directly via Vite alias
bun run typecheck         # tsc --noEmit
bun run lint              # eslint
bun run test              # vitest (watch)
bun run test:run          # vitest, single run
bun run build             # tsup → dist/  (the library)
bun run build:playground  # vite build (rarely needed)
```

Single test: `bun run test -- <pattern>` or `bun run test:run -- src/components/button`.

## Architecture

Two distinct build pipelines coexist:

- **Library build = tsup** (`tsup.config.ts`). Entry per component (`src/components/*/index.ts`) plus the barrel and the provider. Each entry produces its own ESM chunk so subpath imports stay tree-shakable. Emits a `"use client";` banner and copies `src/styles/styles.css` → `dist/styles.css`.
- **Playground build = vite** (`vite.config.ts`). Roots at `playground/`. The alias block in `vite.config.ts` rewrites `lightui` / `lightui/<x>` to `src/…` so component edits hot-reload in the playground. The same paths are mirrored in `tsconfig.json` under `compilerOptions.paths`.

When adding a new component you must wire it in **all** of these places:

1. `src/components/<name>/` with the conventional trio: `<name>.tsx` (impl), `<name>.variants.ts` (tailwind-variants slots), `index.ts` (re-exports).
2. `src/index.ts` — re-export from the barrel.
3. `package.json` `exports` — add the subpath. tsup picks up `src/components/*/index.ts` automatically, but the consumer-facing `exports` map is hand-maintained.
4. If the component has app-wide defaults, add a key to `LightUIDefaults` in `src/provider/defaults.tsx`. **Use the `*Content` component as the key** for overlay primitives (Dialog/Popover/Sheet/Drawer/AlertDialog) — that's where the visual props live, not the Root.

## Conventions that bite

- **Tailwind v4 — use `@utility`, not `@layer utilities`**, when the utility needs to participate in variants like `data-[state=closed]:my-anim`. Plain `@layer utilities` registers the class but Tailwind v4 won't make it variant-aware. The `.anim-*` set in `src/styles/styles.css` uses `@utility` for this reason. Compound-selector utilities (`.lui-btn-press`, `.accent-underline`) stay in `@layer utilities` because `@utility` can't express them.
- **Overlay animations use a hybrid transition + dummy-keyframe pattern.** `lui-overlay-anim` / `lui-sheet-anim` / `lui-accordion-content` drive the visual via CSS transitions but run a no-op `lui-overlay-hold` keyframe alongside so Radix `Presence` waits for `animationend` before unmounting (Radix only listens for `animationend`, never `transitionend`). Entry uses `@starting-style`. Transform-origin reads from `--radix-*-content-transform-origin`. When adding a new Radix overlay, slap `lui-overlay-anim` on its Content slot and you're done. RAC popovers (DatePicker/DateRangePicker) also use `lui-overlay-anim` — the selectors cover both Radix `[data-state=…]` and RAC `[data-entering]`/`[data-exiting]`. RAC needs no dummy keyframe (it waits on `transitionend`).
- **Date/time components wrap react-aria-components, not Radix.** Values are `@internationalized/date` types (`CalendarDate`, `Time`, `ZonedDateTime`) — **never** JS `Date` (JS Date silently corrupts across timezones). `DatePicker` / `DateRangePicker` use RAC's own `Popover`+`Dialog` internally because RAC couples picker state across input+calendar+popover. `TimePicker` / `TimeRangePicker` use Radix Popover because TimeField has no such coupling. Toast = Sonner. Drawer = Vaul (handles its own transform during drag, so no `lui-sheet-anim` there).
- **Sliding-thumb components** (Tabs, SegmentedControl) share `src/utils/use-tracked-rect.ts`. The hook watches not just resize but also `MutationObserver` on `data-state`/`data-active`/`aria-checked`/`aria-selected` — load-bearing for Tabs because Radix flips `data-state` on Trigger children without re-rendering the parent TabsList.
- **Polymorphism via `as` prop** — every component uses `forwardRef` from `src/utils/forward-ref.ts` (typed wrapper around `React.forwardRef`). The helper carries `any` at the type boundary by design; that's why `src/utils/forward-ref.ts` has its own eslint override.
- **Component defaults** — props resolution order is `{ ...defaults, ...contextCascade, ...props }`. User props always win. ButtonGroup is the canonical context-cascade example (`useButtonGroup()` propagates `variant`/`size`/`isDisabled` to child Buttons). Nested `<LightUIProvider>` shallow-merges defaults per component key and skips re-mounting theme/tooltip (detects nesting via `ThemeContext`).
- **API surface** is HeroUI v2-shaped: `isDisabled`/`isLoading`/`isInvalid`, `startContent`/`endContent`, `classNames={{ slot }}`. We kept standard `onClick` (no `onPress`). **No `color` prop** anywhere — violet is the only accent per the style guide.

## Design system

The full visual contract lives in `STYLE-GUIDE.md`. The non-negotiables: violet-only accent, sharp corners (radius 0 enforced globally via `@theme inline` token override — `rounded-full` is the only escape), oklch tokens, `.dark` class for dark mode (not `prefers-color-scheme`), hairline 1px borders.

The SolidJS repo at `/home/nachop/dev/web-tools` is the source-of-truth implementation of the same design system — when porting a new component or troubleshooting a visual detail, consult `web-tools/src/components/ui/` and `web-tools/src/app.css` first.
