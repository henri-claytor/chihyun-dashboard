import type { MonthlyEps, SignalStatus } from '../types/market';
import SignalDot from './SignalDot';

interface EpsChartProps {
  data: MonthlyEps[];
}

function epsTrendSignal(data: MonthlyEps[]): SignalStatus {
  const allPositive = data.every((d) => d.growthRate > 0);
  const allNegative = data.every((d) => d.growthRate <= 0);
  if (allPositive) return 'green';
  if (allNegative) return 'red';
  return 'yellow';
}

export default function EpsChart({ data }: EpsChartProps) {
  const signal = epsTrendSignal(data);

  return (
    <div className="px-4 py-3 flex flex-col gap-3">
      {/* Trend signal row */}
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: '#A0A0A0' }}>獲利趨勢</span>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: signal === 'green' ? '#22c55e' : signal === 'red' ? '#ef4444' : '#eab308' }}>
            {signal === 'green' ? '成長' : signal === 'red' ? '衰退' : '混合'}
          </span>
          <SignalDot status={signal} size="sm" />
        </div>
      </div>

      {/* Monthly EPS rows */}
      <div className="flex flex-col gap-1.5">
        {data.map((d) => {
          const isPositive = d.growthRate >= 0;
          return (
            <div key={d.month} className="flex items-center justify-between">
              <span className="text-xs" style={{ color: '#707070' }}>{d.month}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-white">${d.eps.toFixed(2)}</span>
                <span
                  className="text-xs w-14 text-right"
                  style={{ color: isPositive ? '#22c55e' : '#ef4444' }}
                >
                  {isPositive ? '+' : ''}{d.growthRate.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
