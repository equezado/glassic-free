# Glassic

Glass components for React that bend, tint and light up what is behind them, by [Eric Quezado](https://www.ericquezado.com/). Free, for Tailwind 4 and shadcn. Try them at [ericquezado.com/glassy](https://www.ericquezado.com/glassy/).

![The components on fields of colour, and the sign-in screen](docs/preview.jpg)

- **Eight components:** button, button group, input, tab bar, card, menu, dialog and switch.
- **Two motions:** the menu melts out of its button, and the drop in the tab bar stretches as it travels.
- **One screen:** sign in and sign up, with an emailed code, a passkey or another account.
- **Made for coding agents too:** a guide with the rules of the look, and a skill.

The glass is drawn with WebGL, so it looks the same in Chrome and Safari. Without WebGL 2 it falls back to plain frosted panels.

## Install

You need React 19, Tailwind 4 and shadcn (`npx shadcn@latest init`). Everything:

```sh
npx shadcn@latest add equezado/glassic-free/glassic equezado/glassic-free/agent-skill
```

Or one piece, with the files it needs: `glass-button` (button, button group and input), `glass-tab-bar`, `glass-card`, `glass-menu`, `glass-dialog`, `glass-switch` or `sign-in`, each as `equezado/glassic-free/<name>`. The code lands in your project, and it is yours to change.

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
