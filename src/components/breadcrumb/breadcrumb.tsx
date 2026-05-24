import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { breadcrumb, type BreadcrumbSlot } from './breadcrumb.variants.ts'

const styles = breadcrumb()

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  classNames?: SlotsToClasses<BreadcrumbSlot>
  /** Override the default chevron separator for all child Separator slots. */
  separator?: React.ReactNode
}

const BreadcrumbContext = React.createContext<{
  separator?: React.ReactNode
  classNames?: SlotsToClasses<BreadcrumbSlot>
}>({})

/**
 * Breadcrumb root. Renders a <nav aria-label="breadcrumb"> wrapping the list.
 * STYLE-GUIDE §6.14.
 */
export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, classNames, separator, children, ...props }, ref) => (
    <BreadcrumbContext.Provider value={{ separator, classNames }}>
      <nav
        ref={ref}
        aria-label="breadcrumb"
        className={cn(styles.root(), classNames?.root, className)}
        {...props}
      >
        {children}
      </nav>
    </BreadcrumbContext.Provider>
  ),
)
Breadcrumb.displayName = 'Breadcrumb'

export interface BreadcrumbListProps extends React.OlHTMLAttributes<HTMLOListElement> {}

export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  ({ className, ...props }, ref) => {
    const { classNames } = React.useContext(BreadcrumbContext)
    return (
      <ol
        ref={ref}
        className={cn(styles.list(), classNames?.list, className)}
        {...props}
      />
    )
  },
)
BreadcrumbList.displayName = 'BreadcrumbList'

export interface BreadcrumbItemProps extends React.LiHTMLAttributes<HTMLLIElement> {}

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  ({ className, ...props }, ref) => {
    const { classNames } = React.useContext(BreadcrumbContext)
    return (
      <li
        ref={ref}
        className={cn(styles.item(), classNames?.item, className)}
        {...props}
      />
    )
  },
)
BreadcrumbItem.displayName = 'BreadcrumbItem'

export interface BreadcrumbLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Render as a different element while preserving styling (e.g. a router Link). */
  asChild?: boolean
}

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ className, asChild, children, ...props }, ref) => {
    const { classNames } = React.useContext(BreadcrumbContext)
    const cls = cn(styles.link(), classNames?.link, className)
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>
      return React.cloneElement(child, {
        className: cn(cls, child.props.className),
      })
    }
    return (
      <a ref={ref} className={cls} {...props}>
        {children}
      </a>
    )
  },
)
BreadcrumbLink.displayName = 'BreadcrumbLink'

export interface BreadcrumbPageProps extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * Current page indicator (non-link). Last item in the trail.
 */
export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  ({ className, ...props }, ref) => {
    const { classNames } = React.useContext(BreadcrumbContext)
    return (
      <span
        ref={ref}
        role="link"
        aria-disabled="true"
        aria-current="page"
        className={cn(styles.page(), classNames?.page, className)}
        {...props}
      />
    )
  },
)
BreadcrumbPage.displayName = 'BreadcrumbPage'

const ChevronIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
)

export interface BreadcrumbSeparatorProps extends React.HTMLAttributes<HTMLLIElement> {}

export const BreadcrumbSeparator = React.forwardRef<
  HTMLLIElement,
  BreadcrumbSeparatorProps
>(({ className, children, ...props }, ref) => {
  const { separator, classNames } = React.useContext(BreadcrumbContext)
  return (
    <li
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={cn(styles.separator(), classNames?.separator, className)}
      {...props}
    >
      {children ?? separator ?? <ChevronIcon />}
    </li>
  )
})
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'

const EllipsisIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="size-3"
  >
    <circle cx="5" cy="12" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="19" cy="12" r="1.5" />
  </svg>
)

export interface BreadcrumbEllipsisProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const BreadcrumbEllipsis = React.forwardRef<
  HTMLSpanElement,
  BreadcrumbEllipsisProps
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    role="presentation"
    aria-hidden="true"
    className={cn('inline-flex h-4 w-4 items-center justify-center', className)}
    {...props}
  >
    <EllipsisIcon />
    <span className="sr-only">More</span>
  </span>
))
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'
