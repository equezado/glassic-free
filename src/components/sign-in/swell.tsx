'use client'

import { useEffect, useRef } from 'react'

/** One hill of water: its colour (a CSS variable), how high it stands (0 to 1), how it rolls, and how much higher its right side is. */
export type Hill = { color: string; at: number; tall: number; long: number; pace: number; lean?: number }

/** Water behind a whole screen. It rolls in and comes to rest; `stir` moves it again, `busy` keeps it moving, `flood` fills the screen with the front hill. */
export function Swell({ hills, stir = 0, busy = false, flood = false, sky }: { hills: Hill[]; stir?: unknown; busy?: boolean; flood?: boolean; sky: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const live = useRef({ hills, busy, flood, sky })
  live.current = { hills, busy, flood, sky }
  const poke = useRef<(energy?: number) => void>(() => {})
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let clock = 0
    /** 1 as it rolls in, down to 0 at rest. */
    let energy = 1
    let rise = still.matches ? 1 : 0
    let fill = 0
    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const W = Math.round(w * dpr)
      const H = Math.round(h * dpr)
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W
        canvas.height = H
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const css = getComputedStyle(canvas)
      const c = (n: string) => css.getPropertyValue(n).trim()
      ctx.fillStyle = c(live.current.sky)
      ctx.fillRect(0, 0, w, h)
      const n = live.current.hills.length
      live.current.hills.forEach((hill, i) => {
        const front = i === n - 1
        const up = 1 - (1 - rise) ** 3
        const base = h * (1 - hill.at * up) - (front ? fill * h * 1.2 : 0)
        ctx.beginPath()
        ctx.moveTo(-2, h + 2)
        for (let j = 0; j <= 60; j++) {
          const x = (j / 60) * (w + 4) - 2
          const u = x / Math.max(620, w) / hill.long
          const roll = Math.sin(u * 6.28 + clock * hill.pace + i * 1.9) + 0.45 * Math.sin(u * 13.7 - clock * hill.pace * 0.7 + i)
          ctx.lineTo(x, base - (roll * hill.tall * (0.75 + 0.25 * energy) + (x / w - 0.5) * (hill.lean ?? 0) * up) * h)
        }
        ctx.lineTo(w + 2, h + 2)
        ctx.fillStyle = c(hill.color)
        ctx.fill()
      })
      for (const el of canvas.parentElement?.querySelectorAll('[data-glass-host]') ?? []) el.dispatchEvent(new Event('glass-page'))
    }
    const tick = (t: number) => {
      raf = 0
      const dt = last ? Math.min((t - last) / 1000, 1 / 30) : 1 / 60
      last = t
      const { busy, flood } = live.current
      if (still.matches) {
        rise = 1
        energy = 0
        fill = flood ? 1 : 0
      } else {
        rise = Math.min(1, rise + dt / 1.1)
        energy += ((busy ? 1 : 0) - energy) * (1 - Math.exp(-dt * (busy ? 5 : 0.9)))
        clock += dt * energy
        fill = flood ? Math.min(1, fill + dt / 0.6) : Math.max(0, fill - dt / 0.5)
      }
      draw()
      if (energy > 0.02 || rise < 1 || (flood ? fill < 1 : fill > 0)) raf = requestAnimationFrame(tick)
      else last = 0
    }
    poke.current = (more = 0) => {
      if (!still.matches) energy = Math.max(energy, more)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(() => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      poke.current()
    })
    ro.observe(canvas)
    const mo = new MutationObserver(() => poke.current())
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
    }
  }, [])
  const first = useRef(true)
  useEffect(() => {
    poke.current(first.current ? 0 : 0.8)
    first.current = false
  }, [stir])
  useEffect(() => poke.current(), [busy, flood, sky])
  return <canvas ref={ref} className="swell" aria-hidden />
}
