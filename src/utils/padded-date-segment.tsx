import * as React from 'react'
import { DateSegment as RACDateSegment } from 'react-aria-components'

const PAD_TYPES: ReadonlySet<string> = new Set([
  'day',
  'month',
  'hour',
  'minute',
  'second',
])

type Props = React.ComponentProps<typeof RACDateSegment>

/**
 * Wraps react-aria-components' DateSegment to always render day/month/hour/
 * minute/second as two digits (e.g. `02` instead of `2`). The default
 * formatter follows the locale, which in en-US drops the leading zero and
 * makes the field jitter as the user types.
 */
export const PaddedDateSegment = (props: Props) => (
  <RACDateSegment {...props}>
    {(seg) => {
      if (seg.isPlaceholder) return seg.text
      if (!PAD_TYPES.has(seg.type)) return seg.text
      return seg.text.length < 2 ? seg.text.padStart(2, '0') : seg.text
    }}
  </RACDateSegment>
)
