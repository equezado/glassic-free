// What a theme may change in the glass itself. Read on every frame, so a change shows at once
// (`setGlassTheme` has every glass look again). Colours of the page are CSS's; see themes.css and themes.ts.

export type GlassTheme = {
  /** The glass's own colour and how much it covers what is behind it, 0 to 1. `null`: white or black, with the page. */
  tint: string | null
  cover: number
  /** Frost added to every glass (px). */
  frost: number
  /** How much of each spring's overshoot is kept: 1 is all of it, 0 none. */
  bounce: number
  /** The sharpest a pill may get (px): 999 leaves pills round. */
  corner: number
  /** Glass that is dark because the page or what is behind it is: bars and buttons. */
  dark: string
}

export const CLEAR_GLASS: GlassTheme = { tint: null, cover: 0, frost: 0, bounce: 1, corner: 999, dark: '#10131c' }
export const glassTheme: GlassTheme = { ...CLEAR_GLASS }

export function setGlassTheme(next: GlassTheme) {
  Object.assign(glassTheme, next)
  // The engine watches this attribute: writing it, even unchanged, has every colour and size read again.
  const root = document.documentElement
  root.setAttribute('data-theme', root.getAttribute('data-theme') ?? 'light')
}
/** A spring's damping under the theme's bounce. Springs without overshoot stay as they are. */
export const damped = (zeta: number) => (zeta < 1 ? 1 - (1 - zeta) * glassTheme.bounce : zeta)
