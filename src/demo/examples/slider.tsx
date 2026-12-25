import { useState } from 'react'

import { RangeSlider } from '../../components/glass/controls/RangeSlider'
import { useTheme } from '../../components/glass/themes'

export function Distance() {
  const [km, setKm] = useState(12)
  const { tones } = useTheme()
  return (
    <div className="w-88 max-w-full">
      <RangeSlider label="Distance" value={km} onChange={setKm} min={1} max={30} size="lg"
        format={(n) => `${n} km`} color={tones.ink} track={tones.rail} />
    </div>
  )
}
