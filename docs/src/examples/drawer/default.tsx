import { Button } from 'lightui/button'
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
} from 'lightui/drawer'

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Mobile-first drawer</DrawerTitle>
          <DrawerDescription>Drag down to dismiss, or use snap points.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <p className="text-sm text-muted-foreground">
            Vaul handles the drag physics; LightUI styles the surface.
          </p>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
