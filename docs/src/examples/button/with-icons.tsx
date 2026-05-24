import { Button } from 'lightui/button'

const ArrowRight = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const Sparkle = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 14 9l6 2-6 2-2 6-2-6-6-2 6-2z" />
  </svg>
)

export default function Example() {
  return (
    <>
      <Button startContent={Sparkle}>With start icon</Button>
      <Button endContent={ArrowRight}>Continue</Button>
      <Button variant="outline" size="icon" aria-label="Forward">
        {ArrowRight}
      </Button>
    </>
  )
}
