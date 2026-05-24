import { Button } from 'lightui/button'
import { Popover, PopoverTrigger, PopoverContent } from 'lightui/popover'

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2">
          <h4 className="font-mono text-sm font-semibold">Hint</h4>
          <p className="text-xs text-muted-foreground">
            Popovers float above the page with a hairline border and a violet origin.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
