import { tv } from 'tailwind-variants'

export const dropdownMenu = tv({
  slots: {
    content: [
      'z-50 min-w-[8rem] overflow-hidden border border-border bg-popover p-1 text-popover-foreground shadow-md',
      'origin-[var(--radix-dropdown-menu-content-transform-origin)] lui-overlay-anim',
    ].join(' '),
    item: [
      'relative flex cursor-pointer select-none items-center gap-2 px-2 py-1.5 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[highlighted]:bg-violet/10 data-[highlighted]:text-violet data-[highlighted]:duration-[25ms]',
      '[&_svg]:size-4 [&_svg]:shrink-0',
    ].join(' '),
    checkboxItem: [
      'relative flex cursor-pointer select-none items-center gap-2 py-1.5 pl-7 pr-2 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[highlighted]:bg-violet/10 data-[highlighted]:text-violet data-[highlighted]:duration-[25ms]',
    ].join(' '),
    radioItem: [
      'relative flex cursor-pointer select-none items-center gap-2 py-1.5 pl-7 pr-2 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[highlighted]:bg-violet/10 data-[highlighted]:text-violet data-[highlighted]:duration-[25ms]',
    ].join(' '),
    itemIndicator:
      'absolute left-2 inline-flex h-3.5 w-3.5 items-center justify-center text-violet [&_svg]:size-3.5',
    label:
      'px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground',
    separator: '-mx-1 my-1 h-px bg-border',
    shortcut: 'ml-auto text-xs tracking-widest text-muted-foreground',
    subTrigger: [
      'relative flex cursor-pointer select-none items-center gap-2 px-2 py-1.5 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[highlighted]:bg-violet/10 data-[highlighted]:text-violet data-[highlighted]:duration-[25ms]',
      'data-[state=open]:bg-violet/10 data-[state=open]:text-violet data-[state=open]:duration-[25ms]',
    ].join(' '),
    subContent: [
      'z-50 min-w-[8rem] overflow-hidden border border-border bg-popover p-1 text-popover-foreground shadow-md',
      'origin-[var(--radix-dropdown-menu-content-transform-origin)] lui-overlay-anim',
    ].join(' '),
  },
})

export type DropdownMenuSlot = keyof ReturnType<typeof dropdownMenu>
