# Visual Style Guide

A reference for this project's aesthetic: **minimalistic, sharp, modern, playful, clean**.

This document describes the exact design language as implemented — colors, type, spacing, motion, component anatomy, and interaction principles. Values come from `src/app.css` and the components in `src/components/`. Concrete utility class names and CSS variables are called out so the spec maps 1:1 to the codebase.

The stack is Tailwind v4 (`@theme` tokens, `@custom-variant dark`) + SolidStart + Kobalte primitives. Theme tokens are defined as raw oklch `L C H` triplets on `:root` and `.dark`, then re-exported through `@theme inline` as `--color-*` variables so every Tailwind color utility (`bg-violet`, `text-muted-foreground`, …) resolves through one token.

---

## 0. The implementation contract (read first)

Three mechanisms in `src/app.css` make the rest of the system work. Internalize these and the conventions below are mostly automatic:

1. **All Tailwind radius tokens are 0.** `@theme inline` sets `--radius-xs` through `--radius-4xl` to `0`, plus a `.rounded { border-radius: 0 }` utility for Tailwind v4's hardcoded bare-`rounded`. Components keep their `rounded-md` / `rounded-lg` classes (carried over from solid-ui) and they collapse to 0. **`rounded-full` is the only escape hatch** — every round shape opts into it explicitly.
2. **`dark:` variant is rewired to a class flip.** `@custom-variant dark (&:where(.dark, .dark *, [data-kb-theme='dark'], [data-kb-theme='dark'] *))` makes `dark:` match the `.dark` class (also Kobalte's `data-kb-theme`), **not** `prefers-color-scheme`. Theme toggle is a `localStorage`-backed class flip on `<html>`.
3. **Site-wide 160ms color transition on `<html>`.** `transition-property: background-color, color, border-color` with `duration-160` and `cubic-bezier(0.2, 0, 0.2, 1)`. That's why mode switches and hover token swaps feel intentional without any per-element transition.

Plus three baseline details on `<body>`:
- `bg-background text-foreground font-sans antialiased`
- `font-feature-settings: 'rlig' 1, 'calt' 1` (required ligatures + contextual alternates only — no stylistic sets)
- `letter-spacing: 0.01em`
- Selection: `::selection { background: oklch(var(--violet) / 0.25); color: oklch(var(--foreground)) }`

---

## 1. Design philosophy

Five principles. Treat them as constraints, not vibes.

| Principle | What it means concretely |
|---|---|
| **Minimalistic** | 1px hairline borders carry the structural weight, not filled backgrounds. Whitespace and dividers, not shadows or boxes. Exactly one accent color (violet) — never more. No decoration without purpose. |
| **Sharp** | Border-radius is zero almost everywhere. The only round shapes are intentional and rare: status dots, avatars, a single accent pill next to the page title, and the scrollbar thumb. Crisp 1px edges. Pixel-precise transforms. |
| **Modern** | oklch color space (not hex/rgb), variable fonts, semantic theme tokens, dual light/dark palettes, explicit easing curves, branded focus rings, reduced-motion respected. |
| **Playful** | One saturated violet as the only chromatic note in an otherwise grayscale palette. Hover micro-animations: a swap button that rotates 180°, an icon that lifts 0.5px, a top-edge accent line that scales from 0% to 100%, a copy button that pulses violet. Monospace type in headers for a quiet wink. |
| **Clean** | Strict semantic tokens for every color. Consistent vertical rhythm using a tight spacing ladder. Predictable padding inside containers. No raw color literals anywhere. |

The combined effect: looks like a print-grade utility interface that occasionally winks at you.

---

## 2. Color system

All colors are authored in the **oklch color space**. Values are stored as three components (lightness, chroma, hue) and consumed through semantic tokens so the entire surface can theme-flip at once. The slash-alpha pattern (e.g. *violet at 10% opacity*) is used everywhere for subtle washes and overlays.

### 2.1 Semantic tokens

These names are the contract. Every color a component touches goes through one of them. Authored as `--<token>: L C H` on `:root` / `.dark`, then surfaced as `--color-<token>: oklch(var(--<token>))` inside `@theme inline` so Tailwind picks them up as utility classes (`bg-card`, `text-violet`, `border-input`, …).

| Token | Role |
|---|---|
| `background` | Page surface |
| `foreground` | Primary text on `background` |
| `muted` | Subtle zones, kbd backgrounds, table heads |
| `muted-foreground` | Labels, captions, descriptions, inactive text |
| `card` | Raised panel surface |
| `card-foreground` | Text on `card` |
| `popover` | Floating overlay surface (menus, popovers) |
| `popover-foreground` | Text on `popover` |
| `border` | Default hairline color |
| `input` | Form-control edge (same value as `border`, separate name) |
| `primary` | High-contrast neutral for inverted surfaces |
| `primary-foreground` | Text on `primary` |
| `secondary` | Soft neutral surface |
| `secondary-foreground` | Text on `secondary` |
| `accent` | Subtle hover/selected surface |
| `accent-foreground` | Text on `accent` |
| `violet` | The signature accent — saturated, deep |
| `violet-foreground` | Text on solid `violet` |
| `violet-muted` | Near-white violet tint for large hover washes |
| `destructive` / `destructive-foreground` | Destructive action |
| `info` / `info-foreground` | Pale tint + saturated text for info banners |
| `success` / `success-foreground` | Pale tint + saturated text for success states |
| `warning` / `warning-foreground` | Pale tint + saturated text for warnings |
| `error` / `error-foreground` | Pale tint + saturated text for errors |
| `ring` | Focus ring color (equals `violet`) |

### 2.2 Light palette

oklch components written as `L C H`:

```
background          1     0     0       (pure white)
foreground          0.18  0.005 285     (near-black with a whisper of violet)

muted               0.97  0.003 285
muted-foreground    0.52  0.008 285

popover             1     0     0
popover-foreground  0.18  0.005 285

card                1     0     0
card-foreground     0.18  0.005 285

border              0.92  0.004 285
input               0.92  0.004 285

primary             0.18  0.005 285
primary-foreground  0.985 0     0

secondary           0.97  0.003 285
secondary-foreground 0.18 0.005 285

accent              0.97  0.003 285
accent-foreground   0.18  0.005 285

violet              0.55  0.245 295     (deep saturated violet, not a pastel)
violet-foreground   0.985 0     0
violet-muted        0.96  0.03  295     (near-white violet tint)

destructive         0.62  0.235 27
destructive-foreground 0.985 0  0

info                0.95  0.04  235     info-foreground    0.55 0.18 240
success             0.94  0.06  155     success-foreground 0.55 0.16 160
warning             0.95  0.08  85      warning-foreground 0.65 0.18 50
error               0.95  0.04  25      error-foreground   0.6  0.22 25

ring                0.55  0.245 295     (= violet)
```

### 2.3 Dark palette

```
background          0.14  0.005 285     (near-black, faint violet bias)
foreground          0.985 0     0

muted               0.21  0.008 285
muted-foreground    0.66  0.012 285

accent              0.21  0.008 285
accent-foreground   0.985 0     0

popover             0.14  0.005 285
popover-foreground  0.985 0     0

border              0.24  0.01  285
input               0.24  0.01  285

card                0.16  0.006 285     (slightly lifted from background)
card-foreground     0.985 0     0

primary             0.985 0     0
primary-foreground  0.18  0.005 285

secondary           0.21  0.008 285
secondary-foreground 0.985 0    0

violet              0.66  0.235 295     (brighter in dark mode so it pops)
violet-foreground   0.14  0.005 285
violet-muted        0.26  0.06  295

destructive         0.45  0.19  27
destructive-foreground 0.985 0  0

warning             0.32  0.10  75      warning-foreground 0.88 0.16 85
info / success / error mirror light values

ring                0.66  0.235 295
```

Only the `warning` pair inverts between modes; the other status pairs are intentionally identical so a tinted background reads "informational" consistently.

### 2.4 How to use the tokens

- **Surfaces:** `background` for the page, `card` for raised regions, `muted` for subtle zones, `popover` for overlays.
- **Text:** `foreground` for primary, `muted-foreground` for labels/captions/descriptions, `violet` for links, hover-emphasis, and active-state text.
- **Edges:** `border` for default hairlines; `input` on form controls (same value, semantic separation).
- **Accent application:**
  - `violet` at 100% — solid hits: primary button, segmented control thumb, status dot, accent pill.
  - `violet` at 5–10% opacity — hover washes on bordered surfaces.
  - `violet-muted` at 40% — softer, larger hover wash for full-card hover.
  - `violet` at 40–60% opacity on borders — hover/active edges.
  - `violet` at 100% on text — emphasized labels and interactive hover states.
- **Status:** the pale background plus saturated foreground pair is the canonical "inline status banner" treatment. `warning` background + `warning-foreground` text is the most common usage.
- **Text selection:** the system-level highlight uses `violet` at 25% opacity.

### 2.5 Forbidden

- No raw hex or rgb in components. Always go through a token.
- No more than one chromatic family per screen (violet only). Status colors appear contextually, not decoratively.
- Never adjust a token's value at the call site — extend the token system if a new shade is needed.

---

## 3. Typography

### 3.1 Families

- **Sans:** Geist Variable (`@fontsource-variable/geist`), with `ui-sans-serif, system-ui, sans-serif` fallbacks. Used for body, paragraphs, descriptions, captions, form controls, and most labels. Exposed as `--font-sans` (Tailwind `font-sans`).
- **Mono:** JetBrains Mono Variable (`@fontsource-variable/jetbrains-mono`), with `ui-monospace, SFMono-Regular, monospace` fallbacks. Used for titles, brand wordmarks, data, numbers, code, eyebrow text, and tabular displays. Exposed as `--font-mono` (Tailwind `font-mono`).

Body sets `letter-spacing: 0.01em` and enables `font-feature-settings: 'rlig' 1, 'calt' 1` (required ligatures + contextual alternates only — no stylistic sets). Smoothing is forced on with `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, plus Tailwind's `antialiased` class on `<body>`.

### 3.2 Monospace usage (this is a signature)

Monospace appears in:

- **All page-level `H1` titles** — semibold, tight tracking, around 24px on inner pages.
- **Hero displays** — semibold mono at 48–60px, tight tracking. Reserved for landing-level moments.
- **Brand wordmark** — semibold mono at 14px.
- **Card / section titles** — semibold mono at 16px.
- **Eyebrow text** above hero — mono, 12px, uppercase, tracking `0.18em`, in violet.
- **Data, numbers, code** — body-size mono with tabular numerals where alignment matters.
- **Keyboard shortcut hints** — 10px mono in a muted pill.

**Section subtitles / control labels** (the segmented-control label, card header labels, toolbar group labels) are intentionally **not** mono — they're sans, **12px** (`text-xs`), semibold, uppercase, `tracking-wider`, `text-muted-foreground`. Canonical implementation: `src/components/segmented-control.tsx`.

### 3.3 Size scale

| Size | Where it's used |
|---|---|
| 10–11px | Eyebrow text, kbd, micro-labels, build metadata, legend captions |
| 12px | Labels, descriptions, captions, chips, breadcrumbs, table headers |
| 14px | Body text, paragraphs, card descriptions, form controls |
| 16px | Inputs that hold a primary value (often mono) |
| 18px | Dialog titles, emphasized card titles |
| 24px | Tool page titles |
| 48–60px | Hero |
| 60–72px | Focal-result number when one answer is the focus |

### 3.4 Weights

- 400 (regular) for body
- 500 (medium) for labels and buttons
- 600 (semibold) for titles
- **Never** 700+ — bold-bold reads as shouting in this system

### 3.5 Tracking & casing rules

- `tracking-tight` (≈ -0.025em) for all titles in mono.
- `tracking-wider` (≈ 0.05em) plus uppercase for section subtitles and label-style microcopy.
- `tracking-[0.18em]` for eyebrow text — slightly wider than a typical "widest" preset.
- Never uppercase body sentences. Uppercase is reserved for labels and section subtitles.

---

## 4. Spacing & layout

### 4.1 Container

- **Max content width:** 64rem (1024px). Never wider. Header, content, and footer share this width.
- **Horizontal padding:** 1rem (16px) at all breakpoints.
- **Centered:** symmetrical left/right margins.

### 4.2 Vertical rhythm

- Top padding on inner pages: 2.5rem (40px).
- Top padding on hero/landing: 4rem (64px).
- Header → content gap: 2rem (32px) on tool pages, 3.5rem (56px) under a hero.
- Inter-section gap inside a page: 1.5rem to 2rem (24–32px).
- Inside cards: 1.5rem (24px) on mobile, 2rem (32px) on desktop.
- Card header strips: 1.5rem horizontal × 0.75rem vertical (24px × 12px), bumped to 2rem horizontal on desktop.
- Control gaps: 0.5rem for tight pairs, 0.75rem for groups, 1rem–1.25rem for distinct rows.

### 4.3 Spacing ladder

Use only these step sizes for layout gaps and padding:

```
4px   8px   12px   16px   24px   32px
```

Avoid intermediate values (20px, 28px) except for one-off alignment problems. The rhythm is what makes the system feel intentional.

### 4.4 Grids

- **Index grid (frameless):** a single bordered box where cells share hairline dividers via a 1px gap over a border-colored parent and cell-colored cells. Crisp, single-frame feel.
- **List grid (dense):** 2 columns on desktop, 1 on mobile, 0.5rem gap.
- **Two-pane layout:** input/output cards side by side with a 1.5rem gap on desktop; or a single panel with a hairline divider down the middle (vertical on desktop, horizontal on mobile).

### 4.5 Toolbar strip

A chromeless horizontal strip above the main content:

- Flex row, wraps on overflow.
- Padding 4px horizontal, 12px bottom from the next block.
- 12px gap between controls.
- Push secondary controls to the right with auto-margin on the trailing group.

---

## 5. Borders, radii, shadows

### 5.1 Radii — everything is sharp

**All corner radius scales are zero.** This is the single most defining decision of the system.

It is enforced *globally* so call sites never have to remember:

- In `@theme inline` (`src/app.css`), every Tailwind radius token is set to `0`: `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--radius-2xl`, `--radius-3xl`, `--radius-4xl`. So `rounded`, `rounded-md`, `rounded-lg`, etc. all collapse to `border-radius: 0`.
- A utility override `.rounded { border-radius: 0 }` exists because Tailwind v4 hardcodes the bare `rounded` class to 0.25rem regardless of theme tokens.
- Components are written with the normal `rounded-md` / `rounded-lg` classes (carried over from solid-ui defaults). Don't strip them — the override does the work. This keeps the components portable.
- **`rounded-full` is the only escape hatch** and is what every round shape opts into explicitly.

The only round shapes (all `rounded-full`):

- Avatars (perfect circle, footer profile card uses 56px)
- The accent pill next to page titles (24px × 4px → `h-6 w-1 rounded-full bg-violet`)
- The hero / "live" violet dot (6px → `size-1.5 rounded-full bg-violet`, with an `animate-ping` outer twin)
- The eyebrow dot above the hero title (6px)
- Status / "alive" indicators
- The scrollbar thumb (`border-radius: 9999px` directly in `::-webkit-scrollbar-thumb`)

Everything else — buttons, inputs, cards, chips, popovers, dialogs, segmented thumbs, checkbox controls — is square-cornered.

### 5.2 Borders

- Default: 1px hairline in `border`. Apply globally so any element using a "default border" shorthand picks up the right color.
- Inputs: 1px in `input` (same value, semantic).
- Active/hover violet: `violet` at 40%, 50%, or 60% opacity, graduated by importance.
- Dashed for empty/placeholder zones — used for "Result will appear here" placeholders.
- Doubled-up (2px) for emphasized segment buttons.
- Dividers: 1px between rows in split panels, or token-color divider lines between stacked groups.

### 5.3 Shadows

Subtle. Two levels only.

- **`sm`** — barely there, applied to cards by default.
- **`md`** — a tiny lift on hover.

Never use `lg` or larger except on overlay cards that float entirely above the page (e.g. a hover-card popover). No stacked shadows. No colored shadows except a violet glow used as a one-shot pulse effect.

---

## 6. Component patterns

Generic names. Translate to whatever your component system calls them.

### 6.1 Primary button (violet)

Defined in `src/components/ui/button.tsx` via `cva`. Default variant:

- `bg-violet text-violet-foreground hover:bg-violet/90 shadow-sm hover:shadow`.
- 40px tall default (`h-10`), 16px horizontal padding (`px-4`), 14px medium text (`text-sm font-medium`).
- 8px gap between text and icon (`gap-2`); inline icons forced to 16px via `[&_svg]:size-4`.
- Active: `active:scale-[0.98]`.
- Focus: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` (ring = violet, offset against `background`).
- Disabled: `disabled:pointer-events-none disabled:opacity-50`.
- Transitions explicit: `transition-[background-color,color,border-color,transform,box-shadow] duration-150 ease-out`.
- Always `cursor-pointer`, including on non-`<button>` elements that render through `<Button as=…>`.

### 6.2 Outline button

- 1px `input` border, transparent background.
- Hover: border becomes `violet` at 50% opacity, background `violet` at 5%, text `violet`.

### 6.3 Ghost button

- No border, no background at rest.
- Hover: `accent` background, `accent-foreground` text.
- Common for icon-only nav buttons (32px square).

### 6.4 Link

- `violet` text, underline offset 4px, underline on hover only.

### 6.5 Sizes

Per `buttonVariants` in `src/components/ui/button.tsx`:

| Size | Class | Height | Horizontal padding | Text |
|---|---|---|---|---|
| xs | `h-7 px-2.5 text-xs` | 28px | 10px | 12px |
| sm | `h-9 px-3 text-xs` | 36px | 12px | 12px |
| default | `h-10 px-4 py-2` | 40px | 16px | 14px (`text-sm`) |
| lg | `h-11 px-8` | 44px | 32px | 14px (`text-sm`) |
| icon | `size-10` | 40px square | — | — |

`segment` variant adds `border-2 border-input hover:border-primary/50 hover:bg-accent/30` for the emphasized segment-button look (the 2px border is the only place 2px borders appear by default).

### 6.6 Text input

- 40px tall, transparent background, 1px `input` border, 12px horizontal padding, 14px text.
- Hover: border becomes `violet` at 40%.
- Focus: 2px violet ring, 2px offset.
- Invalid state: border and text turn `error-foreground`.
- Disabled: 50% opacity, not-allowed cursor.
- Transitions border and shadow at 150ms.

For mono-value inputs (numbers, code), use mono font, slightly larger text (16px), tracking-wide, and bump height to 44px.

### 6.7 Textarea

Same edge treatment as input. Minimum height 80px (or larger when it holds primary content, e.g. 192px). Vertical-resize handle. Use `background` (not transparent) as the surface.

### 6.8 Select / dropdown

- Trigger: identical edge treatment to text input, with a chevron icon at the right (16px, 50% opacity).
- Content panel: 1px border, `popover` background, `sm` shadow, single-step fade-in.
- Item hover/keyboard-active: `violet` at 10% background, `violet` text. Keyboard nav highlight is always violet.

### 6.9 Card / panel

Defined in `src/components/ui/card.tsx`. Base classes:

1. **Frame (`Card`):** `border bg-card text-card-foreground shadow-sm` + `rounded-lg` (collapses to 0). Hover lift to `shadow` (≈md) is opt-in per use — not baked in.
2. **Header strip (`CardHeader`):** `flex flex-col space-y-1.5 p-6` (24px padding). When used as a bottom-bordered strip, add the border manually.
3. **Body (`CardContent`):** `p-6 pt-0` (24px padding, top removed when stacked under a header).
4. **Title (`CardTitle`):** `text-lg font-semibold leading-none tracking-tight` (18px). For mono identity, override to `font-mono`.
5. **Description (`CardDescription`):** `text-sm text-muted-foreground` (14px).

The section identity motif (used inline in routes, not baked into `CardHeader`):

- 6px violet dot (`size-1.5 rounded-full bg-violet`)
- 8–12px gap
- Label: 12px semibold, uppercase, `tracking-wider`, `text-muted-foreground` (`text-xs font-semibold uppercase tracking-wider text-muted-foreground`)
- Optional meta on the right: 11px `text-muted-foreground` (`text-[11px]`)

Use this dot-and-label pair instead of bold-bold headers.

### 6.10 Segmented toggle (the violet thumb)

`src/components/segmented-control.tsx`. Horizontal radio group where the active option is masked by a sliding violet rectangle; hover shows a faint violet wash behind the hovered (non-active) option.

- **Wrapper:** `relative inline-flex items-stretch self-start border border-border bg-background p-0.5`, fixed height (`h-8 text-sm` sm = 32px / `h-10 text-sm` md = 40px).
- **Active thumb:** `absolute top-0.5 bottom-0.5 bg-violet shadow-sm`, animated via inline `left`/`width` styles. Transition: `transition-[left,width] duration-300 ease-out` (gated by a `ready` flag to avoid a flash on first paint).
- **Hover thumb:** same positioning, `bg-violet/10`, `transition-[left,width,opacity] duration-200 ease-out`. Only visible while a non-active option is hovered.
- **Buttons:** `relative z-10 inline-flex items-center justify-center px-3 cursor-pointer transition-[color,transform] duration-150 active:scale-[0.97]`. Active option uses `text-white` (high contrast over solid violet); inactive is `text-muted-foreground hover:text-foreground`.
- **Focus:** `focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-1 focus-visible:ring-offset-background`.
- **Label slot:** optional `Label` rendered either to the side (default) or stacked on top, in the section-subtitle style (12px uppercase tracked muted).

### 6.11 Chip / pill toggle (`ToolbarChip`)

`src/components/tool-toolbar.tsx`. A square-outlined chip with an inner check square. Wraps a visually-hidden `<input type="checkbox">`.

- **Unchecked:** `border border-input bg-background text-foreground/80 hover:border-violet/60 hover:text-foreground hover:bg-violet/5`.
- **Checked:** `border-violet bg-violet/5 text-violet`.
- **Inner check square:** `size-3.5` (14px), 1px border, sharp corners. Unchecked: `border-foreground/30 bg-background group-hover:border-violet/60`. Checked: `border-violet bg-violet text-white` with `<TbOutlineCheck size={10} stroke-width="3">` inside.
- Chip body: `inline-flex cursor-pointer select-none items-center gap-2 border px-2.5 py-1 text-xs font-medium transition-colors` + `anim-fade-in` on mount.

### 6.12 Copy button

`src/components/copy-button.tsx`. A tiny outline button that pulses violet on success.

- `inline-flex items-center gap-1.5 border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground` (10px horizontal × 4px vertical padding, 12px medium text).
- Inline 12px icon (`<TbOutlineCopy size={12}>`) plus the word "Copy".
- Transition explicit: `transition-[color,border-color,box-shadow] duration-150 ease-out`.
- Hover: `hover:border-violet/60 hover:text-violet hover:shadow-sm`.
- Focus: `focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-background`.
- On successful clipboard write: state flips to `border-violet/60 text-violet`, the `.anim-copy-pulse` keyframes fire (§8.3), and the icon swaps to `<TbOutlineCheck>` + "Copied" for 1400ms.
- Disabled: `disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:text-muted-foreground disabled:hover:shadow-none` — all hover effects suppressed.

### 6.13 Page header (`ToolHeader`)

`src/components/tool-header.tsx`. The canonical tool-page top block.

```
<header class="anim-fade-up mb-8 border-b border-border pb-6">
  <Breadcrumb />
  <div class="flex items-baseline gap-3">
    <span aria-hidden class="h-6 w-1 rounded-full bg-violet" />
    <h1 class="font-mono text-2xl font-semibold tracking-tight">{name}</h1>
  </div>
  <Show when={description}>
    <p class="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
  </Show>
</header>
```

- Breadcrumb row: 12px muted, chevron separators.
- **Accent pill:** `h-6 w-1 rounded-full bg-violet` = 24px tall × 4px wide. Only round shape on the title row.
- **Title:** `font-mono text-2xl font-semibold tracking-tight` (24px).
- **Description (optional):** `mt-2 max-w-2xl text-sm text-muted-foreground` (14px, ~36rem max).
- Footer: `border-b border-border pb-6` + `mb-8` to the next block (24px below, 32px above next block).
- Entry animation: `anim-fade-up` (see §8.1).

### 6.14 Breadcrumb

- 12px muted text in a horizontal row, 6px gap.
- Each separator is a tiny chevron icon (10px) at 40% opacity.
- Links: muted by default, transition to `violet` on hover (150ms).
- Current page: `foreground` text, medium weight, no link.

### 6.15 Top navigation

`src/components/nav.tsx`.

- Sticky: `sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md`.
- Inner row: `mx-auto flex h-12 max-w-5xl items-center gap-4 px-4` (48px tall, container-aligned).
- **Brand wordmark:** `font-mono text-sm font-semibold tracking-tight`. Inline 24px icon container (`size-6`) gains `bg-violet/10` wash on group hover. Both icon and wordmark transition to `text-violet` on hover.
- **Section links (xl breakpoint):** icon-only 32px square buttons — `size-8 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground`. Active state forces violet via `activeClass="!bg-violet/10 !text-violet"` (the `!` is required to override hover).
- **"More" popover:** `<TbOutlineDots>` trigger using the same icon-button shape; opens a `w-52 p-1.5` popover listing the overflow categories as rows (`flex items-center gap-3 rounded-md px-2 py-1.5`).
- **Right cluster:**
  - Desktop search trigger: outline `Button size="sm"` at `h-8 gap-2 px-2.5 font-normal text-muted-foreground` with `<TbOutlineSearch size={14}>`, label "Search…", and a `<kbd class="border bg-muted px-1.5 py-0.5 text-[10px] font-mono">⌘K</kbd>`.
  - Mobile search trigger: ghost icon button `size-8`.
  - Theme toggle: ghost icon button `size-8`, swaps `<TbOutlineSun>` ↔ `<TbOutlineMoon>`. Persists to `localStorage` under `theme`.
  - Mobile menu button: ghost icon button `size-8`, `xl:hidden`.
- **Mobile dropdown:** `anim-fade-up border-t border-border bg-background/95 backdrop-blur-md`, contains a 2-3 column grid of category tiles.

### 6.16 List card (`ToolCard`)

`src/components/tool-card.tsx`. Compact horizontal card for a navigable tool entry.

- Wrapper `<A>`: `anim-fade-up anim-stagger group block` (stagger driven by inline `--stagger`).
- Inner: `relative flex items-center gap-4 overflow-hidden rounded-md border border-border bg-card p-4` + `transition-[border-color,background-color,transform,box-shadow] duration-150 ease-out`.
- Card-level hover: `hover:border-violet/50 hover:bg-violet-muted/40 hover:shadow-sm`.
- **Left rail accent:** `absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-violet transition-transform duration-200 ease-out group-hover:scale-y-100` (2px-wide vertical strip, slides down on hover).
- **Icon container:** `size-9` (36px), 1px border, `bg-background`, muted icon (`<Dynamic size={17}>`). On group hover: `group-hover:border-violet/50 group-hover:bg-violet/5 group-hover:text-violet`.
- **Title:** `font-mono text-sm font-medium tracking-tight` (14px).
- **Description:** `text-xs text-muted-foreground truncate` (12px, single line).
- **Trailing arrow:** `<TbOutlineArrowRight size={14}>` in `text-border`. Hover: `group-hover:translate-x-0.5 group-hover:text-violet` (200ms).

### 6.17 Frameless grid cell (category index pattern)

`src/routes/index.tsx`. The grid itself is one large bordered box; cells share hairline dividers via a 1px gap over a border-colored parent.

- Parent: `grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2`.
- Cell wrapper: `anim-fade-up anim-stagger group relative block bg-background` (page surface inside the border grid).
- **Hover wash:** `absolute inset-0 bg-violet-muted/0 group-hover:bg-violet-muted/40 transition-colors duration-200 ease-out` (full-cell soft violet wash).
- **Top accent line:** `absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-violet group-hover:scale-x-100 transition-transform duration-300 ease-out`.
- **Body:** `relative h-full p-6` (24px padding).
- **Icon container:** `size-10` (40px), `rounded-md border border-border bg-card text-muted-foreground`. Hover: `group-hover:-translate-y-0.5 group-hover:border-violet/60 group-hover:bg-violet/5 group-hover:text-violet` (200ms — the "0.5px lift" tell).
- **Title:** `font-mono text-base font-semibold tracking-tight` (16px).
- **Description:** `text-sm text-muted-foreground` (14px).
- **Meta line:** `font-mono text-xs text-violet` (or `text-muted-foreground` if "Coming soon").
- **Diagonal arrow:** `<TbOutlineArrowUpRight size={14}>` in `text-border`, positioned `absolute right-4 top-4`. Hover: `group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet`.

### 6.18 Stat / KPI tile

- 1px border, `background` surface, 12px horizontal × 8px vertical padding.
- **Label:** 10px uppercase, tracking-wider, muted.
- **Value:** 14px mono, breakable.
- Optional copy button absolutely positioned in the top-right.

### 6.19 Table

Three variants, picked by what the cells contain:

- **Data (default).** Mono numerals, hover row tint at `violet` 5%, hover cell tint at `violet` 10% with violet text. Header: muted at 40% background, mono uppercase tracked label, 12px semibold.
- **Accent.** A whole-table treatment on a violet-tinted surface. Header `violet` at 10%, dividers `violet` at 15%. Row hover `violet` at 10%. Looser padding (16px × 10px).
- **Form.** Cells host inputs/selects/buttons. No hover. Looser vertical padding (8px). Header is sans (not mono) so embedded controls read naturally.

### 6.20 Popover / hover-card

- 1px border, `popover` surface, 16px padding, `md` shadow.
- Width fits content (often 18rem / ~288px).
- Enter animation: fade-in plus 95→100% scale-in, anchored to the trigger.
- Exit: fade-out plus 100→95% scale-out.
- The transform origin tracks the geometric relationship to the trigger so the open feels physically connected.

### 6.21 Dialog / modal

- Full-page overlay at 80% page-color opacity, faded in.
- Content panel: centered, max-width 32rem, 1px border, page surface, `lg` shadow, 24px padding, 16px gap between sections.
- Open animation: fade-in plus 95→100% scale-in, slight slide from top.
- Close button absolutely positioned top-right (16px from edges), shows on focus/hover via opacity transition.

---

## 7. Interaction patterns

### 7.1 Transition baseline

Default site-wide transition for color/background/border changes:

- **Duration:** 160ms
- **Easing:** `cubic-bezier(0.2, 0, 0.2, 1)` (snappy, ease-out-ish)

Component-level transitions:

| Property | Duration | Easing |
|---|---|---|
| color / border-color | 150ms | ease-out |
| box-shadow | 200ms | ease-out |
| transform (positional) | 200–300ms | ease-out |
| Snappy enter | 160–200ms | `cubic-bezier(0.2, 0, 0.2, 1)` |
| Playful enter with overshoot | — | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Spring-feel with mild overshoot | — | `cubic-bezier(0.16, 1.2, 0.3, 1)` |

### 7.2 Hover

- Bordered surfaces: border becomes violet at 40–60% opacity, surface gains a 5–10% violet wash, text turns violet.
- Cards: gain `md` shadow plus a violet edge.
- Icons: turn violet, often with a 0.5px lift or a 0.5px right-nudge.
- Sweep accents: a 1px violet line scales horizontally from 0% to 100% over 200–300ms, origin-left.

### 7.3 Active (press)

- Default buttons scale to 98%.
- Segmented options scale to 97%.
- Icon buttons scale to 95%.
- Never scale below 95% — restraint matters.

### 7.4 Focus-visible

Always visible, always violet, never the browser default.

- 2px ring in `ring` (violet)
- 2px offset from the surrounding surface color
- Applied uniformly across all interactive elements

For inputs that already carry a colored state (e.g. warning), swap the ring to a 50%-opacity version of that state's foreground color.

### 7.5 Disabled

- 50% opacity
- Pointer events disabled
- Inputs use a "not-allowed" cursor
- Hover effects suppressed under disabled (don't pulse a disabled copy button on click)

### 7.6 Cursor

- Pointer on every clickable element, including custom non-button controls
- Text on inputs and textareas
- Not-allowed on disabled controls

---

## 8. Animations

A small, named set defined as utility classes in `src/app.css` under `@layer utilities`. Use these — and nothing else — across the system.

| Utility | Keyframes | Duration | Easing | Used for |
|---|---|---|---|---|
| `.anim-fade-up` | `fade-up` | 200ms | `cubic-bezier(0.2, 0, 0.2, 1)` | Page headers, primary content blocks, route mounts |
| `.anim-fade-in` | `fade-in` | 160ms | `ease-out` | Outputs that appear after a derived value resolves, chip toggles |
| `.anim-stagger` | (delay only) | — | — | Combine with `.anim-fade-up`; reads `--stagger` inline |
| `.anim-copy-pulse` | `copy-pulse` | 380ms | `cubic-bezier(0.2, 0, 0.2, 1)` | One-shot ring after successful clipboard write |
| `.anim-color-copied` | `color-copied` | 950ms | `cubic-bezier(0.2, 0, 0.2, 1)` | "Copied!" badge rising out of a color swatch |
| `.anim-profile-card` | `profile-card-in` | 360ms | `cubic-bezier(0.16, 1.2, 0.3, 1)` | Footer profile hover-card open (scale + unblur, mild overshoot) |
| `.anim-profile-shine` | `profile-shine` | 900ms (delay 80ms) | `cubic-bezier(0.2, 0, 0.2, 1)` | Diagonal violet sweep across the profile card |
| `.anim-avatar-pop` | `avatar-pop` | 520ms (delay 100ms) | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Avatar spring-pop with tilt |
| `.anim-row-in` | `profile-row-in` | 320ms (delay 140ms + `--i` × 50ms) | `cubic-bezier(0.2, 0, 0.2, 1)` | Profile-card row stagger |
| `.accent-underline` | (background-size) | 220ms | `cubic-bezier(0.2, 0, 0.2, 1)` | Violet linear-gradient underline that grows 0% → 100% width when `.is-active` is added |

### 8.1 Content enter

- **Fade-up** translates 6px → 0 while fading 0 → 1. Default for page headers and primary blocks.
- **Fade-in** is pure opacity 0 → 1. Default for outputs that appear after a derived value resolves.

### 8.2 Stagger cascade

`.anim-stagger` sets `animation-delay: calc(60ms + var(--stagger, 0) * 40ms)`. Combine with `.anim-fade-up` and pass `--stagger` per item:

```html
<A class="anim-fade-up anim-stagger" style={{ '--stagger': String(i()) }}>
```

The 60ms baseline lets the page header lead the cascade before items begin arriving. Used by `ToolCard` and the homepage category grid.

### 8.3 Copy success pulse

`@keyframes copy-pulse`: `box-shadow: 0 0 0 0 oklch(var(--violet) / 0.5)` → `0 0 0 8px oklch(var(--violet) / 0)` over 380ms. Synthesizes a "ripple" with no extra element. `CopyButton` toggles it together with a temporary `border-violet/60 text-violet` state for 1400ms.

### 8.4 Accent underline

`.accent-underline` paints a `linear-gradient` violet bar as a background image at `background-size: 0% 2px` (bottom-anchored). Add the modifier class `.is-active` (or use `.accent-underline:hover` patterns) to expand to `100% 2px` over 220ms. Used on the tool header title and inline hover affordances.

### 8.5 Profile-card hero open (the playful one)

The footer "About" hover-card orchestrates four animations in sequence — a single moment of delight per session:

- **Card enter (`profile-card-in`):** 360ms, `cubic-bezier(0.16, 1.2, 0.3, 1)`. Scales 0.9 → 1, translates -4px → 0, blur 6px → 0. Transform-origin tracks Kobalte's `--kb-popover-content-transform-origin`.
- **Shine sweep (`profile-shine`):** 900ms after 80ms delay. Diagonal violet gradient slab (`skew-x-(-12deg)`, `mix-blend-screen`) translates `-110%` → `140%`, opacity 0 → 1 → 0.
- **Avatar pop (`avatar-pop`):** 520ms after 100ms delay, strong overshoot. Scale 0.55 → 1.08 → 1, rotate -14° → 3° → 0°.
- **Row stagger (`anim-row-in`):** rows fade-up one by one with `--i = 0,1,2,…` (50ms step, 140ms baseline).

Use this for *one* moment per app, not many.

### 8.6 Color-copied badge

`@keyframes color-copied` floats a "Copied!" pill out of a clicked color swatch over 950ms: starts below at 60% scale, snaps to 105% / 100%, then drifts upward to -180% while fading.

### 8.7 Reduced motion (mandatory)

Honored via `@media (prefers-reduced-motion: reduce)` — all `animation-duration` and `transition-duration` are forced to `0.01ms !important` and iteration count to `1 !important`. No component opts out.

---

## 9. Light and dark modes

- Two complete palettes on `:root` and `.dark` (also `[data-kb-theme='dark']` for Kobalte primitives).
- Tailwind v4's `dark:` variant is rewired to the `.dark` class via `@custom-variant dark (&:where(.dark, .dark *, [data-kb-theme='dark'], [data-kb-theme='dark'] *))` so it matches the same selector that flips the tokens. **Do not** use the default `prefers-color-scheme` behavior.
- Every component consumes tokens — no component knows which mode is active.
- Theme toggle lives in `nav.tsx`: ghost icon button (`size-8`), swaps `<TbOutlineSun>` ↔ `<TbOutlineMoon>`, persists to `localStorage` under `theme`. Hydration check reads `document.documentElement.classList.contains('dark')` on mount.
- Site-wide transition on `background-color, color, border-color` (160ms, `cubic-bezier(0.2, 0, 0.2, 1)`) is applied to `html` so mode switches feel intentional. The same baseline carries every hover token swap.
- Violet stays vivid in dark mode (`0.66 0.235 295`, lighter L, same chroma) so the accent doesn't murk into the dark surface.

---

## 10. Playfulness signals

These are the small touches that make the aesthetic feel alive instead of corporate. Copy them.

1. **The violet dot.** A 6px violet circle (`size-1.5 rounded-full bg-violet`) next to every section subtitle / eyebrow. Same dot, every section. It becomes a rhythm marker.
2. **The accent pill on the page title.** `h-6 w-1 rounded-full bg-violet` (24px × 4px) to the left of the title. Identity in one stroke.
3. **The "live" pulsing dot.** A stacked `animate-ping` translucent-violet outer (`bg-violet/60`) over a slightly more opaque violet core (`bg-violet/80`), both 6px (`size-1.5`). Used in the footer to communicate "real, fresh, alive" without words.
4. **Top-edge accent line on hover.** Cards get a 1px violet line that slides in from the left along their top edge on group hover. Subtle, not loud.
5. **Mono titles.** Monospace headers read as "tool / utility / craft". Sans for body keeps it human.
6. **The hyphen as accent.** When a brand name contains a hyphen, color just the hyphen violet. Inexpensive personality.
7. **180° swap rotate.** Swap/refresh buttons rotate fully on hover, 200ms transform. Tactile.
8. **Icon micro-lift.** Inline action icons rise 0.5px and turn violet on group-hover. Barely visible, but felt.
9. **Arrow nudge.** Trailing arrow icons slide 0.5px right (and diagonal arrows go 0.5px up too). One pixel of motion.
10. **Copy-button pulse.** Violet ring expands and fades on success.
11. **Profile shine sweep.** One diagonal violet sweep across a hover-card on open. Pure delight, reserved for one moment per app.
12. **Avatar overshoot.** Avatars scale past 1.0 and settle, with a tiny rotate-and-back. Spring feel without a physics library.
13. **Stagger cascade.** Grids assemble themselves cell by cell.
14. **Mono eyebrows in violet.** Above a hero: mono, 12px, uppercase, tracking 0.18em, violet. Unmistakable signature.
15. **Tabular numerals.** Anywhere numbers stack — counts, build metadata, stat tiles. They line up.
16. **Sharp checkboxes.** Custom check squares are sharp, not rounded — refuses the default platform affordance.
17. **Custom scrollbar.** 14px wide, fully rounded thumb with a 4px transparent border (content-box clipping) so it looks like a floating pill inside the track. `bg-accent` at rest, `oklch(var(--violet) / 0.5)` on hover, 160ms transition. Corner hidden.
18. **Typographic minus.** Use the proper minus sign (`−`, U+2212) for negative numbers and ranges instead of a hyphen-minus. Care for detail signals craft.
19. **Hyphen as accent.** The wordmark `web<span class="text-violet">-</span>tools` colors only the hyphen violet. Inexpensive personality on the home hero.
20. **Profile-card gradient halos.** The footer profile card paints two stacked `radial-gradient` blurs (`oklch(var(--violet) / 0.35)` and `0.18`) plus a top-to-bottom `from-violet/20 via-violet/5 to-transparent` gradient before the shine sweeps across. The card itself is `bg-popover/95 backdrop-blur-md` with a subtle `shadow-black/30`.

---

## 11. Iconography

- **Library:** `solid-icons` — primarily `solid-icons/tb` (Tabler outline). `solid-icons/fi` (Feather) is used in the footer social cluster. Both are outline-only families.
- **Style:** outline icons, stroke width 2, line-cap round, line-join round. Never mix filled and outline icons. Stay outline.
- **Default sizes:**
  - Inline body / breadcrumb chevrons: 10–12px (`size={10}` to `size={12}`)
  - Buttons and chips: 14–16px
  - Card-icon containers (list card): 17px
  - Category index icon containers: 19px
- **List card icon container** (`ToolCard`): `size-9` (36px), `border border-border bg-background text-muted-foreground`. Group hover: `group-hover:border-violet/50 group-hover:bg-violet/5 group-hover:text-violet`.
- **Category index icon container** (homepage grid): `size-10` (40px), `border border-border bg-card`. Group hover adds the 0.5px lift: `group-hover:-translate-y-0.5`.

---

## 12. Empty, placeholder, and error states

- **Empty output:** dashed border, muted text, centered, with a minimum height matching the input. The surface is `background` at 40% (slightly recessed).
- **Inline field error:** border and text turn `error-foreground`; a sibling 12px destructive-text message appears below.
- **Inline warning banner inside a card:** a top-bordered strip using `warning` at 40% background and `warning-foreground` text, 12px text, 24px horizontal × 8px vertical padding. Used for soft cautions ("value doesn't fit", "deprecated input", etc.).
- **Errored field row:** the wrapping row gains an `error` background tint at 30%, transitioning in via color transition.

---

## 13. Hero / focal-result pattern

When a single value is the answer, lift it to display size in violet:

- 60–72px mono semibold, tight tracking, violet text.
- Strip surrounding form chrome — let the answer breathe.
- The inputs feeding into it can render as inline text with dotted underlines (an "equation" feel) rather than boxed form fields.

The contrast between a normal interface and the giant violet number is the whole point.

---

## 14. Code / monospaced output blocks

Surface convention for syntax-highlighted output blocks:

- **Background:** `bg-violet/5` (violet at ~5% opacity in practice — was 3% spec'd; clamp to 5–10% depending on contrast need).
- **Border:** 1px `border-violet/30`.
- **Padding:** 16px.
- **Font:** `font-mono text-sm` (14px).
- **Wrapping:** preserve whitespace, allow line wrap, break words.

Highlight.js theme is wired directly in `src/app.css` to the palette so the same DOM works in light and dark:

| Token kind | hljs class(es) | Color |
|---|---|---|
| keyword, tag, built-in, selector-tag, section, doctag, name | `.hljs-keyword`, `.hljs-tag`, `.hljs-built_in`, … | `oklch(var(--violet))` |
| string, attribute, symbol, bullet, addition, template | `.hljs-string`, `.hljs-attr`, … | `oklch(var(--success-foreground))` |
| number, literal, regexp, link | `.hljs-number`, `.hljs-literal`, … | `oklch(var(--warning-foreground))` |
| title, type, meta, meta-keyword | `.hljs-title`, `.hljs-type`, … | `oklch(var(--info-foreground))` |
| comment, quote, deletion | `.hljs-comment`, … | `oklch(var(--muted-foreground))`, `font-style: italic` |
| variable, property, params, attribute | `.hljs-variable`, … | `oklch(var(--foreground))` |
| emphasis / strong | `.hljs-emphasis` / `.hljs-strong` | italic / `font-weight: 600` |

The `.hljs` block itself uses `color: oklch(var(--foreground))` with `background: transparent` so the parent surface (the violet-tinted panel) shows through.

---

## 15. Scrollbar

A floating-pill style:

- 14px track width
- Thumb: fully rounded, 4px transparent border clipped to content-box (creating an inset pill effect)
- Thumb color: `accent` at rest, violet at 50% opacity on hover
- 160ms color transition
- Hide the corner

This is one of the few rounded shapes in the entire system, and it's intentional — it signals that the bar is a tool, not part of the content.

---

## 16. What to avoid (anti-patterns that break the aesthetic)

- **Don't round things.** Use sharp corners. If a primitive ships with a default radius, override it to zero.
- **Don't introduce a second accent color.** Violet only. Status colors are contextual, not decorative.
- **Don't use raw hex.** Every color goes through a token. Period.
- **Don't pile shadows.** `sm` and `md` are the ceiling for everyday surfaces.
- **Don't use heavy weights.** Semibold (600) is the max. No 700+ anywhere — it reads as shouting.
- **Don't uppercase body sentences.** Uppercase is for labels and section subtitles only.
- **Don't animate everything.** Motion goes on: page enters, hover affordances, output reveals, the copy-success pulse, and the swap-button rotate. Not on text recolors that aren't on a hover/focus.
- **Don't skip focus-visible.** Every interactive element has a violet ring. Browser-default focus outlines should never appear.
- **Don't crowd the toolbar.** Mode pickers, chips, and a single action button max. If you need more, put it inside a card section, not the toolbar.
- **Don't break the rhythm.** The spacing ladder is 4 / 8 / 12 / 16 / 24 / 32. Avoid intermediate values unless solving a specific alignment problem.
- **Don't mix mono into body copy.** Mono is reserved for titles, data, code, and labels with explicit "craft" semantics.
- **Don't ship without dark mode.** The token system makes it free. Test every screen in both modes.
- **Don't use elevation as hierarchy.** Hierarchy comes from typography, the violet dot, and section dividers — not from box-shadow stacks.
- **Don't decorate.** If a visual element doesn't carry meaning, remove it. The aesthetic is what's left after subtraction.

---

## 17. Minimum viable layout

A skeleton describing every rule applied at once, mapped to actual classes:

```
PAGE
├─ <Nav>  sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md
│         h-12 max-w-5xl px-4 (48px tall, container-aligned)
│
├─ Centered content column  max-w-5xl mx-auto px-4 py-10 (or py-16 on hero)
│  ├─ HEADER BLOCK  <ToolHeader>  anim-fade-up mb-8 border-b border-border pb-6
│  │  ├─ <Breadcrumb>            text-xs text-muted-foreground
│  │  ├─ Title row               flex items-baseline gap-3
│  │  │  ├─ Violet pill          h-6 w-1 rounded-full bg-violet
│  │  │  └─ Title                font-mono text-2xl font-semibold tracking-tight
│  │  └─ Description (opt)       mt-2 max-w-2xl text-sm text-muted-foreground
│  │
│  ├─ TOOLBAR STRIP  <ToolToolbar>  mb-3 flex flex-wrap items-center gap-3 px-1
│  │  ├─ <ToolbarSegmented>     (SegmentedControl size=sm, sliding violet thumb)
│  │  ├─ <ToolbarChip>          (check-square chip, anim-fade-in on mount)
│  │  └─ Trailing action        ml-auto (right-aligned)
│  │
│  └─ CONTENT  (24–32px gap between sections)
│     └─ <Card>                border bg-card shadow-sm  (radius → 0)
│        ├─ Header strip (opt)  flex items-center gap-3 border-b p-6
│        │  ├─ Violet dot       size-1.5 rounded-full bg-violet
│        │  ├─ Title            text-xs font-semibold uppercase tracking-wider text-muted-foreground
│        │  └─ Optional meta    text-[11px] text-muted-foreground (ml-auto)
│        └─ <CardContent>       p-6 pt-0
│
└─ <Footer>  mt-16 border-t border-border bg-background
   max-w-5xl px-4 py-10 + thin license strip below
```

That's the entire aesthetic in one diagram: hairline borders, sharp corners, mono title with a violet pill, a violet dot per section, a clean section header, a single hover lift on shadow. Repeat for every page.

---

## Quick-reference cheat sheet

- **Accent:** one color (violet), used solid, at 5/10/40% as washes, and at 30/40/50/60% on borders.
- **Radius:** 0 everywhere (enforced via `@theme inline` token override). `rounded-full` is the only opt-in for circles/pills.
- **Borders:** 1px hairlines (`border` token). 2px only for the emphasized `segment` button variant.
- **Shadow:** `shadow-sm` at rest, `shadow` (≈md) on hover. Never bigger except on overlays.
- **Type:** Geist Variable for body (`font-sans`), JetBrains Mono Variable for titles/data (`font-mono`). Max weight 600.
- **Casing:** uppercase only for labels and section subtitles.
- **Tracking:** `tracking-tight` on titles, `tracking-wider` on uppercase labels, `tracking-[0.18em]` on eyebrows.
- **Container:** `max-w-5xl` (64rem), `px-4` everywhere.
- **Spacing ladder:** 4 / 8 / 12 / 16 / 24 / 32 (= Tailwind `1 / 2 / 3 / 4 / 6 / 8`).
- **Transitions:** 150ms color/border, 200ms shadow, 200–300ms transform; site-wide 160ms on `<html>` for token swaps.
- **Easing:** `cubic-bezier(0.2, 0, 0.2, 1)` is the workhorse. `cubic-bezier(0.34, 1.56, 0.64, 1)` and `cubic-bezier(0.16, 1.2, 0.3, 1)` reserved for the profile-card delight moment.
- **Active scale:** 98% (buttons) / 97% (segmented) / 95% (icon buttons, footer socials). Never below 95%.
- **Focus:** 2px violet ring, 2px offset against `background`, always visible.
- **Cursor:** `cursor-pointer` on every clickable element, including non-button controls.
- **Animation classes:** `.anim-fade-up`, `.anim-fade-in`, `.anim-stagger`, `.anim-copy-pulse`, `.anim-color-copied`, `.anim-profile-card`, `.anim-profile-shine`, `.anim-avatar-pop`, `.anim-row-in`, `.accent-underline`.
- **Dark mode:** `.dark` class on `<html>`; toggle persists in `localStorage` under `theme`.
- **Reduced motion:** honored by a global `@media (prefers-reduced-motion: reduce)` rule (no per-component opt-out needed).
