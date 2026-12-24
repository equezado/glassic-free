// Chrome resamples a canvas that lands between device pixels (a bar centred with a transform, a
// column of fractional width), which softens every line of the glass. Safari moves such a canvas
// to the nearest pixel by itself. This does the same everywhere, so both draw the same edge.

const moved = new WeakMap<HTMLCanvasElement, { x: number; y: number }>()

export function snapCanvas(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect()
  // Glass that is being stretched or scaled is between pixels by nature.
  if (!rect.width || Math.abs(rect.width - canvas.offsetWidth) > 0.75) return
  const dpr = window.devicePixelRatio || 1
  const was = moved.get(canvas) ?? { x: 0, y: 0 }
  const off = (edge: number) => Math.round(edge * dpr) / dpr - edge
  const x = off(rect.left - was.x)
  const y = off(rect.top - was.y)
  if (Math.abs(x - was.x) < 0.01 && Math.abs(y - was.y) < 0.01) return
  moved.set(canvas, { x, y })
  canvas.style.translate = x || y ? `${x.toFixed(4)}px ${y.toFixed(4)}px` : ''
}
