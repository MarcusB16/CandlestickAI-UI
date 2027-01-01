import type { ReplayRun } from '../../data-contracts/models'
import { formatCalibrationError, formatPercentWhole } from '../../shared/formatting/formatters'
import { Panel } from '../../shared/ui/Panel'

// Below `sm` each row stacks into label/value lines. The explicit table roles keep the semantics that `display: block` can drop.
const cellClass =
  'px-4 py-2.5 max-sm:flex max-sm:justify-between max-sm:gap-3 max-sm:py-1 max-sm:before:text-muted max-sm:before:content-[attr(data-label)]'

function describeStatus(run: ReplayRun): string {
  if (run.status === 'complete') return 'Complete'
  return `In progress · ${run.barsProcessed} of ${run.bars} bars`
}

export function ReplayRunsTable({ runs }: { runs: ReplayRun[] }) {
  return (
    <Panel className="relative overflow-hidden">
      <table role="table" className="w-full border-collapse text-left text-[13px] max-sm:block">
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="border-b border-border text-[11px] uppercase tracking-[0.7px] text-muted">
            <th role="columnheader" className="px-4 py-2.5 font-medium">Model</th>
            <th role="columnheader" className="px-4 py-2.5 font-medium">Prompt version</th>
            <th role="columnheader" className="px-4 py-2.5 font-medium">Bars</th>
            <th role="columnheader" className="px-4 py-2.5 font-medium">Hit rate</th>
            <th role="columnheader" className="px-4 py-2.5 font-medium">Calibration error</th>
            <th role="columnheader" className="px-4 py-2.5 font-medium">Status</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {runs.map((run) => (
            <tr key={run.id} role="row" className="border-b border-border last:border-b-0 max-sm:block max-sm:py-2">
              <td role="cell" data-label="Model" className={cellClass}>{run.model}</td>
              <td role="cell" data-label="Prompt version" className={cellClass}>{run.promptVersion}</td>
              <td role="cell" data-label="Bars" className={cellClass}>{run.bars}</td>
              <td role="cell" data-label="Hit rate" className={cellClass}>{run.hitRate === null ? '—' : formatPercentWhole(run.hitRate)}</td>
              <td role="cell" data-label="Calibration error" className={cellClass}>{run.calibrationError === null ? '—' : formatCalibrationError(run.calibrationError)}</td>
              <td role="cell" data-label="Status" className={`${cellClass} ${run.status === 'in-progress' ? 'text-warn' : ''}`}>{describeStatus(run)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  )
}
