# LightUI

Minimalistic, sharp, animated React components. Violet accent only, sharp corners everywhere, oklch tokens, Tailwind v4 native.

Personal-but-open-source: built for the way I like to ship UIs, but anyone is welcome to use it.

```
┃ Sharp corners. One violet accent. Hairline borders.
┃ No second color. No round buttons. No bold-bold.
```

## Highlights

- **Tailwind v4 first.** Tokens live in `@theme inline`; the `dark:` variant is wired to a `.dark` class flip, not `prefers-color-scheme`.
- **Slot-based variants** via [`tailwind-variants`](https://www.tailwind-variants.org). Multi-part components accept `classNames={{ base, header, body, … }}`.
- **HeroUI v2-style API.** `isDisabled` / `isLoading` / `isInvalid`, `startContent` / `endContent`, polymorphic `as` prop, no `onPress` (we stayed with `onClick`).
- **Radix UI under the hood** for accessibility (Tooltip, Select, Checkbox, Switch, Label, Separator).
- **Pure CSS animations.** A small set of `.anim-*` utilities (`.anim-fade-up`, `.anim-fade-in`, `.anim-copy-pulse`, `.anim-stagger`, …). No Framer Motion peer dependency.
- **Tree-shakable subpath imports.** `import { Button } from 'lightui/button'` ships only what you use.

## Install

```sh
npm i lightui
# peer deps
npm i react react-dom tailwindcss@^4
```

## Setup

### 1. Tailwind v4

LightUI requires Tailwind **v4**. Add the Vite plugin (or your bundler equivalent):

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), /* … */],
})
```

### 2. Import the stylesheet

Once, at the entry of your app. It ships the design tokens, animation utilities, scrollbar, and base layer.

```ts
// src/main.tsx
import 'lightui/styles.css'
```

### 3. Wrap with `LightUIProvider`

One provider for everything: theme state (light / dark / system, persisted to `localStorage`), component defaults, and Radix's TooltipProvider.

```tsx
import { LightUIProvider } from 'lightui/provider'

createRoot(document.getElementById('root')!).render(
  <LightUIProvider
    defaultTheme="system"
    defaults={{
      Button: { ripple: false, size: 'sm' },
      Input: { size: 'lg' },
    }}
  >
    <App />
  </LightUIProvider>,
)
```

**`defaults`** sets app-wide component defaults so you don't have to repeat the same prop on every call site. **User props on the component always win** over the global default.

```tsx
// Global: no ripple. This one button opts back in.
<Button ripple>Save</Button>
```

Nested `<LightUIProvider>` is supported — it skips re-mounting theme/tooltip and just shallow-merges its `defaults` with the parent's for its subtree.

```tsx
<LightUIProvider defaults={{ Button: { ripple: true } }}>
  <PageA />
  <LightUIProvider defaults={{ Button: { ripple: false } }}>
    <PageB />  {/* ripple: false, but still inherits Input/Card defaults */}
  </LightUIProvider>
</LightUIProvider>
```

### 4. (Optional) Load the fonts

LightUI's tokens reference `Outfit Variable` (sans) and `JetBrains Mono Variable` (mono). Bring your own loader:

```sh
npm i @fontsource-variable/outfit @fontsource-variable/jetbrains-mono
```

```ts
import '@fontsource-variable/outfit'
import '@fontsource-variable/jetbrains-mono'
```

Or override `--font-sans` / `--font-mono` in your own CSS.

## Usage

```tsx
import { Button } from 'lightui/button'
import { Card, CardHeader, CardTitle, CardBody } from 'lightui/card'
import { Input } from 'lightui/input'

export function Demo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Get in</CardTitle>
      </CardHeader>
      <CardBody className="space-y-3">
        <Input placeholder="you@example.com" />
        <Button isLoading>Continue</Button>
      </CardBody>
    </Card>
  )
}
```

## Components

| Component | Subpath | Notes |
|---|---|---|
| `Button` | `lightui/button` | `variant`, `size`, `isLoading`, `ripple` (default `true`), `startContent` / `endContent`, polymorphic `as`. Cascades from `<ButtonGroup>` |
| `ButtonGroup` (+ `useButtonGroup`) | `lightui/button-group` | Visually attached row/column of buttons (`-ml-px` border overlap). Cascades `variant` / `size` / `isDisabled` to child Buttons via context |
| `Label` | `lightui/label` | `variant="section"` for the uppercase muted label motif |
| `Separator` | `lightui/separator` | Hairline divider, `orientation="vertical"` supported |
| `Input` | `lightui/input` | Slots: `base`, `input`, `startContent`, `endContent`. `isInvalid` |
| `Textarea` | `lightui/textarea` | Sharp corners, vertical resize |
| `Card` + `CardHeader` / `CardTitle` / `CardDescription` / `CardBody` / `CardFooter` | `lightui/card` | `isHoverable` for the violet hover edge |
| `Tooltip` (+ `TooltipProvider`, primitives) | `lightui/tooltip` | Wraps Radix Tooltip; the convenience `<Tooltip content=…>` covers the common case |
| `Select` + `SelectItem` / `SelectSeparator` / `SelectLabel` | `lightui/select` | Wraps Radix Select |
| `Checkbox` | `lightui/checkbox` | Sharp custom check square |
| `Switch` | `lightui/switch` | Sharp track + violet thumb |
| `Badge` / `Chip` | `lightui/badge` | `Badge` is static; `Chip` is an interactive selection chip (check-square inside) |
| `SegmentedControl` | `lightui/segmented-control` | Sliding violet thumb, ResizeObserver-driven |
| `CopyButton` | `lightui/copy-button` | Pulses violet on success via `.anim-copy-pulse` |
| `Dialog` + `DialogTrigger` / `DialogContent` / `DialogHeader` / `DialogTitle` / `DialogDescription` / `DialogBody` / `DialogFooter` / `DialogClose` | `lightui/dialog` | Wraps Radix Dialog. `size` (sm/md/lg/xl) on Content. Built-in close button (top-right X). Backdrop blur + fade |
| `Popover` + `PopoverTrigger` / `PopoverContent` / `PopoverAnchor` / `PopoverClose` | `lightui/popover` | Wraps Radix Popover. `size` (sm/md/lg) on Content |
| `DropdownMenu` + `…Trigger` / `…Content` / `…Item` / `…CheckboxItem` / `…RadioGroup` / `…RadioItem` / `…Label` / `…Separator` / `…Shortcut` / `…Sub` / `…SubTrigger` / `…SubContent` | `lightui/dropdown-menu` | Wraps Radix Dropdown. Violet highlighted items, full nesting support |
| `Tabs` + `TabsList` / `TabsTrigger` / `TabsContent` | `lightui/tabs` | `variant` (`line` default \| `solid`), `size`, `fullWidth` |
| `RadioGroup` + `RadioGroupItem` | `lightui/radio-group` | Sharp square radio (not circle). `orientation`, `size` |
| `LightUIProvider` / `useTheme` / `useComponentDefaults` | `lightui/provider` | Root provider: theme + defaults + tooltip provider in one |

Or import everything from the barrel:

```ts
import { Button, Card, ThemeProvider } from 'lightui'
```

## Customizing the palette

Every color goes through a CSS variable. To shift a token, redeclare it after the stylesheet:

```css
:root {
  --violet: 0.62 0.255 270;   /* shift the accent towards blue */
}
.dark {
  --background: 0.10 0.005 285;  /* deeper dark */
}
```

Values are oklch `L C H` triplets (no `oklch()` wrapper — the `@theme inline` wraps them for you).

## Development

```sh
bun install
bun run dev        # the playground at http://localhost:5173/
bun run typecheck
bun run build      # library to dist/
bun run test       # vitest
```

The playground (`playground/`) imports from `src/` directly so component edits hot-reload immediately.

## License

MIT. See [LICENSE](./LICENSE).

## Acknowledgements

- Design language ported from [`web-tools`](https://github.com/nachop51/web-tools) (SolidJS).
- Architectural inspiration from [HeroUI v2](https://v2.heroui.com).
- Headless behavior from [Radix UI](https://www.radix-ui.com).
