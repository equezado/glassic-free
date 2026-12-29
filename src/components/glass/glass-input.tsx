'use client'

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type InputHTMLAttributes, type PointerEvent, type ReactNode, type Ref } from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'
import { BAR_OPTICS } from './glass-tabs'
import './glass.css'
import './glass-input.css'

// GlassInput: one line of text in a body of glass.
//
//   ( Search recipes            )        empty: one body
//   ( lemon tart|          ) (×)         typed in: its clear button pinches off the end (`clearable`)
//   ( mara@exam                 )        wrong: its edge turns red, it shakes, and what is wrong
//     ! It needs an @ and a domain       stands under it
//
//   <GlassInput label="Email" type="email" required />
//
// In a form it needs no code of yours: when the browser finds it wrong as the form is sent, the
// browser's own words show under it, in the reader's language, and go once it is right. Words of
// your own go in `error`. Everything else is the browser's own input: `value`, `onChange`, `name`,
// `ref` and the rest go to it. Needs no package besides React.

export type GlassInputProps = {
  /** Stands before the text: an icon, or words such as `https://`. */
  icon?: ReactNode
  /** Stands after the text: a unit, such as `km`. Not part of the value. */
  end?: ReactNode
  /** Its name, above the glass. Without one, give it an `aria-label`. */
  label?: ReactNode
  /** A line of help under the glass. */
  description?: ReactNode
  /** What is wrong with it, in your words. It stands under the glass. */
  error?: ReactNode
  /** Shake once when something is wrong, and again each time the form is sent with it. Default `true`. */
  shake?: boolean
  /** While there is text, a drop of glass at its end empties it. Default: only for `type="search"`. */
  clearable?: boolean
  /** The clear button's name for screen readers. */
  clearLabel?: string
  /** The name of the button that shows a password as text. It comes once something is typed. `null`: no such button. */
  revealLabel?: string | null
  /** How much of the page its glass covers, 0 to 1. */
  tint?: number
  /** On the outermost element: set the width here. */
  className?: string
  ref?: Ref<HTMLInputElement>
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>

/** The shake: a swing to the side that dies away, `far` px at first, `times` there and back, in `ms`. */
const SHAKE = { far: 7, times: 3, ms: 420 }
const swing = Array.from({ length: 29 }, (_, i) => {
  const t = i / 28
  return { translate: `${(SHAKE.far * Math.sin(2 * Math.PI * SHAKE.times * t) * (1 - t) ** 2).toFixed(2)}px` }
})

const line = (light: string, dark: string): GlassOptics => ({ ...BAR_OPTICS, outlineColor: light, outlineAlpha: 1, outlineWidth: 2, dark: { get tintColor() { return BAR_OPTICS.dark?.tintColor }, outlineColor: dark, outlineAlpha: 1 } })
/** The edge says where the caret is, and what is wrong. The glass draws it, so it runs around the drop as well. */
const FOCUSED = line('var(--brand,#1d4fd7)', '#ffffff')
const WRONG = line('#b93517', '#ffab95')

const Cross = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6.5 6.5l11 11m0-11-11 11" /></svg>
const Eye = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12Z" /><circle cx="12" cy="12" r="2.9" /><path className="glass-input-slash" pathLength="1" d="M4 4l16 16" />
  </svg>
)
const Mark = () => <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M12 7v6m0 3.8v.1" fill="none" stroke="var(--on-wrong)" strokeWidth="2.4" strokeLinecap="round" /></svg>

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect
const says = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== ''

export function GlassInput({
  icon, end, label, description, error, type = 'text', clearable = type === 'search', clearLabel = 'Clear', shake = true, revealLabel = 'Show password', tint = 0.5, className = '',
  id, value, defaultValue, disabled, readOnly, ref, onInput, onInvalid, onFocus, onBlur, 'aria-invalid': marked, 'aria-describedby': describedBy, ...rest
}: GlassInputProps) {
  const own = useId()
  const name = id ?? own
  const input = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLDivElement>(null)

  const [typed, setTyped] = useState(() => says(defaultValue as ReactNode))
  const filled = value === undefined ? typed : String(value ?? '') !== ''
  const [shown, setShown] = useState(false)
  const [focused, setFocused] = useState(false)
  // What the browser found wrong with it when the form was sent.
  const [found, setFound] = useState('')
  const wrong = says(error) ? error : found
  const open = says(wrong)
  const invalid = open || (!!marked && marked !== 'false')
  // The last message stays until the room for it has closed.
  const kept = useRef<ReactNode>(null)
  if (open) kept.current = wrong
  const jolt = useShake(field, invalid, shake)
  useLineHeight(field)

  useBeforePaint(() => {
    const el = input.current!
    // The browser may have filled it in before React came.
    setTyped(el.value !== '')
    const reset = () => queueMicrotask(() => {
      setTyped(el.value !== '')
      setFound('')
    })
    const form = el.form
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [])
  // A new value from outside can put it right too.
  useEffect(() => {
    if (found) setFound(input.current!.validity.valid ? '' : input.current!.validationMessage)
  }, [value, found])

  const failed = (e: FormEvent<HTMLInputElement>) => {
    onInvalid?.(e)
    if (e.defaultPrevented) return
    // Its message goes under the glass, not in the browser's bubble. The bubble would also have taken
    // the caret to the first field that is wrong.
    e.preventDefault()
    const el = e.currentTarget
    setFound(el.validationMessage)
    jolt()
    const first = el.form && [...el.form.elements].find((c) => c instanceof HTMLElement && 'validity' in c && 'willValidate' in c && c.willValidate && !(c.validity as ValidityState).valid)
    if (!first || first === el) el.focus()
  }
  const clear = () => {
    const el = input.current!
    // As if it had been typed: React and the form both hear of it.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, '')
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.focus()
  }
  // A press anywhere on the glass goes to the text.
  const press = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || (e.target as Element).closest('input,button,a')) return
    e.preventDefault()
    input.current!.focus()
  }

  const clears = clearable && filled && !disabled && !readOnly
  const reveals = type === 'password' && revealLabel !== null
  const optics = invalid ? WRONG : focused ? FOCUSED : BAR_OPTICS
  const about = [describedBy, open && `${name}-wrong`, says(description) && `${name}-about`].filter(Boolean).join(' ')

  return (
    <div ref={field} className={`glass-field ${className}`} data-disabled={disabled || undefined}>
      {says(label) && <label htmlFor={name}>{label}</label>}
      <div data-glass-host="" className="glass-input" onPointerDown={press} data-clears={clears || undefined} data-typed={filled || undefined} data-invalid={invalid || undefined}>
        <GlassLayer swell={false} pull={false} adaptive tint={tint} blur={5} optics={optics} droplet={!clearable ? 'none' : clears ? 'apart' : 'merged'} />
        {icon}
        <input
          {...rest} ref={useBoth(input, ref)} id={name} type={reveals && shown ? 'text' : type} disabled={disabled} readOnly={readOnly}
          {...(value === undefined ? { defaultValue } : { value })}
          aria-invalid={invalid || undefined} aria-describedby={about || undefined}
          onInvalid={failed}
          onInput={(e) => {
            setTyped(e.currentTarget.value !== '')
            if (found) setFound(e.currentTarget.validity.valid ? '' : e.currentTarget.validationMessage)
            onInput?.(e)
          }}
          onFocus={(e) => { setFocused(true); onFocus?.(e) }}
          onBlur={(e) => { setFocused(false); onBlur?.(e) }}
        />
        {says(end) && <span className="glass-input-end">{end}</span>}
        {reveals && <button type="button" className="glass-input-eye" aria-label={revealLabel!} aria-pressed={shown} disabled={disabled} inert={!filled} onClick={() => setShown(!shown)}><Eye /></button>}
        {clearable && <span aria-hidden className="glass-input-room" />}
        {clearable && <button type="button" data-glass-drop="" className="glass-input-clear" aria-label={clearLabel} inert={!clears} onClick={clear}><Cross /></button>}
      </div>
      <div className="glass-field-wrong" data-open={open || undefined} aria-live="polite">
        <div id={`${name}-wrong`}>{says(kept.current) && <><Mark /><span>{kept.current}</span></>}</div>
      </div>
      {says(description) && <div id={`${name}-about`} className="glass-field-about">{description}</div>}
    </div>
  )
}

/** Shakes the field as it turns wrong, and each time its form is sent while it still is. Returns the shake. */
function useShake(field: { current: HTMLDivElement | null }, invalid: boolean, on: boolean) {
  const running = useRef<Animation | null>(null)
  const jolt = () => {
    if (!on || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // A form that is sent says so more than once: that is one shake.
    if (running.current?.playState === 'running' && Number(running.current.currentTime ?? 0) < 120) return
    running.current?.cancel()
    running.current = field.current!.animate(swing, SHAKE.ms)
  }
  const latest = useRef(jolt)
  const wrong = useRef(invalid)
  useBeforePaint(() => {
    latest.current = jolt
    if (invalid && !wrong.current) jolt()
    wrong.current = invalid
  })
  useEffect(() => {
    // For checks of your own: by the next frame they have said what they found.
    const sent = () => requestAnimationFrame(() => wrong.current && latest.current())
    const form = field.current!.querySelector('input')!.form
    form?.addEventListener('submit', sent)
    return () => form?.removeEventListener('submit', sent)
  }, [field])
  return jolt
}

/** The height of the glass is the page's own to set. The drop and the room for it are cut to it. */
function useLineHeight(field: { current: HTMLDivElement | null }) {
  useBeforePaint(() => {
    const glass = field.current!.querySelector<HTMLElement>('.glass-input')!
    const measure = () => glass.style.setProperty('--one', `${glass.offsetHeight}px`)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(glass)
    return () => ro.disconnect()
  }, [field])
}

/** Our ref and the caller's, in one that stays the same from render to render. */
function useBoth(mine: { current: HTMLInputElement | null }, theirs?: Ref<HTMLInputElement>) {
  return useMemo(() => (el: HTMLInputElement | null) => {
    mine.current = el
    if (typeof theirs === 'function') {
      const done = theirs(el)
      return () => {
        mine.current = null
        if (typeof done === 'function') done()
        else theirs(null)
      }
    }
    if (theirs) theirs.current = el
    return () => {
      mine.current = null
      if (theirs) theirs.current = null
    }
  }, [mine, theirs])
}
