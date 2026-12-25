import { GlassSlideToConfirm } from '../../components/glass/glass-slide-to-confirm'

/** Stands for your own request. */
const openGate = () => new Promise((done) => setTimeout(done, 1500))

export function Gate() {
  return (
    <div className="w-88 max-w-full">
      <GlassSlideToConfirm onConfirm={openGate} pendingLabel="Opening" successLabel="Open" resetAfter={2600}>
        Slide to open the gate
      </GlassSlideToConfirm>
    </div>
  )
}
