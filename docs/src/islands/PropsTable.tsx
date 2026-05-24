import * as React from 'react'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from 'lightui/table'

export interface PropRow {
  /** Prop name. Rendered as a `<code>`. */
  name: string
  /** TypeScript type signature as a string. Rendered as a `<code>`. */
  type: string
  /** Default value. Rendered as a `<code>` when present, em-dash otherwise. */
  default?: string
  /** Required marker — adds a violet asterisk after the name. */
  required?: boolean
  /** Short description. Can be a string or JSX (links, inline `<code>`, etc.). */
  description: React.ReactNode
}

export interface PropsTableProps {
  rows: PropRow[]
  /** Override column labels (e.g. for slots / events tables). */
  columns?: { name?: string; type?: string; default?: string; description?: string }
  /** Hide the Default column if every row omits it. Default true. */
  autoHideDefault?: boolean
}

/**
 * Standard Props table for component pages. One row per documented prop.
 * Reads as a small, dense API reference — backed by `lightui/table`.
 */
export default function PropsTable({
  rows,
  columns,
  autoHideDefault = true,
}: PropsTableProps) {
  const hasAnyDefault = !autoHideDefault || rows.some((r) => r.default !== undefined)

  return (
    <div className="not-prose my-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[18%]">{columns?.name ?? 'Prop'}</TableHead>
            <TableHead className="w-[34%]">{columns?.type ?? 'Type'}</TableHead>
            {hasAnyDefault && (
              <TableHead className="w-[14%]">{columns?.default ?? 'Default'}</TableHead>
            )}
            <TableHead>{columns?.description ?? 'Description'}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>
                <code className="font-mono text-xs">{row.name}</code>
                {row.required && (
                  <span
                    aria-label="required"
                    title="required"
                    className="ml-1 text-violet"
                  >
                    *
                  </span>
                )}
              </TableCell>
              <TableCell>
                <code className="break-words font-mono text-xs">{row.type}</code>
              </TableCell>
              {hasAnyDefault && (
                <TableCell>
                  {row.default !== undefined ? (
                    <code className="font-mono text-xs">{row.default}</code>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              )}
              <TableCell className="text-sm">{row.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
