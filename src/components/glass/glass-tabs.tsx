'use client'

import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import type { ReactNode } from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'
import { GlassLens } from './glass-lens'
import { glassTheme } from './theme'
import './glass.css'

// GlassTabs: a few choices side by side on a bar of clear glass, with a drop of glass that carries
// the selection. The bar turns dark over a dark part of the page and light over a light one.
// Behaviour (one tab stop, arrow keys) is UI SDK's segmented control. To move between the
// sections of an app, with icons, use GlassTabBar (glass-tab-bar.tsx).

export type GlassTab<T extends string> = { value: T; label: string; icon?: ReactNode }

export type GlassTabsProps<T extends string> = {
  options: readonly GlassTab<T>[]
  /** `null`: none of them. */
  value: T | null
  onValueChange: (value: T) => void
  'aria-label': string
  tint?: number
  blur?: number
  className?: string
}

/** The kit's bar: clear, a little frosted, bent in a narrow band at the rim. Shared by every glass bar and button on a screen. */
export const BAR_OPTICS: GlassOptics = {
  saturation: 1.25,
  frostMix: 0.9,
  bendDepth: 1.1,
  dispersion: 0.22,
  rim: 1.35,
  reflection: 0.25,
  inner: 0.6,
  shadowSoftness: 1.3,
  // Read each time, so it follows the theme.
  dark: { get tintColor() { return glassTheme.dark } },
}

export function GlassTabs<T extends string>({ options, value, onValueChange, tint = 0.34, blur = 3, className = '', ...aria }: GlassTabsProps<T>) {
  return (
    <SegmentedControl<T> aria-label={aria['aria-label']} value={value} onValueChange={(next) => next !== null && onValueChange(next)} data-glass-host="" className={`glass-bar ${className}`}>
      <GlassLayer swell={false} adaptive tint={tint} blur={blur} optics={BAR_OPTICS} />
      {value !== null && <GlassLens value={value} />}
      {options.map((o) => (
        <SegmentedControlItem key={o.value} value={o.value} className="glass-bar-item">
          {o.value === value && <span aria-hidden data-glass-highlight="" className="glass-bar-pill" />}
          {o.icon && <span className="glass-bar-icon">{o.icon}</span>}
          <span className="glass-bar-label">{o.label}</span>
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
