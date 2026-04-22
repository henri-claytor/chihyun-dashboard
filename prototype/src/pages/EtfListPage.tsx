import { useNavigate } from 'react-router-dom';
import { MOCK_ETF_LIST, MOCK_MARKET_DATA } from '../data/mockData';
import type { SignalStatus } from '../types/market';
import SignalDot from '../components/SignalDot';

// ETF 折溢價適合度：|折溢價| 越小越好
function calcEtfFitSignal(premiumDiscount: number): SignalStatus {
  const abs = Math.abs(premiumDiscount);
  if (abs <= 0.03) return 'green';
  if (abs <= 0.08) return 'yellow';
  return 'red';
}

export default function EtfListPage() {
  const navigate = useNavigate();
  const etf981 = MOCK_MARKET_DATA.keyEtfs.etfs.find((e) => e.name === '00981A');
  const etf50  = MOCK_MARKET_DATA.keyEtfs.etfs.find((e) => e.name === '0050');
  const etf00981AChange = etf981?.changePercent ?? 0;
  const etf0050Change   = etf50?.changePercent ?? 0;
  const diff = etf00981AChange - etf0050Change;
  const etfSig: SignalStatus = diff > 0 ? 'green' : diff === 0 ? 'yellow' : 'red';

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto">
      <h1 className="text-lg font-bold text-white">ETF</h1>

      {/* 資金輪動 banner */}
      <div className="rounded-2xl px-4 py-3 flex items-center justify-between" style={{ backgroundColor: '#202020' }}>
        <div>
          <p className="text-xs font-semibold" style={{ color: '#707070' }}>資金輪動信號</p>
          <p className="text-sm text-white mt-0.5">
            00981A <span style={{ color: etf00981AChange >= 0 ? '#22c55e' : '#ef4444' }}>
              {etf00981AChange >= 0 ? '+' : ''}{etf00981AChange.toFixed(1)}%
            </span>
            {' vs '}
            0050 <span style={{ color: etf0050Change >= 0 ? '#22c55e' : '#ef4444' }}>
              {etf0050Change >= 0 ? '+' : ''}{etf0050Change.toFixed(1)}%
            </span>
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#707070' }}>
            {etfSig === 'green' ? '中小型股資金充裕 — 盤面健康' : '大型股主導 — 中小型偏弱'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: '#A0A0A0' }}>
            差值 {diff >= 0 ? '+' : ''}{diff.toFixed(1)}%
          </span>
          <SignalDot status={etfSig} size="md" />
        </div>
      </div>

      {/* ETF list */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#707070' }}>
          追蹤中
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>
          {MOCK_ETF_LIST.map((etf, i) => {
            const fitSig = calcEtfFitSignal(etf.premiumDiscount);
            const isPositive = etf.changePercent >= 0;
            const pd = etf.premiumDiscount;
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
                  <span className="text-xs" style={{ color: pd >= 0 ? '#22c55e' : '#ef4444' }}>
                    折溢價 {pd >= 0 ? '+' : ''}{pd.toFixed(2)}%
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
    </div>
  );
}
