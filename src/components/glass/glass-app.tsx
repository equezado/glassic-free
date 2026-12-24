'use client'

import '@fontsource-variable/hanken-grotesk/index.css'
import { useInsertionEffect, type ReactNode } from 'react'

import { startTheme, type Look, type Mode } from './themes'
import './glass.css'
import './themes.css'

// GlassApp: what every screen sits in. It loads the font and the palette, starts the theme, and
// scopes the screens' styles, so nothing outside it changes but the page's own colour and font.

export function GlassApp({ look, mode, className = '', children }: { look?: Look; /** Without it: what the page says, or else the device. */ mode?: Mode; className?: string; children: ReactNode }) {
  // Before the layout effects of everything inside, where glass first looks at its colours.
  useInsertionEffect(() => startTheme({ ...(look && { look }), ...(mode && { mode }) }), [look, mode])
  return <div className={`glass-app ${className}`}>{children}</div>
}
