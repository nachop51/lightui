import * as React from 'react'
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from 'lightui/command'
import type { NavGroup } from '../lib/nav'

interface Props {
  sidebar: NavGroup[]
}

export function CommandPalette({ sidebar }: Props) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('lightui-docs:open-command', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('lightui-docs:open-command', onOpen)
    }
  }, [])

  const go = (href: string) => {
    setOpen(false)
    // Use a full navigation so Astro re-renders the next route.
    window.location.href = href
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search components, pages…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {sidebar.map((g) => (
          <CommandGroup key={g.label} heading={g.label}>
            {g.items.map((item) => (
              <CommandItem
                key={item.href}
                value={`${g.label} ${item.label}`}
                onSelect={() => go(item.href)}
              >
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
