import { RadioGroup, RadioGroupItem } from 'lightui/radio-group'

export default function Example() {
  return (
    <RadioGroup defaultValue="card">
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="card" />
        Card
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="paypal" />
        PayPal
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="apple-pay" />
        Apple Pay
      </label>
    </RadioGroup>
  )
}
