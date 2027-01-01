import { useMemo, useState } from 'react'
import type { Timeframe } from '../../data-contracts/models'
import { getMockAnalysis } from '../../mock-data/analysisMock'
import { getMockTrackRecord } from '../../mock-data/trackRecordMock'
import { mockWatchlist } from '../../mock-data/watchlistMock'
import { AnalysisSidePanel } from './AnalysisSidePanel'
import { ContextStats } from './ContextStats'
import { HypothesisChart } from './HypothesisChart'
import { TickerBar } from './TickerBar'
import { Watchlist } from './Watchlist'

export function AnalyzePage() {
  const [ticker, setTicker] = useState('AAPL')
  const [timeframe, setTimeframe] = useState<Timeframe>('1D')
  const [isWatchlistCollapsed, setWatchlistCollapsed] = useState(false)
  const [selectedHypothesisId, setSelectedHypothesisId] = useState('bullish-engulfing')

  const analysis = useMemo(() => getMockAnalysis(ticker, timeframe), [ticker, timeframe])
  const trackRecord = useMemo(() => getMockTrackRecord('live'), [])
  const selectedHypothesis = analysis.hypotheses.find((hypothesis) => hypothesis.id === selectedHypothesisId) ?? analysis.hypotheses[0]
  const columns = isWatchlistCollapsed ? 'lg:grid-cols-[34px_1fr_390px]' : 'lg:grid-cols-[200px_1fr_390px]'

  return (
    <div className="flex flex-col lg:h-full">
      <TickerBar analysis={analysis} timeframe={timeframe} onSelectTimeframe={setTimeframe} onSelectTicker={setTicker} />
      <div className={`grid grid-cols-1 gap-3.5 p-3.5 lg:min-h-0 lg:flex-1 ${columns}`}>
        <div className="grid min-h-0 grid-cols-1 grid-rows-[1fr_auto] gap-3.5 lg:col-start-2 lg:row-start-1">
          <HypothesisChart candles={analysis.candles} hypothesis={selectedHypothesis} />
          <ContextStats context={analysis.context} />
        </div>
        <AnalysisSidePanel
          analysis={analysis}
          trackRecord={trackRecord}
          selectedHypothesisId={selectedHypothesis.id}
          onSelectHypothesis={setSelectedHypothesisId}
          className="lg:col-start-3 lg:row-start-1"
        />
        <Watchlist
          entries={mockWatchlist}
          selectedTicker={ticker}
          isCollapsed={isWatchlistCollapsed}
          onSelectTicker={setTicker}
          onToggleCollapsed={() => setWatchlistCollapsed(!isWatchlistCollapsed)}
          className="lg:col-start-1 lg:row-start-1"
        />
      </div>
    </div>
  )
}
