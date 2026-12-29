import { Add01Icon, Archive02Icon, Copy01Icon, MoreHorizontalIcon, PinIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type ReactNode } from 'react'

import { Switch } from '../components/glass/controls/Switch'
import { GlassApp } from '../components/glass/glass-app'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from '../components/glass/glass-button'
import { GlassCard } from '../components/glass/glass-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '../components/glass/glass-dialog'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '../components/glass/glass-menu'
import { GlassTabs } from '../components/glass/glass-tabs'
import { useTheme } from '../components/glass/themes'
import { Icon } from '../components/sign-in/icon'
import { SignIn } from '../components/sign-in/sign-in'
import { Questions } from './examples/accordion'
import { NewRecord } from './examples/badge'
import { Packing } from './examples/checkbox'
import { SendAt } from './examples/date-reel'
import { Account } from './examples/input'
import { Remind } from './examples/popover'
import { Delivery } from './examples/radio-group'
import { Everything } from './examples/search'
import { Table } from './examples/select'
import { Gate } from './examples/slide-to-confirm'
import { Distance } from './examples/slider'
import { Stay } from './examples/stepper'
import { Pinned } from './examples/tab-bar'
import { Archive } from './examples/toast'

const DAYS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const

/** A field of colour with two hills, so the glass has something to bend. */
function Cell({ name, ground, back, front, wide, tall, children }: { name: string; ground: string; back: string; front: string; wide?: boolean; tall?: boolean; children: ReactNode }) {
  return (
    <article className={`demo-cell ${wide ? 'demo-wide' : ''}`}>
      <div className={`demo-stage ${tall ? 'demo-tall' : ''}`} style={{ background: `var(${ground})` }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden>
          <path d="M0 120C90 60 160 170 250 130S360 60 400 90V300H0Z" fill={`var(${back})`} />
          <path d="M0 190C80 230 150 130 240 170S350 220 400 160V300H0Z" fill={`var(${front})`} />
        </svg>
        {children}
      </div>
      <h2>{name}</h2>
    </article>
  )
}

function Components() {
  const { tones } = useTheme()
  const [range, setRange] = useState<'day' | 'week' | 'month'>('week')
  const [pinned, setPinned] = useState(true)
  const [on, setOn] = useState(true)
  const [asking, setAsking] = useState(false)
  return (
    <main className="demo">
      <header className="demo-head"><h1>Glassic</h1><a href="#sign-in">See the sign-in screen</a></header>
      <div className="demo-cells">
        <Cell name="Button and button group" ground="--sky" back="--demo-4" front="--dawn-3" wide>
          <GlassButton solid icon={<Icon of={Add01Icon} />}>New note</GlassButton>
          <GlassButtonGroup aria-label="This note">
            <GlassButtonGroupItem icon={<Icon of={Share08Icon} />}>Share</GlassButtonGroupItem>
            <GlassButtonGroupItem icon={<Icon of={Copy01Icon} />}>Copy</GlassButtonGroupItem>
          </GlassButtonGroup>
        </Cell>
        <Cell name="Input" ground="--demo-3" back="--dawn-1" front="--dawn-2" wide>
          <Account />
        </Cell>
        <Cell name="Tabs" ground="--demo-1" back="--dawn-1" front="--dawn-2">
          <GlassTabs aria-label="Range" options={DAYS} value={range} onValueChange={setRange} />
        </Cell>
        <Cell name="Menu" ground="--demo-2" back="--sky" front="--dawn-3">
          <GlassMenu>
            <GlassMenuTrigger aria-label="More" className="demo-round"><Icon of={MoreHorizontalIcon} size={24} /></GlassMenuTrigger>
            <GlassMenuContent align="center">
              <GlassMenuCheckboxItem value="pinned" checked={pinned} onCheckedChange={setPinned}><Icon of={PinIcon} />Pinned</GlassMenuCheckboxItem>
              <GlassMenuItem><Icon of={Share08Icon} />Share</GlassMenuItem>
              <GlassMenuItem><Icon of={Archive02Icon} />Archive</GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </Cell>
        <Cell name="Tab bar" ground="--demo-3" back="--demo-1" front="--demo-2"><Pinned /></Cell>
        <Cell name="Popover" ground="--demo-3" back="--demo-4" front="--dawn-1"><Remind /></Cell>
        <Cell name="Select" ground="--sky" back="--demo-2" front="--dawn-3"><Table /></Cell>
        <Cell name="Search" ground="--demo-1" back="--demo-4" front="--dawn-2" tall><Everything /></Cell>
        <Cell name="Checkbox" ground="--demo-2" back="--sky" front="--demo-3"><Packing /></Cell>
        <Cell name="Radio group" ground="--dawn-1" back="--demo-1" front="--dawn-2"><Delivery /></Cell>
        <Cell name="Slider" ground="--demo-3" back="--demo-2" front="--sky"><Distance /></Cell>
        <Cell name="Stepper" ground="--dawn-1" back="--demo-2" front="--sky"><Stay /></Cell>
        <Cell name="Date reel" ground="--demo-4" back="--demo-1" front="--demo-3" tall><SendAt /></Cell>
        <Cell name="Slide to confirm" ground="--sky" back="--dawn-1" front="--dawn-2"><Gate /></Cell>
        <Cell name="Accordion" ground="--demo-1" back="--demo-3" front="--demo-4" tall><Questions /></Cell>
        <Cell name="Toast" ground="--demo-2" back="--demo-3" front="--dawn-1"><Archive /></Cell>
        <Cell name="Badge" ground="--demo-4" back="--dawn-1" front="--demo-1"><NewRecord /></Cell>
        <Cell name="Card" ground="--dawn" back="--dawn-2" front="--dawn-3">
          <GlassCard className="grid gap-1 rounded-(--large) p-6" tint={0.62} blur={6}><b>Ferry at 9:40</b><span>Pier 2. Bring the blue folder.</span></GlassCard>
        </Cell>
        <Cell name="Dialog" ground="--demo-3" back="--dawn-1" front="--sky">
          <GlassButton onClick={() => setAsking(true)}>Delete note</GlassButton>
        </Cell>
        <article className="demo-cell demo-wide">
          <div className="demo-stage demo-plain"><Switch checked={on} onChange={setOn} size="lg" label="Notifications" color={tones.ink} track={tones.rail} /></div>
          <h2>Switch</h2>
        </article>
      </div>
      <GlassDialog alert open={asking} onOpenChange={setAsking}>
        <GlassDialogContent>
          <GlassDialogTitle>Delete this note?</GlassDialogTitle>
          <GlassDialogDescription>It is only a sample, so nothing is lost.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Keep it</GlassDialogClose>
            <GlassDialogClose variant="destructive">Delete</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </main>
  )
}

export function Demo() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const read = () => setHash(location.hash)
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [])
  return <GlassApp>{hash === '#sign-in' ? <main><SignIn product="Glassic" onDone={() => (location.hash = '')} /></main> : <Components />}</GlassApp>
}
