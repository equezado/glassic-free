# Sign in

**For:** signing in or opening an account with an emailed code, a passkey, or another account. Suits any product as it is.

```tsx
import { GlassApp } from '@/components/glass/glass-app'
import { SignIn } from '@/components/sign-in/sign-in'

<GlassApp><SignIn product="Your product" onDone={(name) => …} /></GlassApp>
```

**Parts:** four hills of colour that rise and flood the screen on success (`swell.tsx`), and one card of glass whose height follows its contents.

**Props:** `product` (the name at the top), `onDone(name?)` (called once the way is open; `name` comes with a new account).

**Nothing is sent anywhere yet.** `wait(…)` stands in for your calls: in `send` (email a code), in `check` (the sample refuses 000000 and takes any other code) and on the three buttons. Replace all of them before real people use it, and remove the two sentences that say it is a sample.

**Change freely:** words, ways to sign in, the colours of the hills (`--dawn` to `--dawn-4` in `glass/themes.css`; `--dawn-4` floods the screen, so make it the colour the next screen starts with). **Keep:** the errors beside their field.
