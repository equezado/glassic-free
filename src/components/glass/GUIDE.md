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
2. No glass on glass. A button inside a card or a dialog of glass is a plain tinted button (see `.ways button` in `sign-in/sign-in.css`). The one exception is the main action or a tab bar at the top of a form, as in the sign-in card.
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
| Text field over a picture | `GlassInput` (`icon`, and what an `input` takes) | `glass-button.tsx` |
| Navigation, or a choice of 2 to 5 | `GlassTabBar` (`options`, `value`, `onValueChange`) | `glass-tab-bar.tsx` |
| Menu that melts out of its button | `GlassMenu`, `GlassMenuTrigger`, `GlassMenuContent`, `GlassMenuItem`, … | `glass-menu.tsx` |
| Ask before something serious | `GlassDialog` (`alert`), `GlassDialogContent`, `GlassDialogTitle`, … | `glass-dialog.tsx` |
| A form or panel over a picture | `GlassCard` | `glass-card.tsx` |
| On or off | `Switch`; its colours are plain values, from `useTheme().tones` | `controls/Switch.tsx` |
| Signing in or up | `SignIn`, a whole screen | `../sign-in/sign-in.tsx` |

You may have only some of them. Add one with `npx shadcn@latest add equezado/glassic-free/<item>`, where the item is `glass-button`, `glass-tab-bar`, `glass-menu`, `glass-dialog`, `glass-card`, `glass-switch` or `sign-in`. `glassic` is all of it. They share files, so commit first: the command asks before it writes over one you changed.

The comment under the imports of most files shows how it is used. Anything else (table, checkbox, tooltip) comes from shadcn and takes this theme's colours by itself.

## Make it yours

- **Brand:** `themes.ts` has six settings: brand colour, clarity, dark glass, roundness, bounce, font. `themes.css` has the rest of the palette, light and dark. A new brand colour alone is not enough. Go through these too, or the page stays blue underneath:
  - fields of colour: `--sky`, `--dawn` to `--dawn-4`, and any you add
  - text: `--ink`, `--soft`, and `--glass-ink` (on light glass)
  - dark glass: `dark` in `themes.ts`, `--glass-pill`, `--glass-shade`
  - `tones` in `themes.ts`: switches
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

- [ ] Text on every field of colour and on glass is readable (4.5 to 1, or 3 to 1 when large).
- [ ] Everything works with the keyboard alone, and Escape closes what floats.
- [ ] With "reduce motion" on, everything still works and nothing jumps.
- [ ] Nothing scrolls sideways at 390 px. Trust `document.documentElement.scrollWidth`, not a full-page screenshot: glass is drawn a little past the edge and cut off.
- [ ] The sign-in screen, if you use it, is wired to your real accounts and no longer says it is a sample.
- [ ] The type check and the build pass, and the browser console is clean.
- [ ] If you can, look at it in Safari as well as in Chrome.
