import { useState } from 'react'

import {
  GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger,
} from '../../components/glass/glass-popover'

const WHEN = ['In an hour', 'This evening', 'Tomorrow']

export function Remind() {
  const [when, setWhen] = useState<string>()
  return (
    <GlassPopover>
      <GlassPopoverTrigger>{when ?? 'Remind me'}</GlassPopoverTrigger>
      <GlassPopoverContent className="w-64">
        <GlassPopoverTitle>Remind me</GlassPopoverTitle>
        {WHEN.map((w) => (
          <GlassPopoverClose key={w} onClick={() => setWhen(w)}>{w}</GlassPopoverClose>
        ))}
      </GlassPopoverContent>
    </GlassPopover>
  )
}
