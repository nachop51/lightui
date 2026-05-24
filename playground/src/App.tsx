import { useState } from 'react'
import { Button } from 'lightui/button'
import { ButtonGroup } from 'lightui/button-group'
import { Label } from 'lightui/label'
import { Separator } from 'lightui/separator'
import { Input } from 'lightui/input'
import { Textarea } from 'lightui/textarea'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
} from 'lightui/card'
import { Tooltip } from 'lightui/tooltip'
import { Select, SelectItem, SelectSeparator } from 'lightui/select'
import { Checkbox } from 'lightui/checkbox'
import { Switch } from 'lightui/switch'
import { Badge, Chip } from 'lightui/badge'
import { SegmentedControl } from 'lightui/segmented-control'
import { CopyButton } from 'lightui/copy-button'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogClose,
} from 'lightui/dialog'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from 'lightui/popover'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
} from 'lightui/dropdown-menu'
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from 'lightui/tabs'
import { RadioGroup, RadioGroupItem } from 'lightui/radio-group'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetBody,
  SheetFooter,
  SheetClose,
} from 'lightui/sheet'
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
} from 'lightui/drawer'
import { Calendar, RangeCalendar } from 'lightui/calendar'
import { DateInput } from 'lightui/date-input'
import { TimeInput } from 'lightui/time-input'
import { DateRangeInput } from 'lightui/date-range-input'
import { DatePicker } from 'lightui/date-picker'
import {
  DateRangePicker,
  type DatePreset,
} from 'lightui/date-range-picker'
import {
  CalendarDate,
  Time,
  parseDate,
  parseDateTime,
  parseZonedDateTime,
  today,
  getLocalTimeZone,
  type DateValue,
} from '@internationalized/date'
import { TimePicker } from 'lightui/time-picker'
import { TimeRangePicker } from 'lightui/time-range-picker'
import { Toaster, toast } from 'lightui/toast'
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from 'lightui/alert-dialog'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from 'lightui/accordion'
import { Skeleton } from 'lightui/skeleton'
import { Progress } from 'lightui/progress'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from 'lightui/table'
import { Alert } from 'lightui/alert'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
  BreadcrumbEllipsis,
} from 'lightui/breadcrumb'
import { Kbd } from 'lightui/kbd'
import { CodeBlock } from 'lightui/code-block'
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from 'lightui/command'
import { LightUIProvider, useTheme } from 'lightui/provider'

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span aria-hidden className="size-1.5 rounded-full bg-violet" />
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {children}
      </span>
    </div>
  )
}

function Section({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <section className="anim-fade-up py-8">
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </section>
  )
}

function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  return (
    <SegmentedControl
      size="sm"
      value={theme}
      onValueChange={(v) => setTheme(v as 'light' | 'dark' | 'system')}
      options={[
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
        { value: 'system', label: `System (${resolvedTheme})` },
      ]}
      aria-label="Theme"
    />
  )
}

export function Root() {
  // Lifted so the playground can demonstrate runtime changes to the global
  // `defaults`. In real apps the defaults are usually static.
  const [rippleEnabled, setRippleEnabled] = useState(true)
  return (
    <LightUIProvider
      defaultTheme="system"
      defaults={{ Button: { ripple: rippleEnabled } }}
    >
      <App
        rippleEnabled={rippleEnabled}
        onToggleRipple={setRippleEnabled}
      />
    </LightUIProvider>
  )
}

function buildRangePresets(): DatePreset<CalendarDate>[] {
  const tz = getLocalTimeZone()
  return [
    {
      label: 'Today',
      value: () => {
        const t = today(tz)
        return { start: t, end: t }
      },
    },
    {
      label: 'Yesterday',
      value: () => {
        const y = today(tz).subtract({ days: 1 })
        return { start: y, end: y }
      },
    },
    {
      label: 'Last 7 days',
      value: () => ({
        start: today(tz).subtract({ days: 6 }),
        end: today(tz),
      }),
    },
    {
      label: 'This month',
      value: () => {
        const t = today(tz)
        const start = new CalendarDate(t.year, t.month, 1)
        return { start, end: t }
      },
    },
    {
      label: 'Last 30 days',
      value: () => ({
        start: today(tz).subtract({ days: 29 }),
        end: today(tz),
      }),
    },
  ]
}

function App({
  rippleEnabled,
  onToggleRipple,
}: {
  rippleEnabled: boolean
  onToggleRipple: (next: boolean) => void
}) {
  const [framework, setFramework] = useState('react')
  const [fruit, setFruit] = useState<string | undefined>(undefined)
  const [agreed, setAgreed] = useState<boolean | 'indeterminate'>(false)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [tags, setTags] = useState({ ts: true, esm: false, rsc: false })
  const [dropdownFlags, setDropdownFlags] = useState({
    notifications: true,
    sounds: false,
  })
  const [sortBy, setSortBy] = useState('recent')
  const [plan, setPlan] = useState('hobby')

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <Toaster />
      <header className="anim-fade-up mb-8 border-b border-border pb-6">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <span aria-hidden className="h-6 w-1 rounded-full bg-violet" />
            <h1 className="font-mono text-2xl font-semibold tracking-tight">
              LightUI
            </h1>
          </div>
          <ThemeToggle />
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Minimalistic, sharp, animated React components. Violet accent only,
          sharp corners enforced, oklch tokens, Tailwind v4.
        </p>
      </header>

      <Section label="Buttons — variants">
        <Button variant="solid">Solid</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="segment">Segment</Button>
      </Section>

      <Section label="Buttons — sizes">
        <Button variant="solid" size="xs">
          xs
        </Button>
        <Button variant="solid" size="sm">
          sm
        </Button>
        <Button variant="solid" size="md">
          md
        </Button>
        <Button variant="solid" size="lg">
          lg
        </Button>
        <Button
          variant="solid"
          size="icon"
          aria-label="Add"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </Button>
      </Section>

      <Section label="Buttons — states & content">
        <Button isLoading variant="solid">
          Loading
        </Button>
        <Button isDisabled variant="solid">
          Disabled
        </Button>
        <Button
          variant="solid"
          startContent={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          }
        >
          New item
        </Button>
        <Button
          variant="outline"
          endContent={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          }
        >
          Next step
        </Button>
        <Button variant="solid" fullWidth className="max-w-sm">
          Full width
        </Button>
      </Section>

      <Section label="Button group">
        <div className="flex w-full flex-col gap-4">
          <ButtonGroup variant="outline" size="sm">
            <Button>Bold</Button>
            <Button>Italic</Button>
            <Button>Underline</Button>
            <Button>Strike</Button>
          </ButtonGroup>
          <ButtonGroup variant="solid">
            <Button>Save</Button>
            <Button>Save &amp; close</Button>
            <Button
              endContent={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              }
              size="md"
            >
              More
            </Button>
          </ButtonGroup>
          <ButtonGroup orientation="vertical" variant="outline" size="sm">
            <Button>Top</Button>
            <Button>Middle</Button>
            <Button>Bottom</Button>
          </ButtonGroup>
        </div>
      </Section>

      <Section label="Global defaults (LightUIProvider)">
        <div className="flex w-full flex-col gap-3">
          <Switch checked={rippleEnabled} onCheckedChange={onToggleRipple}>
            Global ripple: <span className="font-mono">{String(rippleEnabled)}</span>
          </Switch>
          <p className="text-xs text-muted-foreground">
            Toggling this rewrites the root <code className="font-mono">defaults.Button.ripple</code> on{' '}
            <code className="font-mono">&lt;LightUIProvider&gt;</code>. All buttons below honor it. Any explicit{' '}
            <code className="font-mono">ripple</code> prop on a single button still wins.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="solid">Inherits global</Button>
            <Button variant="outline">Outline (inherits)</Button>
            <Button variant="solid" ripple>
              Forced on (ripple)
            </Button>
            <Button variant="solid" ripple={false}>
              Forced off (ripple=false)
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Nested provider with its own defaults:
          </p>
          <LightUIProvider defaults={{ Button: { size: 'sm', ripple: false } }}>
            <div className="flex flex-wrap items-center gap-3 border-l-2 border-violet/40 pl-4">
              <Button variant="solid">Inherits nested</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </LightUIProvider>
        </div>
      </Section>

      <Section label="Label">
        <div className="flex flex-col gap-2">
          <Label htmlFor="lbl-1">Default label (sans, 14px medium)</Label>
          <Input id="lbl-1" placeholder="—" className="max-w-xs" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="lbl-2" variant="section">
            Section label (12px uppercase tracked muted)
          </Label>
          <Input id="lbl-2" placeholder="—" className="max-w-xs" />
        </div>
      </Section>

      <Section label="Inputs — basics">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="bad">Invalid state</Label>
          <Input id="bad" isInvalid defaultValue="not-an-email" />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="search">With start icon</Label>
          <Input
            id="search"
            placeholder="Search…"
            startContent={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx={11} cy={11} r={8} />
                <path d="m21 21-4.3-4.3" />
              </svg>
            }
          />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="amount">With end icon</Label>
          <Input
            id="amount"
            placeholder="0.00"
            endContent={<span className="font-mono text-xs">USD</span>}
          />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="readonly">Read-only</Label>
          <Input id="readonly" defaultValue="value@example.com" readOnly />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="disabled-input">Disabled</Label>
          <Input id="disabled-input" placeholder="—" isDisabled />
        </div>
      </Section>

      <Section label="Inputs — sizes">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="i-sm">sm</Label>
          <Input id="i-sm" size="sm" placeholder="Small input" />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="i-md">md (default)</Label>
          <Input id="i-md" placeholder="Default input" />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="i-lg">lg</Label>
          <Input id="i-lg" size="lg" placeholder="Large input" />
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Label htmlFor="i-mono">mono (for code / hex / ids)</Label>
          <Input id="i-mono" size="mono" placeholder="0x1A2B3C4D" />
        </div>
      </Section>

      <Section label="Textarea">
        <div className="flex w-full max-w-md flex-col gap-2">
          <Label htmlFor="note">Notes</Label>
          <Textarea id="note" placeholder="Type something…" />
        </div>
      </Section>

      <Section label="Select">
        <div className="flex w-full max-w-xs flex-col gap-2">
          <Label htmlFor="fruit">Fruit</Label>
          <Select
            placeholder="Pick a fruit"
            value={fruit}
            onValueChange={setFruit}
            aria-label="Fruit"
          >
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
            <SelectSeparator />
            <SelectItem value="dragonfruit">Dragonfruit</SelectItem>
          </Select>
        </div>
      </Section>

      <Section label="Card">
        <Card isHoverable className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Project status</CardTitle>
            <CardDescription>Updated 2 minutes ago.</CardDescription>
          </CardHeader>
          <CardBody>
            <p className="text-sm">
              Build is green. Coverage steady. Dependencies up to date.
            </p>
          </CardBody>
          <CardFooter>
            <Button size="sm" variant="outline">
              View report
            </Button>
          </CardFooter>
        </Card>
      </Section>

      <Section label="Checkbox">
        <Checkbox
          checked={agreed}
          onCheckedChange={(v) => setAgreed(v as boolean | 'indeterminate')}
        >
          I agree to the terms
        </Checkbox>
        <Checkbox defaultChecked size="sm">
          sm
        </Checkbox>
        <Checkbox defaultChecked size="md">
          md
        </Checkbox>
        <Checkbox defaultChecked size="lg">
          lg
        </Checkbox>
        <Checkbox checked="indeterminate" onCheckedChange={() => {}}>
          Indeterminate
        </Checkbox>
        <Checkbox isDisabled>Disabled</Checkbox>
      </Section>

      <Section label="Switch">
        <Switch
          checked={pushNotifications}
          onCheckedChange={setPushNotifications}
        >
          Push notifications
        </Switch>
        <Switch defaultChecked size="sm">
          sm
        </Switch>
        <Switch defaultChecked size="md">
          md
        </Switch>
        <Switch defaultChecked size="lg">
          lg
        </Switch>
        <Switch isDisabled>Disabled</Switch>
      </Section>

      <Section label="Badge / Chip">
        <Badge>Subtle</Badge>
        <Badge variant="solid">Solid</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="info">Info</Badge>
        <Chip
          checked={tags.ts}
          onCheckedChange={(v) =>
            setTags((t) => ({ ...t, ts: Boolean(v) }))
          }
        >
          TypeScript
        </Chip>
        <Chip
          checked={tags.esm}
          onCheckedChange={(v) =>
            setTags((t) => ({ ...t, esm: Boolean(v) }))
          }
        >
          ESM
        </Chip>
        <Chip
          checked={tags.rsc}
          onCheckedChange={(v) =>
            setTags((t) => ({ ...t, rsc: Boolean(v) }))
          }
        >
          React Server Components
        </Chip>
      </Section>

      <Section label="Segmented control">
        <SegmentedControl
          label="Framework"
          options={[
            { value: 'react', label: 'React' },
            { value: 'solid', label: 'Solid' },
            { value: 'svelte', label: 'Svelte' },
          ]}
          value={framework}
          onValueChange={setFramework}
        />
      </Section>

      <Section label="Tooltip — variants">
        <Tooltip content="Default — hairline + popover surface">
          <Button variant="outline">Default</Button>
        </Tooltip>
        <Tooltip content="Solid — inverse foreground" variant="solid">
          <Button variant="outline">Solid</Button>
        </Tooltip>
        <Tooltip content="Accent — violet" variant="accent">
          <Button variant="outline">Accent</Button>
        </Tooltip>
        <Tooltip content="Muted — quiet" variant="muted">
          <Button variant="outline">Muted</Button>
        </Tooltip>
      </Section>

      <Section label="Tooltip — sizes & sides">
        <Tooltip content="Smaller copy" variant="solid" size="sm">
          <Button variant="ghost" size="sm">
            sm tooltip
          </Button>
        </Tooltip>
        <Tooltip content="Default size" variant="default" size="md">
          <Button variant="ghost">md tooltip</Button>
        </Tooltip>
        <Tooltip content="Larger, more padded" variant="default" size="lg">
          <Button variant="ghost">lg tooltip</Button>
        </Tooltip>
        <Tooltip content="Top" variant="solid" side="top">
          <Button variant="outline">top</Button>
        </Tooltip>
        <Tooltip content="Right" variant="solid" side="right">
          <Button variant="outline">right</Button>
        </Tooltip>
        <Tooltip content="Bottom" variant="solid" side="bottom">
          <Button variant="outline">bottom</Button>
        </Tooltip>
        <Tooltip content="Left" variant="solid" side="left">
          <Button variant="outline">left</Button>
        </Tooltip>
      </Section>

      <Section label="CopyButton">
        <CopyButton value="LightUI is sharp" />
        <CopyButton value="violet hex" copyLabel="Copy hex" copiedLabel="Copied hex" />
        <CopyButton value="..." isDisabled />
      </Section>

      <Section label="Separator">
        <div className="flex w-full max-w-md flex-col gap-4">
          <div>
            <p className="text-sm">Above the line</p>
            <Separator className="my-3" />
            <p className="text-sm">Below the line</p>
          </div>
          <div className="flex h-8 items-center gap-3 text-sm">
            <span>Left</span>
            <Separator orientation="vertical" />
            <span>Middle</span>
            <Separator orientation="vertical" />
            <span>Right</span>
          </div>
        </div>
      </Section>

      <Section label="Dialog — sizes">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">sm</Button>
          </DialogTrigger>
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Tight dialog</DialogTitle>
              <DialogDescription>
                Small enough for a quick yes/no decision.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">md (default)</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete project</DialogTitle>
              <DialogDescription>
                This action can&rsquo;t be undone. The project and its history
                will be removed permanently.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <div className="flex flex-col gap-2">
                <Label htmlFor="confirm">Type the project name to confirm</Label>
                <Input id="confirm" placeholder="my-project" />
              </div>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Delete project</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">lg</Button>
          </DialogTrigger>
          <DialogContent size="lg">
            <DialogHeader>
              <DialogTitle>Roomier dialog</DialogTitle>
              <DialogDescription>
                For settings panels or richer forms.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="d-first">First name</Label>
                  <Input id="d-first" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="d-last">Last name</Label>
                  <Input id="d-last" />
                </div>
              </div>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Save</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">xl</Button>
          </DialogTrigger>
          <DialogContent size="xl">
            <DialogHeader>
              <DialogTitle>Extra wide</DialogTitle>
              <DialogDescription>
                For data-heavy interfaces — wizards, table previews, etc.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <p className="text-sm text-muted-foreground">
                The size variants are{' '}
                <code className="font-mono">sm</code> /{' '}
                <code className="font-mono">md</code> /{' '}
                <code className="font-mono">lg</code> /{' '}
                <code className="font-mono">xl</code>, mapping to{' '}
                <code className="font-mono">max-w-sm</code> →{' '}
                <code className="font-mono">max-w-4xl</code>.
              </p>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section label="Popover">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">md (default)</Button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Refine
              </p>
              <Checkbox defaultChecked>Only open issues</Checkbox>
              <Checkbox>Has milestone</Checkbox>
              <Separator />
              <div className="flex flex-col gap-2">
                <Label htmlFor="assignee">Assignee</Label>
                <Input id="assignee" placeholder="@username" />
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">sm</Button>
          </PopoverTrigger>
          <PopoverContent size="sm">
            <p className="text-xs text-muted-foreground">
              Compact for short snippets.
            </p>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">lg</Button>
          </PopoverTrigger>
          <PopoverContent size="lg">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-sm font-semibold">Roomy popover</p>
              <p className="text-sm text-muted-foreground">
                Use the lg size when the content needs to breathe — forms,
                multi-section detail, etc.
              </p>
              <Button size="sm">Action</Button>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">right side</Button>
          </PopoverTrigger>
          <PopoverContent side="right" size="sm">
            <p className="text-xs text-muted-foreground">
              Anchored to the right of the trigger.
            </p>
          </PopoverContent>
        </Popover>
      </Section>

      <Section label="Dropdown menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Sort
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
              <DropdownMenuRadioItem value="recent">
                Recent
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="oldest">
                Oldest
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="alphabetical">
                Alphabetical
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={dropdownFlags.notifications}
              onCheckedChange={(v) =>
                setDropdownFlags((f) => ({
                  ...f,
                  notifications: Boolean(v),
                }))
              }
            >
              Email
              <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={dropdownFlags.sounds}
              onCheckedChange={(v) =>
                setDropdownFlags((f) => ({ ...f, sounds: Boolean(v) }))
              }
            >
              Sounds
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              Settings
              <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section label="Tabs">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-muted-foreground">
                Line variant. Active trigger sits over the bottom border.
              </p>
            </TabsContent>
            <TabsContent value="metrics">
              <p className="text-sm text-muted-foreground">
                Tabular data lives here.
              </p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="text-sm text-muted-foreground">
                Recent commits, deploys, and incidents.
              </p>
            </TabsContent>
          </Tabs>

          <Tabs defaultValue="day" variant="solid" size="sm">
            <TabsList>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
            <TabsContent value="day" className="text-sm text-muted-foreground">
              Solid variant. Active trigger is the violet thumb.
            </TabsContent>
            <TabsContent
              value="week"
              className="text-sm text-muted-foreground"
            >
              Weekly aggregate.
            </TabsContent>
            <TabsContent
              value="month"
              className="text-sm text-muted-foreground"
            >
              Monthly aggregate.
            </TabsContent>
          </Tabs>

          <Tabs defaultValue="all" variant="line" size="lg" fullWidth>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="closed">Closed</TabsTrigger>
            </TabsList>
            <TabsContent
              value="all"
              className="text-sm text-muted-foreground"
            >
              <code className="font-mono text-xs">fullWidth</code> + lg size
              — triggers split the row.
            </TabsContent>
            <TabsContent
              value="open"
              className="text-sm text-muted-foreground"
            >
              Open items.
            </TabsContent>
            <TabsContent
              value="closed"
              className="text-sm text-muted-foreground"
            >
              Closed items.
            </TabsContent>
          </Tabs>
        </div>
      </Section>

      <Section label="Radio group">
        <div className="flex w-full flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label variant="section">Vertical (default)</Label>
            <RadioGroup value={plan} onValueChange={setPlan}>
              <RadioGroupItem value="hobby">Hobby — free</RadioGroupItem>
              <RadioGroupItem value="pro">Pro — $12 / mo</RadioGroupItem>
              <RadioGroupItem value="team">
                Team — $24 / user / mo
              </RadioGroupItem>
            </RadioGroup>
          </div>
          <div className="flex flex-col gap-2">
            <Label variant="section">Horizontal</Label>
            <RadioGroup defaultValue="md" orientation="horizontal">
              <RadioGroupItem value="sm">Small</RadioGroupItem>
              <RadioGroupItem value="md">Medium</RadioGroupItem>
              <RadioGroupItem value="lg">Large</RadioGroupItem>
            </RadioGroup>
          </div>
          <div className="flex flex-col gap-2">
            <Label variant="section">Sizes</Label>
            <div className="flex items-start gap-6">
              <RadioGroup defaultValue="a" size="sm">
                <RadioGroupItem value="a">sm A</RadioGroupItem>
                <RadioGroupItem value="b">sm B</RadioGroupItem>
              </RadioGroup>
              <RadioGroup defaultValue="a" size="md">
                <RadioGroupItem value="a">md A</RadioGroupItem>
                <RadioGroupItem value="b">md B</RadioGroupItem>
              </RadioGroup>
              <RadioGroup defaultValue="a" size="lg">
                <RadioGroupItem value="a">lg A</RadioGroupItem>
                <RadioGroupItem value="b">lg B</RadioGroupItem>
              </RadioGroup>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Skeleton">
        <div className="flex w-full flex-col gap-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton variant="text" />
          <Skeleton variant="text" className="w-3/4" />
          <div className="flex items-center gap-3">
            <Skeleton variant="circle" className="size-10" />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" />
              <Skeleton variant="text" className="w-1/2" />
            </div>
          </div>
        </div>
      </Section>

      <Section label="Progress">
        <div className="flex w-full flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">25%</span>
            <Progress value={25} className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">60% sm</span>
            <Progress value={60} size="sm" className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">90% lg</span>
            <Progress value={90} size="lg" className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">success</span>
            <Progress value={70} tone="success" className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">warning</span>
            <Progress value={45} tone="warning" className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">error</span>
            <Progress value={20} tone="error" className="flex-1" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 text-xs text-muted-foreground">∞</span>
            <Progress isIndeterminate className="flex-1" />
          </div>
        </div>
      </Section>

      <Section label="Accordion">
        <div className="flex w-full flex-col gap-8">
          <div>
            <div className="text-muted-foreground mb-2 text-xs uppercase tracking-wider">
              Variants — single (default)
            </div>
            <div className="grid w-full gap-4 md:grid-cols-3">
              <Accordion className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Default — Is it sharp?</AccordionTrigger>
                  <AccordionContent>
                    Yes. Every corner in LightUI is sharp by design.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Is it animated?</AccordionTrigger>
                  <AccordionContent>
                    Yes — height keyframes from 0 to the measured content
                    height, in both directions.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="c">
                  <AccordionTrigger>Single-open by default</AccordionTrigger>
                  <AccordionContent>
                    Only one item open at a time. Opening another closes the
                    previous.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion variant="bordered" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Bordered</AccordionTrigger>
                  <AccordionContent>
                    Each item wrapped in a full border box.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Heavier chrome</AccordionTrigger>
                  <AccordionContent>
                    For prominent panels — settings, FAQ, etc.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="c">
                  <AccordionTrigger>Padded triggers</AccordionTrigger>
                  <AccordionContent>
                    Inner padding so the border doesn't crowd the text.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion variant="ghost" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Ghost</AccordionTrigger>
                  <AccordionContent>No borders, just spacing.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Chrome-free</AccordionTrigger>
                  <AccordionContent>For dense or minimal layouts.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="c">
                  <AccordionTrigger>Quietest look</AccordionTrigger>
                  <AccordionContent>
                    Lets the surrounding layout speak for itself.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div>
            <div className="text-muted-foreground mb-2 text-xs uppercase tracking-wider">
              Multiple — open many at once
            </div>
            <div className="grid w-full gap-4 md:grid-cols-3">
              <Accordion type="multiple" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Default + multiple</AccordionTrigger>
                  <AccordionContent>
                    All items can stay open simultaneously.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Try opening this too</AccordionTrigger>
                  <AccordionContent>The previous one stays open.</AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion
                type="multiple"
                variant="bordered"
                className="w-full"
                defaultValue={['a']}
              >
                <AccordionItem value="a">
                  <AccordionTrigger>Bordered + multiple</AccordionTrigger>
                  <AccordionContent>
                    Open by default via <code>defaultValue=&#123;['a']&#125;</code>.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>And another</AccordionTrigger>
                  <AccordionContent>Both expand together.</AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="multiple" variant="ghost" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Ghost + multiple</AccordionTrigger>
                  <AccordionContent>Quiet + flexible.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Both open together</AccordionTrigger>
                  <AccordionContent>No state contention.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div>
            <div className="text-muted-foreground mb-2 text-xs uppercase tracking-wider">
              Sizes — sm · md · lg
            </div>
            <div className="grid w-full gap-4 md:grid-cols-3">
              <Accordion size="sm" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Small</AccordionTrigger>
                  <AccordionContent>Tighter type and padding.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Compact rows</AccordionTrigger>
                  <AccordionContent>Good for sidebars.</AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion size="md" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Medium</AccordionTrigger>
                  <AccordionContent>The default size.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Balanced</AccordionTrigger>
                  <AccordionContent>Works almost everywhere.</AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion size="lg" className="w-full">
                <AccordionItem value="a">
                  <AccordionTrigger>Large</AccordionTrigger>
                  <AccordionContent>For prominent panels.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Hero-style FAQ</AccordionTrigger>
                  <AccordionContent>
                    Bigger text, more breathing room.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Alert dialog">
        <div className="flex flex-wrap gap-3">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Default</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Save changes?</AlertDialogTitle>
                <AlertDialogDescription>
                  Your changes will be saved to this project.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel asChild>
                  <Button variant="ghost">Cancel</Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                  <Button>Save</Button>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Destructive</Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              tone="destructive"
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                  <line x1="12" x2="12" y1="9" y2="13" />
                  <line x1="12" x2="12.01" y1="17" y2="17" />
                </svg>
              }
            >
              <AlertDialogHeader>
                <AlertDialogTitle>Delete project?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently removes the project and all its files. This
                  action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel asChild>
                  <Button variant="ghost">Cancel</Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                  <Button variant="destructive">Delete</Button>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>

      <Section label="Toast">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => toast('Default toast')}>
            Default
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success('Saved', { description: 'All changes pushed.' })
            }
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error('Something broke', { description: 'Check the console.' })}
          >
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.warning('Heads up', { description: 'Just so you know.' })
            }
          >
            Warning
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(
                new Promise((resolve) => setTimeout(resolve, 1500)),
                {
                  loading: 'Uploading…',
                  success: 'Uploaded!',
                  error: 'Upload failed',
                },
              )
            }
          >
            Promise
          </Button>
        </div>
      </Section>

      <Section label="Sheet">
        <div className="flex flex-wrap gap-3">
          {(['right', 'left', 'top', 'bottom'] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline">From {side}</Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>From the {side}</SheetTitle>
                  <SheetDescription>
                    A sheet anchored to the {side} edge.
                  </SheetDescription>
                </SheetHeader>
                <SheetBody>
                  <p>
                    Sheets are great for filters, settings, edit forms — any
                    panel that doesn't need to be centered.
                  </p>
                </SheetBody>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button variant="ghost">Close</Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button>Save</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          ))}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Right · lg</Button>
            </SheetTrigger>
            <SheetContent side="right" size="lg">
              <SheetHeader>
                <SheetTitle>Large sheet</SheetTitle>
                <SheetDescription>32rem wide.</SheetDescription>
              </SheetHeader>
              <SheetBody>Plenty of room.</SheetBody>
            </SheetContent>
          </Sheet>
        </div>
      </Section>

      <Section label="Drawer">
        <div className="flex flex-wrap gap-3">
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">From bottom</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Edit profile</DrawerTitle>
                <DrawerDescription>Drag the handle to dismiss.</DrawerDescription>
              </DrawerHeader>
              <DrawerBody>
                <div className="space-y-3">
                  <div className="flex flex-col gap-1.5">
                    <Label>Name</Label>
                    <Input defaultValue="Nacho" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Email</Label>
                    <Input type="email" defaultValue="nacho@example.com" />
                  </div>
                </div>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button variant="ghost">Cancel</Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button>Save</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <Drawer direction="top">
            <DrawerTrigger asChild>
              <Button variant="outline">From top</Button>
            </DrawerTrigger>
            <DrawerContent direction="top">
              <DrawerHeader>
                <DrawerTitle>Notifications</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>
                <p>Top-anchored drawer for global menus.</p>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        </div>
      </Section>

      <Section label="Calendar">
        <div className="flex flex-wrap gap-6">
          <Calendar aria-label="Single date" />
          <RangeCalendar aria-label="Date range" />
        </div>
        <div className="mt-6 flex flex-wrap gap-6">
          <Calendar aria-label="Dropdown nav" captionLayout="dropdown" />
          <Calendar
            aria-label="Unavailable 13th"
            isDateUnavailable={(d) => d.day === 13}
          />
          <div style={{ ['--lui-calendar-cell-size' as string]: '2.75rem' }}>
            <Calendar aria-label="Larger cells" />
          </div>
        </div>
        <div className="mt-6">
          <RangeCalendar
            aria-label="Two-month range"
            visibleMonths={2}
            pageBehavior="visible"
          />
        </div>
      </Section>

      <Section label="Date / time inputs (segmented)">
        <div className="grid w-full gap-4 md:grid-cols-2">
          <DateInput label="Date" aria-label="Date" />
          <TimeInput label="Time" aria-label="Time" />
          <DateRangeInput label="Date range" aria-label="Date range" />
          <DateInput label="With invalid" isInvalid errorMessage="Pick another day" />
          <DateInput label="Disabled" isDisabled />
          <DateInput label="Read-only" isReadOnly />
        </div>
      </Section>

      <Section label="Date / time pickers (popover)">
        <div className="grid w-full gap-4 md:grid-cols-2">
          <DatePicker label="Date picker" />
          <DatePicker
            label="With default"
            defaultValue={parseDate('2026-05-23')}
          />
          <DatePicker
            label="With time (minute)"
            granularity="minute"
            defaultValue={parseDateTime('2026-05-23T09:30')}
          />
          <DatePicker
            label="With time (second, 12h)"
            granularity="second"
            hourCycle={12}
            defaultValue={parseDateTime('2026-05-23T14:05:00')}
          />
          <DatePicker
            label="Zoned (NY) · hideTimeZone={false}"
            granularity="minute"
            hideTimeZone={false}
            defaultValue={parseZonedDateTime(
              '2026-05-23T10:00[America/New_York]',
            )}
          />
          <DatePicker
            label="Dropdown caption + 2 months"
            visibleMonths={2}
            captionLayout="dropdown"
            pageBehavior="visible"
          />
          <DatePicker
            label="Unavailable Sundays"
            isDateUnavailable={(d: DateValue) => {
              const js = new Date(Date.UTC(d.year, d.month - 1, d.day))
              return js.getUTCDay() === 0
            }}
          />
          <DateRangePicker label="Date range picker" />
          <DateRangePicker
            label="Range · 2 months"
            visibleMonths={2}
            pageBehavior="visible"
          />
          <DateRangePicker
            label="Range with presets"
            visibleMonths={2}
            presets={buildRangePresets()}
          />
          <DateRangePicker
            label="Range 3–14 days"
            minRangeDays={3}
            maxRangeDays={14}
          />
          <DateRangePicker
            label="Range with time (minute)"
            granularity="minute"
            defaultValue={{
              start: parseDateTime('2026-05-23T09:00'),
              end: parseDateTime('2026-05-25T17:00'),
            }}
          />
          <DateRangePicker
            label="Range · non-contiguous"
            allowsNonContiguousRanges
            isDateUnavailable={(d: DateValue) => d.day === 15}
          />
          <TimePicker label="Time picker (list, 24h)" />
          <TimePicker label="Clock variant (12h)" variant="clock" hourCycle={12} precision="minute" />
          <TimePicker label="Clock + seconds (24h)" variant="clock" precision="second" />
          <TimePicker label="Hour only" precision="hour" />
          <TimePicker label="Every 5 min (12h list)" precision="minute" minuteStep={5} hourCycle={12} />
          <TimePicker label="ms · 1 digit" precision="ms" msDigits={1} />
          <TimePicker label="ms · 2 digits (12h)" precision="ms" msDigits={2} hourCycle={12} />
          <TimePicker label="ms · 3 digits" precision="ms" msDigits={3} msStep={10} />
          <TimePicker
            label="Business hours 9–17"
            minValue={new Time(9, 0)}
            maxValue={new Time(17, 0)}
            defaultValue={new Time(12, 0)}
          />
          <TimeRangePicker label="Time range (list, 24h)" />
          <TimeRangePicker label="Time range (clock, 12h)" variant="clock" hourCycle={12} precision="minute" />
          <TimeRangePicker label="Time range · seconds" precision="second" />
          <TimeRangePicker label="Time range · ms (2 digits, 12h)" precision="ms" msDigits={2} hourCycle={12} />
        </div>
      </Section>

      <Section label="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Button</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Section>

      <Section label="Kbd">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            Press <Kbd>?</Kbd> for help
          </div>
          <div className="flex items-center gap-2">
            <Kbd size="md">Esc</Kbd> to close
          </div>
          <div className="flex items-center gap-2">
            Open palette: <Kbd keys={['⌘', 'K']} />
          </div>
          <div className="flex items-center gap-2">
            Save: <Kbd keys={['Ctrl', 'Shift', 'S']} size="md" />
          </div>
        </div>
      </Section>

      <Section label="Alert">
        <div className="flex w-full max-w-2xl flex-col gap-3">
          <Alert variant="note" title="Note">
            This is the note variant — informational tone.
          </Alert>
          <Alert variant="tip" title="Tip">
            Tabular numerals line up the digits nicely in data tables.
          </Alert>
          <Alert variant="warning" title="Heads up">
            This action will affect 3 records.
          </Alert>
          <Alert variant="destructive" title="Something went wrong">
            We could not reach the server. Check your connection and try again.
          </Alert>
          <Alert variant="neutral" isCompact>
            Neutral · compact — just a one-line note without an icon.
          </Alert>
        </div>
      </Section>

      <Section label="Table — data variant">
        <div className="w-full max-w-3xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prop</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Default</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell><code className="font-mono text-xs">variant</code></TableCell>
                <TableCell><code className="font-mono text-xs">"solid" | "outline" | "ghost" | "link"</code></TableCell>
                <TableCell><code className="font-mono text-xs">"solid"</code></TableCell>
                <TableCell>Visual variant.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><code className="font-mono text-xs">size</code></TableCell>
                <TableCell><code className="font-mono text-xs">"xs" | "sm" | "md" | "lg" | "icon"</code></TableCell>
                <TableCell><code className="font-mono text-xs">"md"</code></TableCell>
                <TableCell>Sets height and horizontal padding.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><code className="font-mono text-xs">isDisabled</code></TableCell>
                <TableCell><code className="font-mono text-xs">boolean</code></TableCell>
                <TableCell><code className="font-mono text-xs">false</code></TableCell>
                <TableCell>Disables interactivity, dims the surface.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section label="CodeBlock">
        <div className="flex w-full max-w-2xl flex-col gap-4">
          <CodeBlock
            language="tsx"
            filename="button.tsx"
            code={`import { Button } from 'lightui/button'\n\nexport default function App() {\n  return <Button>Click me</Button>\n}`}
          />
          <CodeBlock code="bun add lightui" language="sh" />
        </div>
      </Section>

      <Section label="Command palette (⌘K)">
        <CommandPaletteDemo />
      </Section>

      <footer className="mt-16 border-t border-border pt-6 text-xs text-muted-foreground">
        Crafted with sharp corners and one violet accent.
      </footer>
    </div>
  )
}

function CommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command palette
      </Button>
      <p className="text-xs text-muted-foreground">
        Or press <Kbd keys={['⌘', 'K']} /> (handled by your app's listener)
      </p>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem onSelect={() => setOpen(false)}>
              Calendar
              <CommandShortcut>⌘C</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              Search emoji
              <CommandShortcut>⌘E</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Launch</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => setOpen(false)}>
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              Billing
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              Sign out
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}
