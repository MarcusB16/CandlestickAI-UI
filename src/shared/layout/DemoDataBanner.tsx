import { DemoDataBadge } from '../ui/DemoDataBadge'

export function DemoDataBanner() {
  return (
    <div role="note" aria-label="Demo data notice" className="flex min-w-0 flex-wrap items-center gap-2.5 border-b border-border bg-panel2 px-[18px] py-1.5 text-xs text-muted">
      <DemoDataBadge />
      <span>Prices and results are simulated. This is not real market data.</span>
    </div>
  )
}
