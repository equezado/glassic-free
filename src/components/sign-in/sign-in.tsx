'use client'

import { AppleIcon, FingerPrintIcon, GoogleIcon } from '@hugeicons/core-free-icons'
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { GlassButton } from '../glass/glass-button'
import { GlassCard } from '../glass/glass-card'
import { getGlassEngine, stepSpring } from '../glass/engine'
import { GlassTabBar } from '../glass/glass-tab-bar'
import { Icon } from './icon'
import { Swell, type Hill } from './swell'
import './sign-in.css'

const HILLS: Hill[] = [
  { color: '--dawn-1', at: 0.6, tall: 0.05, long: 0.9, pace: 0.5, lean: 0.42 },
  { color: '--dawn-2', at: 0.44, tall: 0.055, long: 0.7, pace: -0.65, lean: 0.3 },
  { color: '--dawn-3', at: 0.29, tall: 0.045, long: 1.1, pace: 0.8, lean: 0.14 },
  { color: '--dawn-4', at: 0.16, tall: 0.03, long: 0.8, pace: -1 },
]
type Step = 'start' | 'code'

/** The way in. Nothing typed here leaves the page: it is a sample. */
export function SignIn({ product, onDone }: { product: string; onDone: (name?: string) => void }) {
  const [way, setWay] = useState<'in' | 'up'>('in')
  const [step, setStep] = useState<Step>('start')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [wrong, setWrong] = useState<{ at: 'name' | 'email' | 'code'; say: string } | null>(null)
  const [busy, setBusy] = useState('')
  const [flood, setFlood] = useState(false)
  const [code, setCode] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const wait = (what: string, ms: number, then: () => void) => {
    setBusy(what)
    timer.current = window.setTimeout(() => {
      setBusy('')
      then()
    }, ms)
  }
  const enter = () => {
    setFlood(true)
    timer.current = window.setTimeout(() => onDone(way === 'up' ? name.trim() || undefined : undefined), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 640)
  }
  const send = (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    if (way === 'up' && !name.trim()) return setWrong({ at: 'name', say: 'Tell us your name first.' })
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setWrong({ at: 'email', say: email ? 'That email address looks incomplete.' : 'Enter your email address.' })
    setWrong(null)
    wait('email', 900, () => {
      setCode('')
      setStep('code')
    })
  }
  const check = (v: string) => {
    setCode(v)
    setWrong(null)
    if (v.length < 6) return
    wait('code', 900, () => {
      if (v === '000000') {
        setCode('')
        setWrong({ at: 'code', say: 'That code is not right. Try another one.' })
      } else enter()
    })
  }
  useEffect(() => {
    if (wrong) document.getElementById(`in-${wrong.at}`)?.focus()
  }, [wrong])
  return (
    <section className="sign-in" aria-label="Sign in">
      <Swell sky="--dawn" hills={HILLS} stir={`${way}${step}${wrong?.say ?? ''}`} busy={!!busy} flood={flood} />
      <b className="mark">{product}</b>
      <h1>{step === 'code' ? 'Check your email' : way === 'in' ? 'Welcome back' : 'Open an account'}</h1>
      <GlassCard className="sign-card rounded-(--large)" tint={0.7} blur={9} data-off={flood || undefined}>
        <Grow>
          {step === 'start' ? (
            <form onSubmit={send} noValidate>
              <GlassTabBar aria-label="Sign in or open an account" className="wide-tabs" options={[{ value: 'in', label: 'Sign in' }, { value: 'up', label: 'New account' }]} value={way} onValueChange={(v) => { setWay(v); setWrong(null) }} />
              {way === 'up' && <Field id="in-name" label="Name" autoComplete="name" value={name} onChange={setName} wrong={wrong?.at === 'name' ? wrong.say : ''} />}
              <Field id="in-email" label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} wrong={wrong?.at === 'email' ? wrong.say : ''} />
              <GlassButton solid type="submit" aria-busy={busy === 'email'} className="wide">{busy === 'email' ? 'Sending a code' : 'Email me a code'}</GlassButton>
              <div className="ways">
                <button type="button" onClick={() => !busy && wait('key', 1200, enter)} aria-busy={busy === 'key'}><Icon of={FingerPrintIcon} />{busy === 'key' ? 'Waiting for your passkey' : 'Use a passkey'}</button>
                <button type="button" onClick={() => !busy && wait('apple', 900, enter)} aria-busy={busy === 'apple'}><Icon of={AppleIcon} />Apple</button>
                <button type="button" onClick={() => !busy && wait('google', 900, enter)} aria-busy={busy === 'google'}><Icon of={GoogleIcon} />Google</button>
              </div>
              <p className="tiny">This is a sample. Any address works, and nothing you type leaves this page.</p>
            </form>
          ) : (
            <div className="code-step">
              <p>Type the six digits we sent to <b>{email}</b>.</p>
              <label className="code" data-wrong={wrong?.at === 'code' || undefined} aria-busy={busy === 'code'}>
                <span className="sr-only">Six digit code</span>
                <input id="in-code" autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} readOnly={!!busy || flood} onChange={(e) => check(e.target.value.replace(/\D/g, ''))} aria-describedby="code-say" />
                {Array.from({ length: 6 }, (_, i) => <i key={i} aria-hidden data-on={code.length === i || undefined}>{code[i] && <span>{code[i]}</span>}</i>)}
              </label>
              <p id="code-say" role="status" className="say" data-bad={!!wrong || undefined}>{wrong?.say ?? (busy ? 'Checking' : 'In this sample any code opens the app, except 000000.')}</p>
              <button type="button" className="plain" onClick={() => { clearTimeout(timer.current); setBusy(''); setWrong(null); setStep('start') }}>Use another way</button>
            </div>
          )}
        </Grow>
      </GlassCard>
    </section>
  )
}

function Field({ id, label, wrong, onChange, ...rest }: { id: string; label: string; wrong: string; value: string; onChange: (v: string) => void; type?: string; autoComplete: string }) {
  return (
    <label className="field" data-wrong={!!wrong || undefined}>
      {label}
      <input id={id} {...rest} onChange={(e) => onChange(e.target.value)} aria-invalid={!!wrong} aria-describedby={wrong ? `${id}-say` : undefined} />
      {wrong && <span id={`${id}-say`} role="alert">{wrong}</span>}
    </label>
  )
}

/** The card's height follows what is in it on a spring, and its glass with it. */
function Grow({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const box = outer.current!
    const engine = getGlassEngine()
    if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const host = box.closest('[data-glass-host]')
    const s = { x: inner.current!.offsetHeight, v: 0 }
    let goal = s.x
    let stop = () => {}
    const ro = new ResizeObserver(() => {
      const next = inner.current!.offsetHeight
      if (next === goal) return
      goal = next
      stop()
      stop = engine.drive((dt) => {
        const moving = stepSpring(s, goal, { omega: 15, zeta: 0.6 }, dt)
        box.style.height = moving ? `${s.x.toFixed(1)}px` : ''
        // Nothing below the card's own edge while it grows (the tabs' glass may reach out at the other three).
        box.style.clipPath = moving ? 'inset(-24px -24px -16px)' : ''
        host?.dispatchEvent(new Event('glass-measure'))
        return moving
      })
      box.style.height = `${s.x}px`
      engine.wake()
    })
    ro.observe(inner.current!)
    return () => {
      ro.disconnect()
      stop()
    }
  }, [])
  return <div ref={outer}><div ref={inner} className="grow">{children}</div></div>
}
