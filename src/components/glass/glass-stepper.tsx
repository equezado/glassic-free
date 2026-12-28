'use client'

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'

import { GlassLayer } from './glass-layer'
import { BAR_OPTICS } from './glass-tabs'
import './glass-stepper.css'

// GlassStepper: a number with a little less and a little more. Hold a side and it runs on, faster
// the longer it is held; the digits roll the way the number goes. Under the pointer it swells as a button does, and each
// side shows the round face of an icon button. For how many, how long, how warm.
//
//   <GlassStepper label="Guests" value={guests} min={1} max={12} onValueChange={setGuests} />
//   <GlassStepper label="Weight" value={kg} step={0.5} unit="kg" … />
//
// `flat` leaves out its own glass, for a stepper on a solid ground.

export type GlassStepperProps = {
  label: string
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** What is counted, after the number. */
  unit?: ReactNode
  /** How the number is read out, with its unit. */
  says?: string
  flat?: boolean
  /** How much of the page its glass covers, 0 to 1. */
  tint?: number
  className?: string
}

const Sign = ({ more }: { more?: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d={more ? 'M12 6v12M6 12h12' : 'M6 12h12'} /></svg>
)

/** A number whose digits roll to the next one. */
export function RollingNumber({ value }: { value: string }) {
  return (
    <span className="glass-roll">
      <span className="glass-unseen">{value}</span>
      {/* Counted from the right, so that the ones stay the ones when the tens come. */}
      {[...value].map((c, i) => (
        <span key={value.length - i} aria-hidden className={/\d/.test(c) ? 'glass-roll-digit' : undefined}>
          {/\d/.test(c) ? <span style={{ translate: `0 ${-10 * +c}%` }}>{'0123456789'.split('').map((d) => <i key={d}>{d}</i>)}</span> : c}
        </span>
      ))}
    </span>
  )
}

export function GlassStepper({ label, value, onValueChange, min = 0, max = 99, step = 1, unit, says, flat = false, tint = 0.34, className = '' }: GlassStepperProps) {
  const now = useRef({ value, onValueChange })
  now.current = { value, onValueChange }
  const timer = useRef(0)
  const held = useRef(false)
  const by = (n: number) => {
    const to = Math.min(max, Math.max(min, Math.round((now.current.value + n * step) / step) * step))
    if (to === now.current.value) return false
    now.current.value = to
    now.current.onValueChange(to)
    return true
  }
  const stop = () => clearTimeout(timer.current)
  const hold = (n: number) => {
    held.current = false
    let wait = 190
    const again = () => {
      held.current = true
      wait = Math.max(55, wait * 0.86)
      if (by(n)) timer.current = window.setTimeout(again, wait)
    }
    stop()
    timer.current = window.setTimeout(again, 420)
  }
  useEffect(() => stop, [])
  const keys = (e: KeyboardEvent) => {
    const n = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]
    if (!n) return
    e.preventDefault()
    e.stopPropagation()
    by(n)
  }
  const side = (n: 1 | -1) => (
    <button
      type="button" aria-label={n > 0 ? 'More' : 'Less'} disabled={n > 0 ? value >= max : value <= min}
      onPointerDown={(e) => e.button === 0 && hold(n)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
      onClick={() => {
        stop()
        // The click that ends a hold has already been counted.
        if (!held.current) by(n)
        held.current = false
      }}
    ><Sign more={n > 0} /></button>
  )
  return (
    <div role="group" aria-label={label} data-loupe-hold="" data-flat={flat || undefined} {...(!flat && { 'data-glass-host': '' })} className={`glass-stepper ${className}`} onKeyDown={keys}>
      {!flat && <GlassLayer surface pull={false} adaptive tint={tint} blur={3} optics={BAR_OPTICS} />}
      {side(-1)}
      <output aria-live="polite">{says && <span className="glass-unseen">{says}</span>}<span aria-hidden={says ? true : undefined}><RollingNumber value={`${+value.toFixed(2)}`} />{unit && <small>{unit}</small>}</span></output>
      {side(1)}
    </div>
  )
}
