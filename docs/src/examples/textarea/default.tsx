import { Textarea } from 'lightui/textarea'
import { Label } from 'lightui/label'

export default function Example() {
  return (
    <div className="flex w-80 flex-col gap-1.5">
      <Label htmlFor="msg">Message</Label>
      <Textarea id="msg" placeholder="What's on your mind?" rows={4} />
    </div>
  )
}
