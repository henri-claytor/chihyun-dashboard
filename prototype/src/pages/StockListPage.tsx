import { useNavigate } from 'react-router-dom';
import { MOCK_WATCHLIST } from '../data/mockData';
import { calcWatchlistComposite } from '../utils/signals';
import SignalDot from '../components/SignalDot';

export default function StockListPage() {
  const navigate = useNavigate();

  function handleSearchClick() {
    alert('搜尋功能開發中');
  }

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto">
      <h1 className="text-lg font-bold text-white">股票</h1>

      {/* Search bar */}
      <button
        onClick={handleSearchClick}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left"
        style={{ backgroundColor: '#202020', border: '1px solid #404040' }}
      >
        <span style={{ color: '#707070' }}>🔍</span>
        <span className="text-sm" style={{ color: '#707070' }}>輸入股票名稱或代號…</span>
      </button>

      {/* Tracked stocks list */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#707070' }}>
          追蹤中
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
    </div>
  );
}
