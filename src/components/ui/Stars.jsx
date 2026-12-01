import Icon, { I } from './Icon'

export default function Stars({ n }) {
  return (
    <span className="inline-flex items-center gap-1 text-gold text-sm">
      <Icon d={I.star} size={14} fill="currentColor" />
      <span className="text-taupe">{n.toFixed(1)}</span>
    </span>
  )
}
