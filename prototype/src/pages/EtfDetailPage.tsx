import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ETF_DETAILS, MOCK_MARKET_DATA } from '../data/mockData';
import type { SignalStatus } from '../types/market';
import SignalDot from '../components/SignalDot';
import DetailSection from '../components/DetailSection';

// ── helpers ───────────────────────────────────────────────────────────────────

function calcEtfFitSignal(premiumDiscount: number): SignalStatus {
  const abs = Math.abs(premiumDiscount);
  if (abs <= 0.03) return 'green';
  if (abs <= 0.08) return 'yellow';
  return 'red';
}

function calcHoldingSignal(changePercent: number): SignalStatus {
  if (changePercent > 1) return 'green';
  if (changePercent >= 0) return 'yellow';
  return 'red';
}

function calcOverallFitSignal(
  pdSig: SignalStatus,
  etfCompSig: SignalStatus,
  holdingsGreen: number,
  totalHoldings: number,
): SignalStatus {
  const signals: SignalStatus[] = [pdSig, etfCompSig];
  if (holdingsGreen >= totalHoldings / 2) signals.push('green');
  else signals.push('red');
  const greenCount = signals.filter((s) => s === 'green').length;
  if (greenCount >= 2) return 'green';
  if (greenCount === 1) return 'yellow';
  return 'red';
}

// ── component ─────────────────────────────────────────────────────────────────

export default function EtfDetailPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();

  const etf = MOCK_ETF_DETAILS[code ?? ''];

  if (!etf) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 px-4">
        <span className="text-4xl">🔍</span>
        <p className="text-white">找不到 ETF 代號：{code}</p>
        <button onClick={() => navigate('/etf')} className="text-blue-400 text-sm">← 返回 ETF 列表</button>
      </div>
    );
  }

  const isPositive = etf.changePercent >= 0;
  const pd = etf.premiumDiscount;
  const pdSig = calcEtfFitSignal(pd);

  const etf981 = MOCK_MARKET_DATA.keyEtfs.etfs.find((e) => e.name === '00981A');
  const etf50  = MOCK_MARKET_DATA.keyEtfs.etfs.find((e) => e.name === '0050');
  const etf00981AChange = etf981?.changePercent ?? 0;
  const etf0050Change   = etf50?.changePercent ?? 0;
  const etfDiff = etf00981AChange - etf0050Change;
  const etfCompSig: SignalStatus = etfDiff > 0 ? 'green' : etfDiff === 0 ? 'yellow' : 'red';

  const holdingsGreen = etf.topHoldings.filter((h) => calcHoldingSignal(h.changePercent) === 'green').length;
  const overallSig = calcOverallFitSignal(pdSig, etfCompSig, holdingsGreen, etf.topHoldings.length);

  const overallConfig: Record<SignalStatus, { label: string; color: string }> = {
    green:  { label: '目前適合買入', color: '#22c55e' },
    yellow: { label: '觀察中',       color: '#eab308' },
    red:    { label: '暫不適合',      color: '#ef4444' },
  };

  const returnDiff = etf.monthlyReturn - etf.indexMonthlyReturn;

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto pb-28">

      {/* Back + Header */}
      <div>
        <button
          onClick={() => navigate('/etf')}
          className="text-sm mb-3 flex items-center gap-1"
          style={{ color: '#A0A0A0' }}
        >
          ← ETF 列表
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-xl font-bold text-white">{etf.name}</h1>
              <span className="text-sm" style={{ color: '#707070' }}>{etf.fullName}</span>
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-white">${etf.price.toFixed(1)}</span>
              <span className="text-base font-semibold" style={{ color: isPositive ? '#22c55e' : '#ef4444' }}>
                {isPositive ? '+' : ''}{etf.changePercent.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{
                  backgroundColor: Math.abs(pd) <= 0.03 ? '#0d2e1a' : Math.abs(pd) <= 0.08 ? '#2a2000' : '#2a0a0a',
                  color: Math.abs(pd) <= 0.03 ? '#22c55e' : Math.abs(pd) <= 0.08 ? '#eab308' : '#ef4444',
                }}
              >
                折溢價 {pd >= 0 ? '+' : ''}{pd.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 追蹤表現 */}
      <DetailSection title="追蹤表現">
        <div className="px-4 py-3 flex flex-col gap-2">
          <div className="flex items-center justify-between py-1">
            <span className="text-xs text-white">ETF 本月報酬</span>
            <span className="text-sm font-bold" style={{ color: etf.monthlyReturn >= 0 ? '#22c55e' : '#ef4444' }}>
              {etf.monthlyReturn >= 0 ? '+' : ''}{etf.monthlyReturn.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-t" style={{ borderColor: '#2a2a2a' }}>
            <span className="text-xs text-white">指數本月報酬</span>
            <span className="text-sm font-bold" style={{ color: etf.indexMonthlyReturn >= 0 ? '#22c55e' : '#ef4444' }}>
              {etf.indexMonthlyReturn >= 0 ? '+' : ''}{etf.indexMonthlyReturn.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-t" style={{ borderColor: '#2a2a2a' }}>
            <span className="text-xs" style={{ color: '#A0A0A0' }}>追蹤差距</span>
            <span className="text-xs" style={{ color: Math.abs(returnDiff) <= 0.2 ? '#22c55e' : '#eab308' }}>
              {returnDiff >= 0 ? '+' : ''}{returnDiff.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-t" style={{ borderColor: '#2a2a2a' }}>
            <span className="text-xs" style={{ color: '#A0A0A0' }}>追蹤誤差（年化）</span>
            <span className="text-xs text-white">{etf.trackingError.toFixed(2)}%</span>
          </div>
        </div>
      </DetailSection>

      {/* 資金輪動信號 */}
      <DetailSection title="資金輪動信號">
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm text-white">00981A vs 0050</p>
            <p className="text-xs mt-0.5" style={{ color: '#707070' }}>
              00981A {etf00981AChange >= 0 ? '+' : ''}{etf00981AChange.toFixed(1)}% ／
              0050 {etf0050Change >= 0 ? '+' : ''}{etf0050Change.toFixed(1)}%
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: '#A0A0A0' }}>
              差 {etfDiff >= 0 ? '+' : ''}{etfDiff.toFixed(1)}%
            </span>
            <SignalDot status={etfCompSig} size="md" />
          </div>
        </div>
      </DetailSection>

      {/* 前5大成份股 */}
      <DetailSection title="前5大成份股">
        <div className="flex flex-col">
          {etf.topHoldings.map((h, i) => {
            const hSig = calcHoldingSignal(h.changePercent);
            const hPositive = h.changePercent >= 0;
            return (
              <div
                key={h.code}
                className={`px-4 py-3 flex items-center justify-between ${i > 0 ? 'border-t' : ''}`}
                style={{ borderColor: '#2a2a2a' }}
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-medium text-white">{h.name}</span>
                    <span className="text-xs" style={{ color: '#707070' }}>{h.code}</span>
                  </div>
                  <span className="text-xs" style={{ color: '#A0A0A0' }}>
                    權重 {h.weight.toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold" style={{ color: hPositive ? '#22c55e' : '#ef4444' }}>
                    {hPositive ? '+' : ''}{h.changePercent.toFixed(1)}%
                  </span>
                  <SignalDot status={hSig} size="sm" />
                </div>
              </div>
            );
          })}
        </div>
      </DetailSection>

      {/* 整體適合度 */}
      <DetailSection title="整體適合度">
        <div
          className="mx-4 my-3 rounded-xl px-4 py-3 flex items-center justify-between"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          <div className="flex items-center gap-3">
            <SignalDot status={overallSig} size="lg" />
            <div>
              <div className="text-sm font-bold" style={{ color: overallConfig[overallSig].color }}>
                {overallConfig[overallSig].label}
              </div>
              <div className="text-xs mt-0.5" style={{ color: '#707070' }}>
                折溢價 · 資金輪動 · 成份股強度
              </div>
            </div>
          </div>
        </div>
      </DetailSection>

    </div>
  );
}
