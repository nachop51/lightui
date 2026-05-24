import { useState } from 'react'
import { CalendarDate, today, getLocalTimeZone } from '@internationalized/date'
import { Calendar } from 'lightui/calendar'

export default function Example() {
  const [value, setValue] = useState<CalendarDate | null>(
    today(getLocalTimeZone()),
  )
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        aria-label="Pick a date"
        value={value}
        onChange={setValue}
      />
      <p className="text-xs text-muted-foreground">
        Selected: <code className="font-mono">{value?.toString() ?? 'none'}</code>
      </p>
    </div>
  )
}
