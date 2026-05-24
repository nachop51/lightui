import { Button } from 'lightui/button'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogBody,
} from 'lightui/dialog'

export default function Example() {
  return (
    <>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              {size}
            </Button>
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>{size.toUpperCase()} dialog</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <p className="text-sm">
                This dialog uses <code>size="{size}"</code>.
              </p>
            </DialogBody>
          </DialogContent>
        </Dialog>
      ))}
    </>
  )
}
