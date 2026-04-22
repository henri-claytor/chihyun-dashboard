import type { WatchlistStock } from '../types/market';
import {
  calcItrustSignal,
  calcVolumeSignal,
  calcWatchlistComposite,
} from '../utils/signals';
import SignalDot from './SignalDot';
import IndicatorRow from './IndicatorRow';

interface WatchlistCardProps {
  stock: WatchlistStock;
}

export default function WatchlistCard({ stock }: WatchlistCardProps) {
  const { indicators: ind } = stock;
  const compositeSignal = calcWatchlistComposite(ind);
  const isPositive = stock.changePercent >= 0;

  const itrustSignal  = calcItrustSignal(ind.itrust.consecutiveBuyDays);
  const foreignSignal = ind.foreign.netBuy ? 'green' as const : 'red' as const;
  const volumeSignal  = calcVolumeSignal(ind.volume.ratio);
  const disposalSignal = ind.isDisposed ? 'red' as const : 'green' as const;

  return (
    <div className="rounded-2xl p-4 flex flex-col gap-3" style={{ backgroundColor: '#202020' }}>
      {/* Header: name + composite signal */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-white">{stock.name}</span>
            <span className="text-xs" style={{ color: '#707070' }}>{stock.code}</span>
          </div>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg font-bold text-white">
              ${stock.price.toLocaleString()}
            </span>
            <span
              className="text-sm font-medium"
              style={{ color: isPositive ? '#22c55e' : '#ef4444' }}
            >
              {isPositive ? '+' : ''}{stock.changePercent.toFixed(1)}%
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <SignalDot status={compositeSignal} size="lg" />
          <span className="text-xs" style={{ color: '#707070' }}>進場</span>
        </div>
      </div>

      {/* 4 indicator rows */}
      <div
        className="border-t pt-2"
        style={{ borderColor: '#2a2a2a' }}
      >
        <IndicatorRow
          icon="🏛️"
          label="投信買賣"
          status={itrustSignal}
          detail={ind.itrust.consecutiveBuyDays > 0
            ? `連買 ${ind.itrust.consecutiveBuyDays} 日`
            : '賣超'}
        />
        <IndicatorRow
          icon="🌐"
          label="外資動向"
          status={foreignSignal}
          detail={ind.foreign.netBuy ? '買超' : '賣超'}
        />
        <IndicatorRow
          icon="📊"
          label="成交量"
          status={volumeSignal}
          detail={`量比 ${ind.volume.ratio.toFixed(1)}x`}
        />
        <IndicatorRow
          icon="⚠️"
          label="處置狀態"
          status={disposalSignal}
          detail={ind.isDisposed ? '處置中' : '正常'}
        />
      </div>

      {/* 族群地位 badge */}
      <div className="flex">
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: stock.isLeader ? '#0d2e1a' : '#2a2a2a',
            color: stock.isLeader ? '#22c55e' : '#A0A0A0',
          }}
        >
          族群地位：{stock.isLeader ? '一哥 ✓' : '二線'}
        </span>
      </div>
    </div>
  );
}
