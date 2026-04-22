import type { MarketDashboardData, SignalStatus } from '../types/market';
import {
  calcFuturesNightSignal,
  calcForeignShortSignal,
  calcForeignCashSignal,
  calcKeyEtfsSignal,
  calcCompositeSignal,
  countGreenSignals,
} from '../utils/signals';
import SignalDot from './SignalDot';

// ── helpers ───────────────────────────────────────────────────────────────────

function fmtChange(v: number, decimals = 1): string {
  return (v >= 0 ? '+' : '') + v.toFixed(decimals) + '%';
}

function fmtBillion(v: number): string {
  return (v >= 0 ? '+' : '') + v.toLocaleString('en-US') + '億';
}

const COMPOSITE_LABEL: Record<SignalStatus, string> = {
  green:  '多頭',
  yellow: '觀望',
  red:    '空頭',
};

const COMPOSITE_COLOR: Record<SignalStatus, string> = {
  green:  '#22c55e',
  yellow: '#eab308',
  red:    '#ef4444',
};

// ── sub-component ─────────────────────────────────────────────────────────────

interface KpiRowProps {
  icon: string;
  label: string;
  primary: string;
  secondary?: string;
  status: SignalStatus;
  primaryColor?: string;
}

function KpiRow({ icon, label, primary, secondary, status, primaryColor }: KpiRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <span className="text-base w-6 text-center flex-shrink-0">{icon}</span>
      <span className="text-xs flex-shrink-0 w-24" style={{ color: '#A0A0A0' }}>{label}</span>
      <div className="flex-1 flex items-baseline gap-1.5">
        <span
          className="text-sm font-semibold"
          style={{ color: primaryColor ?? 'white' }}
        >
          {primary}
        </span>
        {secondary && (
          <span className="text-xs" style={{ color: '#707070' }}>{secondary}</span>
        )}
      </div>
      <SignalDot status={status} size="sm" />
    </div>
  );
}

// ── main component ────────────────────────────────────────────────────────────

interface MarketKpiPanelProps {
  data: MarketDashboardData;
}

export default function MarketKpiPanel({ data }: MarketKpiPanelProps) {
  const foreignSig = calcForeignShortSignal(data.foreignShort);
  const cashSig    = calcForeignCashSignal(data.foreignCash);
  const nightSig   = calcFuturesNightSignal(data.taifexNight);
  const etfsSig    = calcKeyEtfsSignal(data.keyEtfs);

  const allSigs    = [foreignSig, cashSig, nightSig, etfsSig];
  const composite  = calcCompositeSignal(allSigs);
  const greenCount = countGreenSignals(allSigs);

  // ETF 平均漲幅
  const etfAvg = data.keyEtfs.etfs.length > 0
    ? data.keyEtfs.etfs.reduce((s, e) => s + e.changePercent, 0) / data.keyEtfs.etfs.length
    : 0;

  // ETF 顯示：僅列出主動式 ETF 的名稱（00981A、00982A...）
  const activeEtfNames = data.keyEtfs.etfs
    .filter((e) => e.isActive)
    .map((e) => e.name)
    .join(' / ');

  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>

      {/* 綜合結果列 */}
      <div className="flex items-center gap-3 px-4 py-3">
        <SignalDot status={composite} size="lg" />
        <div className="flex-1">
          <span className="text-base font-bold" style={{ color: COMPOSITE_COLOR[composite] }}>
            {COMPOSITE_LABEL[composite]}
          </span>
        </div>
        <span className="text-xs" style={{ color: '#A0A0A0' }}>
          {greenCount}/4 指標看多
        </span>
      </div>

      {/* 分隔線 + 4 個指標列 */}
      <div className="border-t" style={{ borderColor: '#2a2a2a' }}>

        {/* 外資空單 */}
        <KpiRow
          icon="🏦"
          label="外資空單"
          primary={`${data.foreignShort.netShortContracts.toLocaleString()}口`}
          secondary={data.foreignShort.netShortContracts < 38000 ? '低水位' :
                     data.foreignShort.netShortContracts <= 45000 ? '中性' : '高水位'}
          status={foreignSig}
        />

        {/* 外資現貨 */}
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <KpiRow
            icon="💰"
            label="外資現貨"
            primary={fmtBillion(data.foreignCash.netBuySellBillion)}
            secondary={data.foreignCash.netBuySellBillion > 0 ? '買超' : '賣超'}
            status={cashSig}
            primaryColor={data.foreignCash.netBuySellBillion >= 0 ? '#22c55e' : '#ef4444'}
          />
        </div>

        {/* 台指期夜盤 */}
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <KpiRow
            icon="🌙"
            label="台指期夜盤"
            primary={fmtChange(data.taifexNight.changePercent, 2)}
            secondary={`${data.taifexNight.pointChange >= 0 ? '+' : ''}${data.taifexNight.pointChange}點`}
            status={nightSig}
            primaryColor={data.taifexNight.changePercent >= 0 ? '#22c55e' : '#ef4444'}
          />
        </div>

        {/* 重要市場 ETF */}
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <KpiRow
            icon="📈"
            label="主動式 ETF"
            primary={`均${fmtChange(etfAvg)}`}
            secondary={activeEtfNames}
            status={etfsSig}
            primaryColor={etfAvg >= 0 ? '#22c55e' : '#ef4444'}
          />
        </div>

      </div>
    </div>
  );
}
