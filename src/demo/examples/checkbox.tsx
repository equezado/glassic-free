import { useState } from 'react'

import { Checkbox } from '../../components/glass/controls/Checkbox'

export function Packing() {
  const [packed, setPacked] = useState(['Tent'])
  const pack = (thing: string, on: boolean) =>
    setPacked((all) => (on ? [...all, thing] : all.filter((t) => t !== thing)))
  return (
    <div className="grid gap-4">
      {['Tent', 'Sleeping bag', 'Head torch'].map((thing) => (
        <Checkbox key={thing} label={thing} size="lg"
          checked={packed.includes(thing)} onChange={(on) => pack(thing, on)} />
      ))}
    </div>
  )
}
