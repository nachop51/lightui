import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { table, type TableVariantProps, type TableSlot } from './table.variants.ts'

interface TableContextValue {
  styles: ReturnType<typeof table>
  classNames?: SlotsToClasses<TableSlot>
}

const TableContext = React.createContext<TableContextValue | null>(null)

function useTableContext(): TableContextValue {
  const ctx = React.useContext(TableContext)
  if (!ctx) {
    // Allow sub-components to render outside <Table> with sensible defaults.
    return { styles: table({}), classNames: undefined }
  }
  return ctx
}

export interface TableProps
  extends Omit<React.HTMLAttributes<HTMLTableElement>, keyof TableVariantProps>,
    TableVariantProps {
  classNames?: SlotsToClasses<TableSlot>
  /** Wrap the table in a scroll container for horizontal overflow. Default true. */
  isScrollable?: boolean
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      classNames,
      variant,
      size,
      isSticky,
      isScrollable = true,
      children,
      ...props
    },
    ref,
  ) => {
    const defaults = useComponentDefaults('Table')
    const styles = table({
      variant: variant ?? defaults.variant,
      size: size ?? defaults.size,
      isSticky: isSticky ?? defaults.isSticky,
    })
    const ctx = React.useMemo(() => ({ styles, classNames }), [styles, classNames])

    const tableEl = (
      <table
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        {...props}
      >
        {children}
      </table>
    )

    return (
      <TableContext.Provider value={ctx}>
        {isScrollable ? (
          <div className={cn(styles.wrapper(), classNames?.wrapper)}>{tableEl}</div>
        ) : (
          tableEl
        )}
      </TableContext.Provider>
    )
  },
)
Table.displayName = 'Table'

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <thead
      ref={ref}
      className={cn(styles.thead(), classNames?.thead, className)}
      {...props}
    />
  )
})
TableHeader.displayName = 'TableHeader'

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <tbody
      ref={ref}
      className={cn(styles.tbody(), classNames?.tbody, className)}
      {...props}
    />
  )
})
TableBody.displayName = 'TableBody'

export const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <tfoot
      ref={ref}
      className={cn(styles.tfoot(), classNames?.tfoot, className)}
      {...props}
    />
  )
})
TableFooter.displayName = 'TableFooter'

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <tr
      ref={ref}
      className={cn(styles.tr(), classNames?.tr, className)}
      {...props}
    />
  )
})
TableRow.displayName = 'TableRow'

export const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <th
      ref={ref}
      className={cn(styles.th(), classNames?.th, className)}
      {...props}
    />
  )
})
TableHead.displayName = 'TableHead'

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <td
      ref={ref}
      className={cn(styles.td(), classNames?.td, className)}
      {...props}
    />
  )
})
TableCell.displayName = 'TableCell'

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => {
  const { styles, classNames } = useTableContext()
  return (
    <caption
      ref={ref}
      className={cn(styles.caption(), classNames?.caption, className)}
      {...props}
    />
  )
})
TableCaption.displayName = 'TableCaption'
