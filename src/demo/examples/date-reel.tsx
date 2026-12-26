import { useState } from 'react'

import { GlassCard } from '../../components/glass/glass-card'
import { GlassDateReel } from '../../components/glass/glass-date-reel'

export function SendAt() {
  const [at, setAt] = useState<string | null>('2027-03-14T09:30')
  return (
    <GlassCard className="p-3">
      <GlassDateReel aria-label="Send at" value={at} onValueChange={setAt} minuteStep={5} />
    </GlassCard>
  )
}
