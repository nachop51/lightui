import { tv } from 'tailwind-variants'

export const command = tv({
  slots: {
    root: 'flex h-full w-full flex-col overflow-hidden bg-popover text-popover-foreground',
    inputWrapper:
      'flex items-center border-b border-border px-3 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground',
    input: [
      'flex h-11 w-full bg-transparent py-3 text-sm outline-none',
      'placeholder:text-muted-foreground',
      'disabled:cursor-not-allowed disabled:opacity-50',
      // cmdk's <Command.Input> renders a native <input>; reset border.
      'border-0 focus:ring-0',
    ].join(' '),
    list: 'max-h-80 overflow-y-auto overflow-x-hidden scroll-py-1',
    empty: 'py-8 text-center text-sm text-muted-foreground',
    group: [
      'overflow-hidden p-1 text-foreground',
      '[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5',
      '[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold',
      '[&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider',
      '[&_[cmdk-group-heading]]:text-muted-foreground',
    ].join(' '),
    separator: '-mx-1 my-1 h-px bg-border',
    item: [
      'relative flex cursor-pointer select-none items-center gap-2 px-2 py-1.5 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[selected=true]:bg-violet/10 data-[selected=true]:text-violet data-[selected=true]:duration-[25ms]',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      '[&_svg]:size-4 [&_svg]:shrink-0',
    ].join(' '),
    shortcut: 'ml-auto text-[10px] tracking-widest text-muted-foreground font-mono',
    dialogContent:
      'overflow-hidden p-0 max-w-2xl [&_[cmdk-list]]:max-h-[60vh]',
  },
})

export type CommandSlot = keyof ReturnType<typeof command>
