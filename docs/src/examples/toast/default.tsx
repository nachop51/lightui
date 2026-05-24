import { Button } from 'lightui/button'
import { toast } from 'lightui/toast'

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast('Saved!')}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success('Profile updated')}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error('Network error')}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast('Action required', { description: 'Click to retry the import.' })
        }
      >
        With description
      </Button>
    </div>
  )
}
