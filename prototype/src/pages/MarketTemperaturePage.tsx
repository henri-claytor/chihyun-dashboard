import { MOCK_MARKET_DATA, MOCK_SECTORS } from '../data/mockData';
import MarketKpiPanel from '../components/MarketKpiPanel';

// ── helpers ───────────────────────────────────────────────────────────────────

function fmtChange(v: number, decimals = 1): string {
  return (v >= 0 ? '+' : '') + v.toFixed(decimals) + '%';
}

// ── component ─────────────────────────────────────────────────────────────────

export default function MarketTemperaturePage() {
  const d = MOCK_MARKET_DATA;

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto">

      {/* Page title */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-white">大盤體溫計</h1>
        <span className="text-xs" style={{ color: '#707070' }}>
          資料時間：{d.updatedAt}
        </span>
      </div>

      {/* ── 大盤指標緊湊面板 ──────────────────────────────────────────────── */}
      <MarketKpiPanel data={d} />

      {/* ── 今日族群概覽 ──────────────────────────────────────────────────── */}
      {(() => {
        const sorted = [...MOCK_SECTORS].sort((a, b) => b.leader.changePercent - a.leader.changePercent);
        const strongest = sorted[0];
        const weakest   = sorted[sorted.length - 1];
        return (
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>🔥</span>
                <div>
                  <span className="text-xs font-semibold" style={{ color: '#A0A0A0' }}>最強族群</span>
                  <p className="text-sm text-white">{strongest.name}</p>
                </div>
              </div>
              <span className="text-sm font-bold" style={{ color: '#22c55e' }}>
                +{strongest.leader.changePercent.toFixed(1)}%
              </span>
            </div>
            <div className="border-t px-4 py-3 flex items-center justify-between" style={{ borderColor: '#2a2a2a' }}>
              <div className="flex items-center gap-2">
                <span>❄️</span>
                <div>
                  <span className="text-xs font-semibold" style={{ color: '#A0A0A0' }}>最弱族群</span>
                  <p className="text-sm text-white">{weakest.name}</p>
                </div>
              </div>
              <span className="text-sm font-bold" style={{ color: weakest.leader.changePercent >= 0 ? '#22c55e' : '#ef4444' }}>
                {weakest.leader.changePercent >= 0 ? '+' : ''}{weakest.leader.changePercent.toFixed(1)}%
              </span>
            </div>
          </div>
        );
      })()}

      {/* ── 那斯達克期貨 signal row（輔助訊號，不計入 4KPI 分數）────────── */}
      {(() => {
        const nq = d.nasdaqFutures.changePercent;
        const nqColor = nq > 0.5 ? '#22c55e' : nq < -0.5 ? '#ef4444' : '#eab308';
        const nqDot   = nq > 0.5 ? '🟢' : nq < -0.5 ? '🔴' : '🟡';
        return (
          <div
            className="rounded-2xl px-4 py-3 flex items-center gap-3"
            style={{ backgroundColor: '#202020' }}
          >
            <span className="text-xl">🇺🇸</span>
            <div className="flex flex-col flex-1 gap-0.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-white">那斯達克期貨</span>
                <span className="text-sm font-semibold" style={{ color: nqColor }}>
                  {fmtChange(nq)}
                </span>
                <span className="text-xs">{nqDot}</span>
              </div>
              <p className="text-xs" style={{ color: '#707070' }}>
                那斯達克期貨漲跌 = 次日亞洲盤開盤方向參考
              </p>
            </div>
          </div>
        );
      })()}

      {/* ── 台光電 signal row ─────────────────────────────────────────────── */}
      <div
        className="rounded-2xl px-4 py-3 flex items-center gap-3"
        style={{ backgroundColor: '#202020' }}
      >
        <span className="text-xl">⚡</span>
        <div className="flex flex-col flex-1 gap-0.5">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white">台光電</span>
            <span
              className="text-sm font-semibold"
              style={{ color: d.taiguang.dailyChangePercent >= 0 ? '#22c55e' : '#ef4444' }}
            >
              {fmtChange(d.taiguang.dailyChangePercent)}
            </span>
            {d.taiguang.isNearHigh && (
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: '#0d2e1a', color: '#22c55e' }}
              >
                🟢 創近高
              </span>
            )}
          </div>
          <p className="text-xs" style={{ color: '#707070' }}>
            台光電創高 = 投信有資金拱台股的標誌
          </p>
        </div>
      </div>

    </div>
  );
}
