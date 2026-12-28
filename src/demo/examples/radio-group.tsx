import { useState } from 'react'

import { RadioGroup, RadioGroupItem } from '../../components/glass/controls/RadioGroup'

export function Delivery() {
  const [way, setWay] = useState('post')
  return (
    <RadioGroup aria-label="Delivery" size="lg" value={way} onValueChange={setWay}>
      <RadioGroupItem value="post" label="Post" />
      <RadioGroupItem value="courier" label="Courier" />
      <RadioGroupItem value="collect" label="Pick it up" />
    </RadioGroup>
  )
}
