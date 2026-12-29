# Glassic: how to build with it

For the agent (or person) who installed these files. Read this once before you build.

## Set up

1. React 19, Tailwind 4 and shadcn are needed. In Next.js everything here is a client component already.
2. Wrap the page in `GlassApp`. It loads the font, the colours and the theme. Nothing here looks right outside it.

```tsx
import { GlassApp } from '@/components/glass/glass-app'

<GlassApp>…</GlassApp> // light or dark follows the page, else the device; or mode="dark"
```

3. In Next.js, put `suppressHydrationWarning` on `<html>`: the theme writes `class`, `data-theme` and `data-look` there.
4. `public/glass-notices.txt` holds licences that must stay with the product. Keep the file and a link to it.

## The rules of the look

1. Glass is for controls, navigation and what floats: bars, buttons, menus, dialogs. Lists, tables, numbers and long text sit on a solid colour.
2. No glass on glass. A button inside a card or a dialog of glass is a plain tinted button (see `.ways button` in `sign-in/sign-in.css`). The one exception is the main action or tabs at the top of a form, as in the sign-in card.
3. Glass needs something behind it to bend. Put it over a full-width field of flat, saturated colour, a drawing or a photo. Over plain white it is only grey.
4. About 8 pieces of glass on screen at once. Never one per list row.
5. One `solid` button per screen: the main action.
6. Big plain headings, full-width fields of colour, generous space. No grid of bordered cards, no gradients, no shadows of your own.
7. A page or panel of your own that opens on top of another needs `role="dialog"`, and `aria-modal="true"` if it blocks what is under it. Without the role, its buttons melt into the buttons it covers.

## Components

| Need | Use | File |
| --- | --- | --- |
| Button | `GlassButton` (`solid`, `icon`) | `glass-button.tsx` |
| Two or more buttons in one body | `GlassButtonGroup` + `GlassButtonGroupItem` | `glass-button.tsx` |
| Text field | `GlassInput` (`label`, `description`, `error`, `icon`, `end`, `clearable`): it shakes and shows what is wrong under itself, so add no error line of your own | `glass-input.tsx` |
| The main navigation of an app: 2 to 5 places with icons | `GlassTabBar` (`pinned`, `options`, `value`, `onValueChange`): on top on large screens, at the bottom on small ones, see below | `glass-tab-bar.tsx` |
| A choice of 2 to 5 inside a page | `GlassTabs` (`options`, `value`, `onValueChange`) | `glass-tabs.tsx` |
| Choose one of 5 to 15 | `GlassSelect` (`label`, `options`, `value`, `onValueChange`) | `glass-select.tsx` |
| A small panel that a button unfolds into | `GlassPopover`, `GlassPopoverTrigger`, `GlassPopoverContent`, `GlassPopoverClose`, … | `glass-popover.tsx` |
| Search that looks in several places | `GlassSearch` (`layers`, `onAction`) | `glass-search.tsx` |
| Questions and answers, or things that open one at a time | `GlassAccordion` (`variant="tiles"`, or pills), `GlassAccordionItem`, … | `glass-accordion.tsx` |
| Say what has just happened | `GlassToaster` once near the root, then `toast('…')` from anywhere | `glass-toast.tsx` |
| "New" on the corner of a card | `GlassBadge` | `glass-badge.tsx` |
| A small number: guests, nights, degrees | `GlassStepper` (`label`, `value`, `min`, `max`, `onValueChange`; `flat` on a solid ground, `tint={0.52}` over a photograph), `RollingNumber` for digits alone | `glass-stepper.tsx` |
| Choose a day or a time | `GlassDateReel` (`mode`) | `glass-date-reel.tsx` |
| A serious action, done often | `GlassSlideToConfirm` (`onConfirm`) | `glass-slide-to-confirm.tsx` |
| Menu that melts out of its button | `GlassMenu`, `GlassMenuTrigger`, `GlassMenuContent`, `GlassMenuItem`, … | `glass-menu.tsx` |
| Ask before something serious | `GlassDialog` (`alert`), `GlassDialogContent`, `GlassDialogTitle`, … | `glass-dialog.tsx` |
| A form or panel over a picture | `GlassCard` | `glass-card.tsx` |
| One out of two to six, with all of them in sight | `RadioGroup` (`value`, `onValueChange`, `name`, `aria-label`) + `RadioGroupItem` (`value`, `label`, `description`) | `controls/RadioGroup.tsx` |
| On or off, a tick, an amount | `Switch`, `Checkbox`, `RangeSlider`; colours are plain values, from `useTheme().tones` | `controls/` |
| Signing in or up | `SignIn`, a whole screen | `../sign-in/sign-in.tsx` |

### The tab bar on large and small screens

The tab bar has two layouts, and each has one place. Never mix them.

| Screen | Layout | Place |
| --- | --- | --- |
| Large, 900 px and wider | Icon and word side by side | Pinned to the **top** |
| Small, below 900 px | Icon above word | Pinned to the **bottom** |

- `<GlassTabBar pinned … />` does both by itself. This is the one to use, unless the bar shares a header with a logo or a menu.
- In such a header leave out `pinned`. The layout still follows the screen; pin the header to the top yourself, and below 900 px give the bar `position: fixed` at the bottom, with `env(safe-area-inset-bottom)`.
- Don't set `layout`: `beside` and `stacked` are for previews and windows that are not the screen.
- Keep free what it covers: some 90 px at the top of the page on large screens, and 100 px at its end on small ones. Anything else you pin to the bottom of a small screen stands above the bar.

You may have only some of them. Add one with `npx shadcn@latest add equezado/glassic-free/<item>`, where the item is the file's name, or `glass-switch`, `glass-checkbox`, `glass-radio-group`, `glass-slider` or `sign-in`. `glassic` is all of it. They share files, so commit first: the command asks before it writes over one you changed.

The comment under the imports of most files shows how it is used. Anything else (table, calendar, tooltip) comes from shadcn and takes this theme's colours by itself.

## Make it yours

- **Brand:** `themes.ts` has six settings: brand colour, clarity, dark glass, roundness, bounce, font. `themes.css` has the rest of the palette, light and dark. A new brand colour alone is not enough. Go through these too, or the page stays blue underneath:
  - fields of colour: `--sky`, `--dawn` to `--dawn-4`, and any you add
  - text: `--ink`, `--soft`, and `--glass-ink` (on light glass)
  - dark glass: `dark` in `themes.ts`, `--glass-pill`, `--glass-shade`
  - `tones` in `themes.ts`: switches and sliders
- **Your styles win.** Everything is in CSS layers below Tailwind's utilities, so `className="mt-8"` works as expected.

## Leave alone

`engine.ts`, `glass-layer.tsx`, `glass-lens.tsx`, `glass-popup.tsx`, `dom-snapshot.ts` and `controls/glass/`: the engine. Its motion values were tuned by eye.

## If glass shows an old picture

Glass takes a picture of what is behind it and looks again on scroll, resize and theme change. When something behind it changes by itself (your own canvas, a video, a new screen under a fixed bar), tell it:

```ts
el.dispatchEvent(new Event('glass-page')) // el: the glass's own [data-glass-host] element
```

The picture skips `::before`, `::after`, shadows, rotation and conic gradients. Don't put those behind glass.

## Before you say it is done

Open every screen at 1280 and at 390 px wide, in light and in dark, and look at it. Then:

- [ ] The tab bar is on top at 1280 px, words beside icons, and at the bottom at 390 px, words under icons. It covers nothing at either end of the page.
- [ ] Text on every field of colour and on glass is readable (4.5 to 1, or 3 to 1 when large).
- [ ] Everything works with the keyboard alone, and Escape closes what floats.
- [ ] With "reduce motion" on, everything still works and nothing jumps.
- [ ] Nothing scrolls sideways at 390 px. Trust `document.documentElement.scrollWidth`, not a full-page screenshot: glass is drawn a little past the edge and cut off.
- [ ] The sign-in screen, if you use it, is wired to your real accounts and no longer says it is a sample.
- [ ] The type check and the build pass, and the browser console is clean.
- [ ] If you can, look at it in Safari as well as in Chrome.
