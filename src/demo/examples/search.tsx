import { useState } from 'react'

import { GlassSearch } from '../../components/glass/glass-search'

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={path} />
  </svg>
)

const LAYERS = [
  {
    value: 'notes', label: 'Notes', icon: icon('M6 3h9l4 4v14H6zM9 12h7M9 16h5'),
    items: [
      { value: 'garden', label: 'Garden plan', description: 'Changed yesterday' },
      { value: 'bread', label: 'Bread recipe', description: 'Changed in May' },
    ],
  },
  {
    value: 'people', label: 'People', icon: icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6'),
    items: [{ value: 'gabriel', label: 'Gabriel' }, { value: 'mina', label: 'Mina' }],
  },
  {
    value: 'places', label: 'Places', icon: icon('M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'),
    items: [{ value: 'garage', label: 'Garage' }, { value: 'market', label: 'Market hall' }],
  },
]

export function Everything() {
  const [last, setLast] = useState('Try “ga”')
  return (
    <div className="grid w-88 max-w-full gap-4">
      <GlassSearch label="Search everything" placeholder="Search" layers={LAYERS}
        className="w-full" onAction={(item) => setLast(`You opened ${item.label}`)} />
      <p className="px-4 text-lg font-medium">{last}</p>
    </div>
  )
}
