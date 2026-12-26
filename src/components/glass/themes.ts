'use client'

import { useSyncExternalStore } from 'react'

import { CLEAR_GLASS, setGlassTheme, type GlassTheme } from './theme'

// A theme is six settings: brand colour, clarity, dark glass, roundness, bounce and font. Change them here and
// every component follows. (The rest of the palette is in themes.css.) For a second theme, add its name to
// `Look`, its settings to `THEMES`, and its colours to themes.css under `:root[data-look=<name>]`.

export type Look = 'clear'
export type Mode = 'auto' | 'light' | 'dark'
type Theme = {
  name: string
  /** Light, then dark. */
  brand: [string, string]
  /** How see-through the glass is: a tint and how much it covers, for light and for dark. `null`: clear. */
  clarity: [{ tint: string; cover: number }, { tint: string; cover: number }] | null
  /** Dark glass, for bars and buttons. Nearly black, with a little of the brand's hue. */
  dark: string
  /** Corners (px): pills, and larger pieces. */
  round: { pill: number; large: number }
  bounce: number
  /** A family that is loaded: see the imports in glass-app.tsx. */
  font: string
  /** Text and rails of switches and sliders, which take plain colours. Light, then dark. */
  tones: [Tones, Tones]
}
type Tones = { ink: string; rail: string }

export const THEMES: Record<Look, Theme> = {
  clear: {
    name: 'Clear',
    brand: ['#1d4fd7', '#2450c4'],
    clarity: null,
    dark: '#10131c',
    round: { pill: 999, large: 32 },
    bounce: 1,
    font: "'Hanken Grotesk Variable'",
    tones: [
      { ink: '#10204a', rail: '#cfe0ea' },
      { ink: '#9db8ff', rail: '#2a3658' },
    ],
  },
}

type State = { look: Look; mode: Mode; dark: boolean }
/** What a server renders, and the first render in a browser that takes over from it. */
const FIRST: State = { look: 'clear', mode: 'auto', dark: false }
let now = FIRST
let started = false
const listeners = new Set<() => void>()
const system = () => matchMedia('(prefers-color-scheme: dark)')

// Light or dark is written both ways, data-theme and class="dark", so shadcn components and Tailwind's
// `dark:` follow. It is read both ways too: next-themes or a switch of your own may set either.
function apply() {
  const root = document.documentElement
  const t = THEMES[now.look]
  const n = now.dark ? 1 : 0
  root.dataset.look = now.look
  root.dataset.theme = now.dark ? 'dark' : 'light'
  root.classList.toggle('dark', now.dark)
  root.style.setProperty('--brand', t.brand[n])
  root.style.setProperty('--font', t.font)
  root.style.setProperty('--pill', `${t.round.pill}px`)
  root.style.setProperty('--large', `${t.round.large}px`)
  const c = t.clarity?.[n]
  const glass: GlassTheme = c
    ? { tint: c.tint, cover: c.cover, frost: 5, bounce: t.bounce, corner: t.round.pill + 4, dark: t.dark }
    : { ...CLEAR_GLASS, bounce: t.bounce, dark: t.dark }
  setGlassTheme(glass)
}
const turn = (dark: boolean) => {
  if (dark === now.dark) return
  now = { ...now, dark }
  apply()
  listeners.forEach((f) => f())
}

/** Called by <GlassApp> before anything measures itself. Later calls only change the theme asked for. */
export function startTheme(patch: { look?: Look; mode?: Mode } = {}) {
  const root = document.documentElement
  if (!started) {
    started = true
    const set = root.dataset.theme ?? (root.classList.contains('dark') ? 'dark' : null)
    if (!set) root.dataset.auto = '1'
    now = { ...now, ...patch, dark: set ? set === 'dark' : system().matches }
    new MutationObserver((list) => {
      for (const m of list) turn(m.attributeName === 'class' ? root.classList.contains('dark') : root.dataset.theme === 'dark')
    }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    system().addEventListener('change', (e) => root.dataset.auto && turn(e.matches))
  }
  setTheme(patch)
}

export function setTheme(patch: { look?: Look; mode?: Mode }) {
  now = { ...now, ...patch }
  if (patch.mode) {
    if (patch.mode === 'auto') document.documentElement.dataset.auto = '1'
    else delete document.documentElement.dataset.auto
    now.dark = patch.mode === 'auto' ? system().matches : patch.mode === 'dark'
  }
  apply()
  listeners.forEach((f) => f())
}

export function useTheme() {
  const t = useSyncExternalStore((f) => (listeners.add(f), () => void listeners.delete(f)), () => now, () => FIRST)
  return { ...t, tones: THEMES[t.look].tones[t.dark ? 1 : 0] }
}
