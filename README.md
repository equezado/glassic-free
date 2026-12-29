# Glassic

Glass components for React that bend, tint and light up what is behind them, by [Eric Quezado](https://www.ericquezado.com/). Free, for Tailwind 4 and shadcn. Try them at [ericquezado.com/glassic](https://www.ericquezado.com/glassic/).

![The components on fields of colour, and the sign-in screen](docs/preview.jpg)

- **Twenty-one components:** button, button group, tabs, tab bar, menu, popover, select, input, search, checkbox, radio group, switch, slider, stepper, date reel, slide to confirm, card, accordion, dialog, toast and badge.
- **They move like a liquid:** the menu melts out of its button, the select's list swells and lets go, and the drop in the tabs stretches as it travels.
- **One screen:** sign in and sign up, with an emailed code, a passkey or another account.
- **Made for coding agents too:** a guide with the rules of the look, and a skill.

The glass is drawn with WebGL, so it looks the same in Chrome and Safari. Without WebGL 2 it falls back to plain frosted panels.

## Install

You need React 19, Tailwind 4 and shadcn (`npx shadcn@latest init`). Everything:

```sh
npx shadcn@latest add equezado/glassic-free/glassic equezado/glassic-free/agent-skill
```

Or one piece, with the files it needs, as `equezado/glassic-free/<name>`: `glass-button` (button and button group), `glass-input`, `glass-tabs`, `glass-tab-bar`, `glass-menu`, `glass-popover`, `glass-select`, `glass-search`, `glass-checkbox`, `glass-radio-group`, `glass-switch`, `glass-slider`, `glass-stepper`, `glass-date-reel`, `glass-slide-to-confirm`, `glass-card`, `glass-accordion`, `glass-dialog`, `glass-toast`, `glass-badge` or `sign-in`. The code lands in your project, and it is yours to change.

**If you installed it before 26 December 2026:** the bar that was called `GlassTabBar` is now `GlassTabs`, in `glass-tabs.tsx`. `GlassTabBar` is a new component, for the main navigation of an app: give it `pinned`, and it stands at the top of large screens with words beside its icons, and at the bottom of small ones with words under them. Before you install again, rename yours to `GlassTabs`; it takes the same props.

**If you installed it before the end of December 2026:** `GlassInput` now has a file of its own, `glass-input.tsx`, and `className` goes to the element around the field and its label. Import it from there.

## Use

```tsx
import { GlassApp } from '@/components/glass/glass-app'
import { GlassButton } from '@/components/glass/glass-button'

export default function Page() {
  return (
    <GlassApp>
      <div className="grid min-h-dvh place-items-center bg-(--sky)">
        <GlassButton solid>New note</GlassButton>
      </div>
    </GlassApp>
  )
}
```

`GlassApp` loads the font and the theme, light or dark. Put glass over something with colour: over plain white it is only grey. The [guide](src/components/glass/GUIDE.md) has the rest, and the sign-in screen has [its own](src/components/sign-in/GUIDE.md). That screen is a sample until you connect it to your accounts.

## A prompt for your agent

```text
Install equezado/glassic-free/glassic and equezado/glassic-free/agent-skill with shadcn, and read components/glass/GUIDE.md first.
Build <the screen> for <my product>. My brand colour is <…>.
Then go through the guide's checklist on phone and desktop.
```

## Work on it

`npm install`, then `npm run dev` for a page with every component. `src/components/` is what others install, and `src/demo/` is only that page. After adding, moving or importing a file, run `npm run registry`: it writes `registry.json` by following imports.

## License

[MIT](LICENSE). Use it in anything, also commercially, as long as the notices stay with it. They are in [`public/glass-notices.txt`](public/glass-notices.txt), which is installed with every item.

The engine is a changed copy of [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) (MIT). Behaviour and keyboard support come from [UI SDK](https://github.com/vercel-labs/ui), icons from [Hugeicons](https://hugeicons.com), and the font is Hanken Grotesk. Not affiliated with Apple.
