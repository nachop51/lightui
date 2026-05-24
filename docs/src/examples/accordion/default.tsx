import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from 'lightui/accordion'

export default function Example() {
  return (
    <Accordion type="single" collapsible className="w-96">
      <AccordionItem value="a">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes — built on Radix Accordion with proper ARIA attributes and keyboard
          navigation.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          Yes — height transitions from 0 to the natural content height.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="c">
        <AccordionTrigger>Can multiple be open?</AccordionTrigger>
        <AccordionContent>
          Pass <code>type="multiple"</code> to allow multiple items open at once.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
