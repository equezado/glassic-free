'use client'

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  type MenuProps,
  type MenuSubProps,
} from '@ui-sdk/react/menu'
import { Children, createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import { BUTTON_GLASS } from './glass-button'
import { GlassCard } from './glass-card'
import { GlassGroupContext } from './glass-layer'
import type { GlassTempo } from './engine'
import { GlassPopupAnchor, GlassPopupContext, GlassPopupSurface, SURFACE_CARD, useGlassPopup } from './glass-popup'

// GlassMenu — a menu its button grows into. The button's glass is the menu: pressed, its outline
// is thrown towards where the menu lies (below, above or beside it), swells into it, lands a
// little past it and settles; the label goes, and the items come into focus under the glass.
// Closing, it shrinks back into the button, and a close turned round half way carries on from
// where it is (GlassPopup with `opening: 'grow'`, `glass-popup.tsx`; the motion is MENU in `engine.ts`).
//
//   <GlassMenu>
//     <GlassMenuTrigger aria-label="More" className="w-13 px-0"><Ellipsis /></GlassMenuTrigger>
//     <GlassMenuContent align="end">
//       <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>
//       <GlassMenuCheckboxItem value="pinned" checked={pinned} onCheckedChange={setPinned}>Pinned</GlassMenuCheckboxItem>
//       <GlassMenuSeparator />
//       <GlassMenuSub>
//         <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
//         <GlassMenuSubContent>
//           <GlassMenuItem>Archive</GlassMenuItem>
//         </GlassMenuSubContent>
//       </GlassMenuSub>
//       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
//     </GlassMenuContent>
//   </GlassMenu>
//
// Out of a button group: wrap the group and the content, and put the trigger on one of its items
// with `asChild`. The whole group's glass then grows into the menu.
//
//   <GlassMenu>
//     <GlassButtonGroup>
//       <GlassMenuTrigger asChild>
//         <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
//       </GlassMenuTrigger>
//     </GlassButtonGroup>
//     <GlassMenuContent align="end">…</GlassMenuContent>
//   </GlassMenu>
//
// `opening="neck"`: the button stays, and the menu swells out of it, holding on by a neck of glass
// that thins and snaps; the items come in one after another, and closing plays it backwards
// (GlassPopup with `opening: 'stretch'`, the motion of GlassSelect). Everything else is the same.
//
//   <GlassMenu opening="neck">…</GlassMenu>
//
// `side` and `align` on the content say where the menu lies; the glass finds its own way there.
// Groups with a label, checkbox and radio items, shortcuts and submenus are parts of it.
// UI SDK owns the behaviour (keyboard, typeahead, focus, submenus, the top layer, positioning,
// ARIA); the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted list.

export type GlassMenuProps = MenuProps & {
  /**
   * How it opens. `grow` (default): the button itself grows into the menu, and is gone while it is open.
   * `neck`: the button stays, and the menu swells out of it on a neck of glass that thins and snaps.
   */
  opening?: 'grow' | 'neck'
  /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
}

export type GlassMenuTriggerProps = {
  children?: ReactNode
  /** Render the trigger on the single child element: a GlassButtonGroupItem, whose group's glass then grows into the menu. */
  asChild?: boolean
  className?: string
} & Omit<ComponentProps<typeof MenuTrigger>, 'children' | 'className' | 'render'>

export type GlassMenuContentProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof MenuContent>, 'children' | 'className' | 'render'>

export type GlassMenuItemProps = { className?: string } & Omit<ComponentProps<typeof MenuItem>, 'className' | 'render'>

export type GlassMenuCheckboxItemProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof MenuCheckboxItem>, 'children' | 'className' | 'render'>

export type GlassMenuRadioItemProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof MenuRadioItem>, 'children' | 'className' | 'render'>

export type GlassMenuSubTriggerProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof MenuSubTrigger>, 'children' | 'className' | 'render'>

/** One row of the menu: an action, a checkbox, a radio or the trigger of a submenu. */
const ROW =
  'relative flex h-11 cursor-pointer items-center gap-3 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0'
/** The surface's own words: the menu's, and a submenu's. */
const SURFACE = 'min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

const icon = { 'aria-hidden': true, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Whether this menu opens on a neck. */
const NeckContext = createContext(false)

export function GlassMenu({ children, opening = 'grow', tempo, ...options }: GlassMenuProps) {
  const neck = opening === 'neck'
  const popup = useGlassPopup({ opening: neck ? 'stretch' : 'grow', control: BUTTON_GLASS, tempo })
  return (
    <Menu {...options}>
      <NeckContext.Provider value={neck}>
        <GlassPopupContext.Provider value={popup}>
          <GlassGroupContext.Provider value={<GlassPopupAnchor popup={popup} />}>{children}</GlassGroupContext.Provider>
        </GlassPopupContext.Provider>
      </NeckContext.Provider>
    </Menu>
  )
}

/**
 * The button whose glass becomes the menu. Shut, it is a GlassButton: the same class, size, words and glass, so
 * give an icon the size it has in one. Round it for a single icon (`className="w-13 px-0"`, with an `aria-label`).
 * With `asChild`, an item of a GlassButtonGroup inside the GlassMenu: the group's glass is the one that grows.
 */
export function GlassMenuTrigger({ children, asChild = false, className = '', ...rest }: GlassMenuTriggerProps) {
  const popup = useContext(GlassPopupContext)
  if (asChild || !popup) return <MenuTrigger render={Children.only(children) as ReactElement} {...rest} />
  return (
    <MenuTrigger
      type="button"
      data-glass-host=""
      className={`glass-button shrink-0 ${className}`}
      {...rest}
    >
      {popup && <GlassPopupAnchor popup={popup} />}
      {/* One element: the label softens and goes as the glass leaves it, and is back as the glass lands. */}
      <span className="inline-flex items-center gap-[inherit]">{children}</span>
    </MenuTrigger>
  )
}

/** The menu's rows. On a neck they come in one after another, so each is told its place in the queue (`--glass-i`), whatever group it is in. */
function MenuRows({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const neck = useContext(NeckContext)
  useLayoutEffect(() => {
    if (neck) ref.current?.querySelectorAll<HTMLElement>('[role=menuitem],[data-glass-item]').forEach((row, i) => row.style.setProperty('--glass-i', String(i)))
  })
  return (
    <div ref={ref} data-glass-list="" className="flex flex-col">
      {children}
    </div>
  )
}

/**
 * The menu. `side` (default `bottom`) and `align` (default `start`) say where it lies against its button; it flips
 * when there is no room. On a neck it lies below or above its button only (`left` and `right` count as `bottom`),
 * centred on it and 12px away unless you say otherwise.
 */
export function GlassMenuContent({ children, className = '', side = 'bottom', align, sideOffset, ...rest }: GlassMenuContentProps) {
  const popup = useContext(GlassPopupContext)
  const neck = useContext(NeckContext)
  const place = neck && side !== 'top' ? 'bottom' : side
  return (
    <MenuContent data-glass-popup="" data-glass-skip="" side={place} align={align ?? (neck ? 'center' : 'start')} sideOffset={sideOffset ?? (neck ? 12 : 8)} className={`group/glass ${SURFACE} ${className}`} {...rest}>
      {popup && <GlassPopupSurface popup={popup} />}
      {/* A submenu inside is a surface of its own, not this menu's. */}
      <GlassPopupContext.Provider value={null}>
        <GlassGroupContext.Provider value={null}>
          <MenuRows>{children}</MenuRows>
        </GlassGroupContext.Provider>
      </GlassPopupContext.Provider>
    </MenuContent>
  )
}

/** An action. Pressing it runs `onSelect` and closes the menu. `destructive` paints it red. */
export function GlassMenuItem({ className = '', ...rest }: GlassMenuItemProps) {
  return <MenuItem className={`${ROW} data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 ${className}`} {...rest} />
}

/** An option that is on or off: `checked` / `defaultChecked` / `onCheckedChange`. The menu stays open unless `closeOnSelect`. */
export function GlassMenuCheckboxItem({ children, className = '', ...rest }: GlassMenuCheckboxItemProps) {
  return (
    <MenuCheckboxItem data-glass-item="" className={`${ROW} ${className}`} {...rest}>
      {children}
      <MenuItemIndicator className="ml-auto pl-4">
        <svg {...icon} strokeWidth={2.4}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </MenuItemIndicator>
    </MenuCheckboxItem>
  )
}

/** Radio items that share one value: `value` / `defaultValue` / `onValueChange`. */
export function GlassMenuRadioGroup({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof MenuRadioGroup>, 'className' | 'render'>) {
  return <MenuRadioGroup className={`flex flex-col ${className}`} {...rest} />
}

/** One choice in a GlassMenuRadioGroup. */
export function GlassMenuRadioItem({ children, className = '', ...rest }: GlassMenuRadioItemProps) {
  return (
    <MenuRadioItem data-glass-item="" className={`${ROW} ${className}`} {...rest}>
      {children}
      <MenuItemIndicator className="ml-auto pl-4">
        <span aria-hidden className="block size-2 rounded-full bg-current" />
      </MenuItemIndicator>
    </MenuRadioItem>
  )
}

/** Items that belong together, named by a GlassMenuLabel inside. */
export function GlassMenuGroup({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof MenuGroup>, 'className' | 'render'>) {
  return <MenuGroup className={`flex flex-col ${className}`} {...rest} />
}

/** The quiet heading of a group. */
export function GlassMenuLabel({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof MenuGroupLabel>, 'className' | 'render'>) {
  const queued = useContext(NeckContext) ? { 'data-glass-item': '' } : null
  return <MenuGroupLabel {...queued} className={`px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 [--glass-base:.55] select-none ${className}`} {...rest} />
}

/** The keys of an item's shortcut, at its end: `⌘S`. */
export function GlassMenuShortcut({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof MenuShortcut>, 'className' | 'render'>) {
  return <MenuShortcut className={`ml-auto pl-6 text-[13px] font-normal tracking-wide opacity-50 ${className}`} {...rest} />
}

/** A hairline between items. */
export function GlassMenuSeparator({ className = '' }: { className?: string }) {
  const queued = useContext(NeckContext) ? { 'data-glass-item': '' } : null
  return <MenuSeparator {...queued} className={`mx-3.5 my-1 h-px shrink-0 bg-current/15 ${className}`} />
}

/** A submenu: a GlassMenuSubTrigger and a GlassMenuSubContent, inside a menu's content. */
export function GlassMenuSub(props: MenuSubProps) {
  return <MenuSub {...props} />
}

/** The row that opens its submenu, on hover, a press or the arrow key. */
export function GlassMenuSubTrigger({ children, className = '', ...rest }: GlassMenuSubTriggerProps) {
  return (
    <MenuSubTrigger data-glass-item="" className={`${ROW} data-[open]:bg-current/10 ${className}`} {...rest}>
      {children}
      <svg {...icon} className="ml-auto opacity-50 rtl:-scale-x-100">
        <path d="M9 6l6 6-6 6" />
      </svg>
    </MenuSubTrigger>
  )
}

/** The submenu: a card of the same glass beside its row. It fades in where it lies, and out again. */
export function GlassMenuSubContent({ children, className = '', sideOffset = 14, alignOffset = -6, ...rest }: GlassMenuContentProps) {
  const tone = 'data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400'
  return (
    <MenuSubContent
      data-glass-skip=""
      // Measured from the row, which lies 6px inside its menu: 8px clear of the menu's edge, the first rows level.
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      // (Never a scroll box: the glass is drawn a little past the card's own box.)
      // The glass of the menu it lies beside, not a card's own.
      render={<GlassCard {...SURFACE_CARD} className={`${SURFACE} overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:scale-100! ${tone} ${className}`} />}
      {...rest}
    >
      <div className="flex flex-col">{children}</div>
    </MenuSubContent>
  )
}

export default GlassMenu
