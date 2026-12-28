import { useState } from 'react'

import { GlassStepper } from '../../components/glass/glass-stepper'

export function Stay() {
  const [guests, setGuests] = useState(2)
  const [nights, setNights] = useState(3)
  return (
    <div className="grid w-80 max-w-full gap-5 text-xl font-semibold">
      <div className="flex items-center justify-between">
        Guests <GlassStepper label="Guests" value={guests} min={1} max={12} onValueChange={setGuests} />
      </div>
      <div className="flex items-center justify-between">
        Nights <GlassStepper label="Nights" value={nights} min={1} max={60} onValueChange={setNights} />
      </div>
      <div className="border-t-2 border-current/20 pt-5">${(nights * (72 + guests * 14)).toLocaleString('en-US')} for the stay</div>
    </div>
  )
}
