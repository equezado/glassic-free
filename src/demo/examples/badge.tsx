import { GlassBadge } from '../../components/glass/glass-badge'

export function NewRecord() {
  return (
    <div className="relative">
      <div className="grid size-48 content-end rounded-[28px] bg-(--ink) p-5 text-(--ground)">
        <b className="text-2xl leading-tight tracking-tight">Slow Rivers</b>
        <span>Ten songs</span>
      </div>
      <GlassBadge className="absolute -top-2 -right-4">New</GlassBadge>
    </div>
  )
}
