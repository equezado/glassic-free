'use client'

import { Radio, RadioGroup as RadioGroupControl } from '@ui-sdk/react/radio'
import { createContext, useContext, useId, useRef, type ReactNode } from 'react'

import { useGlassCap } from './Checkbox'
import { focusRing, useSyncedState, type Theme } from './shared'

// One choice out of a list: a Checkbox's round cap of glass, with a dot under it instead of a tick.
// Behaviour (roles, one tab stop, arrow keys, the hidden inputs a form reads) comes from UI SDK's
// radio. Needs @ui-sdk/core and @ui-sdk/react.

export type RadioGroupProps<T extends string = string> = {
  /** RadioGroupItems, and anything between them. */
  children: ReactNode
  /** The chosen one. `null`: none yet. Leave it out and the group keeps track itself. */
  value?: T | null
  /** What is chosen at first, when `value` is left out. */
  defaultValue?: T | null
  onValueChange?: (value: T) => void
  /** What is being chosen, for screen readers. Or give `aria-labelledby` the id of a heading. */
  'aria-label'?: string
  'aria-labelledby'?: string
  theme?: Theme
  /** Colour of the chosen disc: a hex, rgb() or named colour, not a CSS variable. Default: a blue that white reads on. */
  color?: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  /** A form can't be sent until one is chosen. */
  required?: boolean
  /** Submits the chosen value with the form around it under this name. */
  name?: string
  /** Lens swell while pressed. */
  swell?: number
  /** Replaces the usual layout, a column: `flex gap-6` for a row. */
  className?: string
}

export type RadioGroupItemProps = {
  value: string
  label?: string
  description?: string
  /** Its name for screen readers, when it has no `label`. */
  'aria-label'?: string
  /** This one can't be chosen. */
  disabled?: boolean
}

const discSizes = { sm: 18, md: 22, lg: 28 }
/** The dot, as a part of the disc. */
const DOT = 0.46

type Group = { value: string | null; color: string; disc: number; swell: number; disabled: boolean }
const GroupContext = createContext<Group | null>(null)

export function RadioGroup<T extends string = string>({
  children,
  value,
  defaultValue = null,
  onValueChange,
  theme,
  color = '#1d4fd7',
  size = 'md',
  disabled = false,
  required,
  name,
  swell = 1.18,
  className = 'grid justify-items-start gap-4',
  ...aria
}: RadioGroupProps<T>) {
  const [chosen, setChosen] = useSyncedState<T | null>(value === undefined ? defaultValue : value, (next) => next !== null && onValueChange?.(next))
  return (
    <GroupContext.Provider value={{ value: chosen, color, disc: discSizes[size], swell, disabled }}>
      <RadioGroupControl<T>
        {...aria}
        data-theme={theme}
        value={chosen}
        onValueChange={setChosen}
        disabled={disabled}
        required={required}
        name={name}
        className={className}
      >
        {children}
      </RadioGroupControl>
    </GroupContext.Provider>
  )
}

export function RadioGroupItem({ value, label, description, disabled = false, ...aria }: RadioGroupItemProps) {
  const group = useContext(GroupContext)
  if (!group) throw new Error('RadioGroupItem stands in a RadioGroup')
  const id = useId()
  const { disc, color, swell } = group
  const off = disabled || group.disabled
  const pressedRef = useRef(false)
  const canvas = useGlassCap({
    box: disc,
    radius: 50,
    on: group.value === value,
    pressed: () => pressedRef.current,
    swell,
    color,
    drawMark(ctx, progress, cx, cy, d) {
      // The dot grows out of the middle as the colour arrives.
      ctx.beginPath()
      ctx.arc(cx, cy, (d * DOT * progress) / 2, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.fill()
    },
  })

  return (
    <div className={`inline-flex items-start gap-3 ${off ? 'opacity-45' : ''}`}>
      <Radio
        id={id}
        value={value}
        disabled={disabled}
        aria-label={aria['aria-label']}
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-describedby={description ? `${id}-description` : undefined}
        onPointerDown={() => (pressedRef.current = !off)}
        onPointerUp={() => (pressedRef.current = false)}
        onPointerLeave={() => (pressedRef.current = false)}
        onPointerCancel={() => (pressedRef.current = false)}
        className={`relative shrink-0 rounded-full ${off ? 'cursor-not-allowed' : 'cursor-pointer'} ${focusRing}`}
        style={{ width: disc, height: disc }}
      >
        {canvas}
      </Radio>
      {label && (
        <label htmlFor={id} className={`relative flex flex-col justify-center select-none ${off ? 'cursor-not-allowed' : 'cursor-pointer'}`} style={{ minHeight: disc }}>
          <span id={`${id}-label`} className="text-[17px] leading-6 font-medium text-inherit">{label}</span>
          {description && <span id={`${id}-description`} className="text-[14px] opacity-80">{description}</span>}
        </label>
      )}
    </div>
  )
}

export default RadioGroup
