'use client'

import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

import { GlassLayer } from './glass-layer'
import { GlassLens } from './glass-lens'
import { BAR_OPTICS, type GlassTabsProps } from './glass-tabs'
import './glass.css'

// GlassTabBar: the main navigation of an app. Two to five places, each an icon and a short word, on
// one bar of clear glass; a drop of glass travels to the chosen one, under a press or dragged. For a
// choice inside a page, use GlassTabs (glass-tabs.tsx).
//
// It has two layouts, and each has its place on the screen. They belong together:
//
//   Large screens, 900 px and wider    icon beside word    pinned to the TOP
//   Small screens, below 900 px        icon above word     pinned to the BOTTOM, by the thumb
//
//   <GlassTabBar pinned aria-label="Main" options={PLACES} value={place} onValueChange={setPlace} />
//
// `pinned` does both. Leave it out when the bar shares a header with other things: it still changes
// its layout, and your own CSS pins it, at the same width and to the same edges. The page needs some
// 90 px free at its top on large screens, and 100 px at its end on small ones. The chosen place takes
// the colour `--tab-on`, the brand's by default.

export type { GlassTab } from './glass-tabs'
export { BAR_OPTICS }

export type GlassTabBarProps<T extends string> = GlassTabsProps<T> & {
  /**
   * `auto`, the usual one, follows the screen: icon beside word from 900 px, icon above word below that.
   * `beside` and `stacked` hold one of the two, for a preview or a window that is not the screen.
   */
  layout?: 'auto' | 'beside' | 'stacked'
  /** Pins the bar to the window where its layout belongs: the top when beside, the bottom when stacked. */
  pinned?: boolean
}

export function GlassTabBar<T extends string>({ options, value, onValueChange, layout = 'auto', pinned = false, tint = 0.34, blur = 3, className = '', ...aria }: GlassTabBarProps<T>) {
  return (
    <SegmentedControl<T> aria-label={aria['aria-label']} value={value} onValueChange={(next) => next !== null && onValueChange(next)} data-glass-host="" data-layout={layout} data-pinned={pinned || undefined} className={`glass-bar glass-tab-bar ${className}`}>
      <GlassLayer swell={false} adaptive tint={tint} blur={blur} optics={BAR_OPTICS} />
      {value !== null && <GlassLens value={value} />}
      {options.map((o) => (
        <SegmentedControlItem key={o.value} value={o.value} data-on={o.value === value || undefined} className="glass-bar-item">
          {o.value === value && <span aria-hidden data-glass-highlight="" className="glass-bar-pill" />}
          {o.icon && <span className="glass-bar-icon">{o.icon}</span>}
          <span className="glass-bar-label">{o.label}</span>
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
