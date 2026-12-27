'use client'

import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { useContext, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'

import { GlassGroupContext, GlassLayer, GlassSwap } from './glass-layer'
import { BAR_OPTICS } from './glass-tabs'
import './glass.css'

// GlassButton, GlassButtonGroup and GlassInput: the kit's plain controls. One material with the
// tab bar (BAR_OPTICS), and light or dark with what is behind them. `solid` is glass filled with
// ink: the one main action of a screen. The group is a toolbar (one tab stop, arrow keys move in
// it) in a single body of glass; it is UI SDK's.

/** The glass of a button. Whatever looks like one wears it: a group of them, and the button of a GlassMenu. */
export const BUTTON_GLASS = { tint: 0.34, blur: 3, optics: BAR_OPTICS }

type ButtonProps = { solid?: boolean; icon?: ReactNode; children?: ReactNode; /** How much of the page its glass covers, 0 to 1. */ tint?: number } & ButtonHTMLAttributes<HTMLButtonElement>

export function GlassButton({ solid = false, icon, children, tint = BUTTON_GLASS.tint, className = '', ...rest }: ButtonProps) {
  return (
    <button type="button" data-glass-host="" data-solid={solid || undefined} className={`glass-button ${className}`} {...rest}>
      {solid ? <GlassLayer material="tinted" /> : <GlassLayer adaptive {...BUTTON_GLASS} tint={tint} />}
      {icon && <GlassSwap>{icon}</GlassSwap>}
      {children && <GlassSwap>{children}</GlassSwap>}
    </button>
  )
}

export function GlassButtonGroup({ children, className = '', ...aria }: { children: ReactNode; className?: string; 'aria-label': string }) {
  const lent = useContext(GlassGroupContext)
  return (
    <Toolbar data-glass-host="" className={`glass-group ${className}`} {...aria}>
      {lent ?? <GlassLayer adaptive {...BUTTON_GLASS} />}
      {children}
    </Toolbar>
  )
}

export function GlassButtonGroupItem({ icon, children, className = '', ...rest }: Omit<ButtonProps, 'solid' | 'tint'>) {
  return (
    <ToolbarButton className={`glass-group-item ${className}`} {...rest}>
      {icon && <GlassSwap>{icon}</GlassSwap>}
      <GlassSwap>{children}</GlassSwap>
    </ToolbarButton>
  )
}

export function GlassInput({ icon, className = '', ...rest }: { icon?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label data-glass-host="" className={`glass-input ${className}`}>
      <GlassLayer swell={false} pull={false} adaptive tint={0.42} blur={4} optics={BAR_OPTICS} />
      {icon}
      <input {...rest} />
    </label>
  )
}
