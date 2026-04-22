import { useNavigate } from 'react-router-dom';
import { MOCK_WATCHLIST, MOCK_ETF_LIST } from '../data/mockData';
import { calcWatchlistComposite } from '../utils/signals';
import type { SignalStatus } from '../types/market';
import SignalDot from '../components/SignalDot';

function calcEtfFitSignal(premiumDiscount: number): SignalStatus {
  const abs = Math.abs(premiumDiscount);
  if (abs <= 0.03) return 'green';
  if (abs <= 0.08) return 'yellow';
  return 'red';
}

// Track 00981A and 0050 from the ETF list
const TRACKED_ETF_CODES = ['00981A', '0050'];

export default function WatchlistPage() {
  const navigate = useNavigate();
  const trackedEtfs = MOCK_ETF_LIST.filter((e) => TRACKED_ETF_CODES.includes(e.name));

  function handleAdd() {
    alert('輸入股票代號或 ETF 代號（功能開發中）');
  }

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto relative">
      <h1 className="text-lg font-bold text-white">追蹤清單</h1>

      {/* ── 股票 section ── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#707070' }}>
          股票
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>
          {MOCK_WATCHLIST.map((stock, i) => {
            const signal = calcWatchlistComposite(stock.indicators);
            const isPositive = stock.changePercent >= 0;
            return (
              <button
                key={stock.code}
                onClick={() => navigate(`/stocks/${stock.code}`)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left ${i > 0 ? 'border-t' : ''}`}
                style={{ borderColor: '#2a2a2a' }}
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-white">{stock.name}</span>
                    <span className="text-xs" style={{ color: '#707070' }}>{stock.code}</span>
                  </div>
                  <span className="text-xs" style={{ color: '#707070' }}>{stock.sectorName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">${stock.price.toLocaleString()}</div>
                    <div className="text-xs" style={{ color: isPositive ? '#22c55e' : '#ef4444' }}>
                      {isPositive ? '+' : ''}{stock.changePercent.toFixed(1)}%
                    </div>
                  </div>
                  <SignalDot status={signal} size="md" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ETF section ── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#707070' }}>
          ETF
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>
          {trackedEtfs.map((etf, i) => {
            const fitSig = calcEtfFitSignal(etf.premiumDiscount);
            const isPositive = etf.changePercent >= 0;
            return (
              <button
                key={etf.name}
                onClick={() => navigate(`/etf/${etf.name}`)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left ${i > 0 ? 'border-t' : ''}`}
                style={{ borderColor: '#2a2a2a' }}
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-white">{etf.name}</span>
                    <span className="text-xs" style={{ color: '#707070' }}>{etf.fullName}</span>
                  </div>
                  <span className="text-xs" style={{ color: '#A0A0A0' }}>
                    折溢價 {etf.premiumDiscount >= 0 ? '+' : ''}{etf.premiumDiscount.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">${etf.price.toFixed(1)}</div>
                    <div className="text-xs" style={{ color: isPositive ? '#22c55e' : '#ef4444' }}>
                      {isPositive ? '+' : ''}{etf.changePercent.toFixed(1)}%
                    </div>
                  </div>
                  <SignalDot status={fitSig} size="md" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={handleAdd}
        className="fixed bottom-24 right-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-light shadow-lg z-40"
        style={{ backgroundColor: '#60a5fa', color: '#0F0F0F' }}
        aria-label="新增追蹤"
      >
        +
      </button>
    </div>
  );
}
