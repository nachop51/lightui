import { Button } from 'lightui/button'

export default function Example() {
  return (
    <>
      <Button isLoading>Saving…</Button>
      <Button isLoading variant="outline">Loading</Button>
      <Button isDisabled>Disabled</Button>
    </>
  )
}
