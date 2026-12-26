import { useState } from 'react'

import { GlassSelect } from '../../components/glass/glass-select'

const TIMES = [
  { value: '18:30', label: '18:30' },
  { value: '19:00', label: '19:00' },
  { value: '19:30', label: '19:30, full', disabled: true },
  { value: '20:15', label: '20:15' },
]

export function Table() {
  const [time, setTime] = useState<string | null>('19:00')
  return (
    <GlassSelect label="A table at" options={TIMES} value={time} onValueChange={setTime} />
  )
}
