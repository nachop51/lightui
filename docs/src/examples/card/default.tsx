import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from 'lightui/card'
import { Button } from 'lightui/button'

export default function Example() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Subscribe</CardTitle>
        <CardDescription>Get the monthly digest in your inbox.</CardDescription>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-muted-foreground">
          No spam. Unsubscribe anytime.
        </p>
      </CardBody>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Maybe later</Button>
        <Button>Subscribe</Button>
      </CardFooter>
    </Card>
  )
}
