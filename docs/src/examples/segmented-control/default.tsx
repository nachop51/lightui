import { useState } from 'react'
import { SegmentedControl } from 'lightui/segmented-control'

export default function Example() {
  const [value, setValue] = useState('week')
  return (
    <SegmentedControl
      value={value}
      onValueChange={setValue}
      aria-label="Range"
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
        { value: 'year', label: 'Year' },
      ]}
    />
  )
}
