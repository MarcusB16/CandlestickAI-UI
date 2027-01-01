import type { ResultSource } from '../../data-contracts/models'

export function SourceBadge({ source }: { source: ResultSource }) {
  const tone = source === 'live' ? 'border-border text-muted' : 'border-warn text-warn'
  return <span className={`rounded-full border px-2 py-0.5 text-[11px] ${tone}`}>{source === 'live' ? 'ANALYZE' : 'REPLAY'}</span>
}
