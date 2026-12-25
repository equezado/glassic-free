import { useEffect, useRef, useState } from 'react'

import { GlassTabBar } from '../../components/glass/glass-tab-bar'

const icon = (path: string) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={path} />
  </svg>
)

const PLACES = [
  { value: 'trips', label: 'Trips', icon: icon('M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14'), ground: 'var(--demo-3)', words: 'Three nights by the lake' },
  { value: 'lists', label: 'Lists', icon: icon('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'), ground: 'var(--demo-1)', words: 'Tent, stove, dry socks' },
  { value: 'friends', label: 'Friends', icon: icon('M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 20c1-4 4-5 7-5s6 1 7 5M16 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 5'), ground: 'var(--demo-2)', words: 'Ana and Rui are coming' },
] as const

export function Pinned() {
  const [value, setValue] = useState<(typeof PLACES)[number]['value']>('trips')
  const bar = useRef<HTMLDivElement>(null)
  const place = PLACES.find((p) => p.value === value)!

  // The page under the bar has changed by itself: tell the glass to look again.
  useEffect(() => {
    bar.current?.firstElementChild?.dispatchEvent(new Event('glass-page'))
  }, [value])

  return (
    <div className="absolute inset-0 p-7" style={{ background: place.ground }}>
      <p className="text-4xl font-bold tracking-tight">{place.words}</p>
      {/* In an app: position fixed, and room for the phone's own bar with env(safe-area-inset-bottom). */}
      <div ref={bar} className="absolute inset-x-4 bottom-4 flex justify-center">
        <GlassTabBar aria-label="Main" className="w-full max-w-96"
          options={PLACES} value={value} onValueChange={setValue} />
      </div>
    </div>
  )
}
