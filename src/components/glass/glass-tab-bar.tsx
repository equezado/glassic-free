'use client'

import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

import { GlassLayer } from './glass-layer'
import { GlassLens } from './glass-lens'
import { BAR_OPTICS, type GlassTabsProps } from './glass-tabs'
import './glass.css'

// GlassTabBar: the main navigation of an app, for the bottom of the screen. Two to five places, each
// an icon over a short word, on one bar of clear glass; a drop of glass travels to the chosen one,
// under a press or dragged. For a choice inside a page, use GlassTabs (glass-tabs.tsx).
//
//   <GlassTabBar aria-label="Main" options={PLACES} value={place} onValueChange={setPlace} />
//
// It does not place itself: put it in a box with `position: fixed`. The chosen place takes the
// colour `--tab-on`, the brand's by default.

export type { GlassTab } from './glass-tabs'
export { BAR_OPTICS }

export type GlassTabBarProps<T extends string> = GlassTabsProps<T> & {
  /** `stacked`: icon over word. `auto`: that on a phone, and side by side on wider screens, for a bar that moves to the top there. */
  layout?: 'stacked' | 'auto'
}

export function GlassTabBar<T extends string>({ options, value, onValueChange, layout = 'stacked', tint = 0.34, blur = 3, className = '', ...aria }: GlassTabBarProps<T>) {
  return (
    <SegmentedControl<T> aria-label={aria['aria-label']} value={value} onValueChange={(next) => next !== null && onValueChange(next)} data-glass-host="" data-layout={layout} className={`glass-bar glass-tab-bar ${className}`}>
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
