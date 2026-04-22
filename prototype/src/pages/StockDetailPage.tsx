import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_STOCK_DETAILS } from '../data/mockData';
import {
  calcItrustSignal,
  calcVolumeSignal,
  calcChecklistSignal,
} from '../utils/signals';
import type { SignalStatus } from '../types/market';
import SignalDot from '../components/SignalDot';
import DetailSection from '../components/DetailSection';
import IndicatorRow from '../components/IndicatorRow';
import EpsChart from '../components/EpsChart';

// ── helpers ───────────────────────────────────────────────────────────────────

const PRICE_POSITION_LABEL: Record<string, string> = {
  'near-high': '近3個月高點附近 ⚠️',
  'mid':       '中段整理區間',
  'near-low':  '近3個月低點附近',
};

const CHECKLIST_ITEMS = [
  '投信連買超過 3 日？',
  '外資買超？',
  '成交量放大（量比 > 1.2x）？',
  '非處置股？',
  '自結 EPS 趨勢成長？',
  '股價非在近高點？',
  '買紅不買綠（漲勢中買入）？',
];

// ── component ─────────────────────────────────────────────────────────────────

export default function StockDetailPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [condition7, setCondition7] = useState(false);

  const stock = MOCK_STOCK_DETAILS[code ?? ''];

  if (!stock) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 px-4">
        <span className="text-4xl">🔍</span>
        <p className="text-white">找不到股票代號：{code}</p>
        <button onClick={() => navigate('/stocks')} className="text-blue-400 text-sm">← 返回股票列表</button>
      </div>
    );
  }

  const { indicators: ind } = stock;
  const isPositive = stock.changePercent >= 0;

  // Auto signals (conditions 1-6)
  const itrustSig  = calcItrustSignal(ind.itrust.consecutiveBuyDays);
  const foreignSig: SignalStatus = ind.foreign.netBuy ? 'green' : 'red';
  const propSig: SignalStatus    = ind.proprietary.netBuy ? 'green' : 'red';
  const volumeSig  = calcVolumeSignal(ind.volume.ratio);
  const disposalSig: SignalStatus = ind.isDisposed ? 'red' : 'green';

  // EPS trend
  const epsAllPositive = stock.monthlyEps.every((d) => d.growthRate > 0);
  const epsSig: SignalStatus = epsAllPositive ? 'green' : stock.monthlyEps.some((d) => d.growthRate > 0) ? 'yellow' : 'red';

  // Price position signal (near-low or mid = green; near-high = yellow)
  const priceSig: SignalStatus = stock.pricePosition === 'near-high' ? 'yellow' : 'green';

  // Count auto-green (conditions 1-6)
  const autoSignals: SignalStatus[] = [itrustSig, foreignSig, volumeSig, disposalSig, epsSig, priceSig];
  const autoGreen = autoSignals.filter((s) => s === 'green').length;
  const totalScore = autoGreen + (condition7 ? 1 : 0);
  const scoreSignal = calcChecklistSignal(totalScore);

  const scoreConfig: Record<SignalStatus, { label: string; color: string }> = {
    green:  { label: '可考慮進場', color: '#22c55e' },
    yellow: { label: '再觀察',    color: '#eab308' },
    red:    { label: '條件不足',  color: '#ef4444' },
  };

  return (
    <div className="px-4 py-5 flex flex-col gap-4 max-w-md mx-auto pb-28">

      {/* Back + Header */}
      <div>
        <button
          onClick={() => navigate('/stocks')}
          className="text-sm mb-3 flex items-center gap-1"
          style={{ color: '#A0A0A0' }}
        >
          ← 股票列表
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-xl font-bold text-white">{stock.name}</h1>
              <span className="text-sm" style={{ color: '#707070' }}>{stock.code}</span>
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-white">${stock.price.toLocaleString()}</span>
              <span className="text-base font-semibold" style={{ color: isPositive ? '#22c55e' : '#ef4444' }}>
                {isPositive ? '+' : ''}{stock.changePercent.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#2a2a2a', color: '#A0A0A0' }}>
                {stock.sectorName}
              </span>
              {stock.isLeader && (
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#0d2e1a', color: '#22c55e' }}>
                  族群一哥 ✓
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 法人動向 */}
      <DetailSection title="法人動向">
        <IndicatorRow icon="🏛️" label="投信" status={itrustSig}
          detail={ind.itrust.consecutiveBuyDays > 0 ? `連買 ${ind.itrust.consecutiveBuyDays} 日` : '賣超'} />
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <IndicatorRow icon="🌐" label="外資" status={foreignSig} detail={ind.foreign.netBuy ? '買超' : '賣超'} />
        </div>
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <IndicatorRow icon="🏪" label="自營商" status={propSig} detail={ind.proprietary.netBuy ? '買超' : '賣超'} />
        </div>
      </DetailSection>

      {/* 量能狀態 */}
      <DetailSection title="量能狀態">
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm text-white">今日量比</p>
            <p className="text-xs" style={{ color: '#707070' }}>
              {ind.volume.ratio >= 1.2 ? '放量' : ind.volume.ratio >= 0.8 ? '正常' : '縮量'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-white">{ind.volume.ratio.toFixed(1)}x</span>
            <SignalDot status={volumeSig} size="md" />
          </div>
        </div>
      </DetailSection>

      {/* 自結 EPS */}
      <DetailSection title="自結 EPS（月）">
        <EpsChart data={stock.monthlyEps} />
      </DetailSection>

      {/* 風險提示 */}
      <DetailSection title="風險提示">
        <IndicatorRow
          icon="⚠️" label="處置狀態" status={disposalSig}
          detail={ind.isDisposed ? '處置中' : '正常'} />
        <div className="border-t" style={{ borderColor: '#2a2a2a' }}>
          <IndicatorRow
            icon="📍" label="股價位置" status={priceSig}
            detail={PRICE_POSITION_LABEL[stock.pricePosition]} />
        </div>
      </DetailSection>

      {/* 進場評分 */}
      <DetailSection title="進場評分">
        <div className="px-4 py-3 flex flex-col gap-2">
          {/* Auto conditions 1-6 (read-only) */}
          {[
            { label: CHECKLIST_ITEMS[0], signal: itrustSig },
            { label: CHECKLIST_ITEMS[1], signal: foreignSig },
            { label: CHECKLIST_ITEMS[2], signal: volumeSig },
            { label: CHECKLIST_ITEMS[3], signal: disposalSig },
            { label: CHECKLIST_ITEMS[4], signal: epsSig },
            { label: CHECKLIST_ITEMS[5], signal: priceSig },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-1">
              <span className="text-xs text-white pr-4">{item.label}</span>
              <SignalDot status={item.signal} size="sm" />
            </div>
          ))}

          {/* Condition 7 — manual toggle */}
          <button
            onClick={() => setCondition7((v) => !v)}
            className="flex items-center justify-between py-1 border-t"
            style={{ borderColor: '#2a2a2a' }}
          >
            <span className="text-xs text-white pr-4">{CHECKLIST_ITEMS[6]}</span>
            <div
              className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-colors"
              style={{
                backgroundColor: condition7 ? '#3b82f6' : 'transparent',
                borderColor: condition7 ? '#3b82f6' : '#606060',
              }}
            >
              {condition7 && <span className="text-white text-xs font-bold">✓</span>}
            </div>
          </button>
        </div>

        {/* Score bar */}
        <div
          className="mx-4 mb-4 rounded-xl px-4 py-3 flex items-center justify-between border-t"
          style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
        >
          <div className="flex items-center gap-3">
            <SignalDot status={scoreSignal} size="lg" />
            <div>
              <div className="text-sm font-bold" style={{ color: scoreConfig[scoreSignal].color }}>
                {totalScore}/{CHECKLIST_ITEMS.length} 條件符合
              </div>
              <div className="text-xs" style={{ color: '#707070' }}>{scoreConfig[scoreSignal].label}</div>
            </div>
          </div>
        </div>
      </DetailSection>

    </div>
  );
}
