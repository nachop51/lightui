import * as React from 'react'
import { cn } from '../lib/cn'
import type { NavGroup } from '../lib/nav'

interface SidebarProps {
  groups: NavGroup[]
  pathname: string
}

export function Sidebar({ groups, pathname }: SidebarProps) {
  return (
    <nav className="flex flex-col gap-6 text-sm">
      {groups.map((g) => (
        <div key={g.label}>
          <div className="mb-2 flex items-center gap-2 px-2">
            <span aria-hidden className="size-1 rounded-full bg-violet" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {g.label}
            </span>
          </div>
          <ul className="flex flex-col">
            {g.items.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(item.href))
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative block px-2 py-1 text-[13px] transition-colors duration-100 ease-out',
                      isActive
                        ? 'text-violet font-medium'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden
                        className="absolute -left-px top-1/2 h-4 w-0.5 -translate-y-1/2 bg-violet"
                      />
                    )}
                    {item.label}
                    {item.badge && (
                      <span className="ml-1.5 inline-block border border-violet/30 bg-violet/10 px-1 py-px text-[9px] font-medium uppercase tracking-wider text-violet">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
