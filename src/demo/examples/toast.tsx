import { GlassButton } from '../../components/glass/glass-button'
import { GlassToaster, toast } from '../../components/glass/glass-toast'

export function Archive() {
  const archive = () =>
    toast('Note archived', {
      description: 'You find it under All notes.',
      action: { label: 'Undo', onAction: () => toast('It is back') },
    })
  return (
    <>
      <GlassButton onClick={archive}>Archive the note</GlassButton>
      {/* Once in your app, near its root. */}
      <GlassToaster title="News" />
    </>
  )
}
