import type {
  TaifexNightData,
  ForeignShortData,
  ForeignCashData,
  KeyEtfsData,
  WatchlistIndicators,
  SignalStatus,
} from '../types/market';

/**
 * 台指期夜盤燈號
 * >+0.5% → 🟢 / -0.5%~+0.5% → 🟡 / <-0.5% → 🔴
 */
export function calcFuturesNightSignal(data: TaifexNightData): SignalStatus {
  if (data.changePercent > 0.5) return 'green';
  if (data.changePercent < -0.5) return 'red';
  return 'yellow';
}

/**
 * 外資台指期空單燈號（依直雲親述「38,000 口以內為低水位」邏輯）
 * <38,000 口 → 🟢（低水位，看多）
 * 38,000–45,000 口 → 🟡（中性）
 * >45,000 口 → 🔴（高水位，外資看空）
 */
export function calcForeignShortSignal(data: ForeignShortData): SignalStatus {
  if (data.netShortContracts < 38000) return 'green';
  if (data.netShortContracts <= 45000) return 'yellow';
  return 'red';
}

/**
 * 外資現貨買超/賣超燈號（億元）
 * >+100 億 → 🟢 大買 / -100 ~ +100 億 → 🟡 持平 / <-100 億 → 🔴 大賣
 */
export function calcForeignCashSignal(data: ForeignCashData): SignalStatus {
  if (data.netBuySellBillion > 100) return 'green';
  if (data.netBuySellBillion >= -100) return 'yellow';
  return 'red';
}

/**
 * 重要市場 ETF 燈號
 * 計算所有 ETF 當日漲跌平均：
 *   平均 >+1% → 🟢（台股強勢）
 *   0 ~ +1% → 🟡（中性）
 *   <0% → 🔴（弱勢）
 */
export function calcKeyEtfsSignal(data: KeyEtfsData): SignalStatus {
  if (data.etfs.length === 0) return 'yellow';
  const avg = data.etfs.reduce((s, e) => s + e.changePercent, 0) / data.etfs.length;
  if (avg > 1) return 'green';
  if (avg >= 0) return 'yellow';
  return 'red';
}

/**
 * 綜合燈號（4 指標制）
 * ≥3/4 green → 🟢 多頭 / 2/4 green → 🟡 觀望 / <2 green → 🔴 空頭
 */
export function calcCompositeSignal(signals: SignalStatus[]): SignalStatus {
  const greenCount = signals.filter((s) => s === 'green').length;
  if (greenCount >= 3) return 'green';
  if (greenCount === 2) return 'yellow';
  return 'red';
}

/** 計算 N 個 KPI 中 green 的數量 */
export function countGreenSignals(signals: SignalStatus[]): number {
  return signals.filter((s) => s === 'green').length;
}

// ── 族群溫度 ──────────────────────────────────────────────────────────────────

/**
 * 族群代表股燈號
 * >+2% → 🟢 強勢 / 0~+2% → 🟡 中性 / <0% → 🔴 弱勢
 */
export function calcSectorSignal(changePercent: number): SignalStatus {
  if (changePercent > 2) return 'green';
  if (changePercent >= 0) return 'yellow';
  return 'red';
}

// ── 個股追蹤清單 ──────────────────────────────────────────────────────────────

/**
 * 投信連續買超天數燈號
 * >3 天 → 🟢 / 1~3 天 → 🟡 / ≤0（賣超）→ 🔴
 */
export function calcItrustSignal(days: number): SignalStatus {
  if (days > 3) return 'green';
  if (days >= 1) return 'yellow';
  return 'red';
}

/**
 * 成交量比燈號（今日量 / 5日均量）
 * >1.2 → 🟢 放量 / 0.8~1.2 → 🟡 正常 / <0.8 → 🔴 縮量
 */
export function calcVolumeSignal(ratio: number): SignalStatus {
  if (ratio > 1.2) return 'green';
  if (ratio >= 0.8) return 'yellow';
  return 'red';
}

/**
 * 個股綜合進場燈（4 指標）
 * ≥3 green → 🟢 / 2 green → 🟡 / <2 green → 🔴
 */
export function calcWatchlistComposite(ind: WatchlistIndicators): SignalStatus {
  const signals: SignalStatus[] = [
    calcItrustSignal(ind.itrust.consecutiveBuyDays),
    ind.foreign.netBuy ? 'green' : 'red',
    calcVolumeSignal(ind.volume.ratio),
    ind.isDisposed ? 'red' : 'green',
  ];
  const greenCount = signals.filter((s) => s === 'green').length;
  if (greenCount >= 3) return 'green';
  if (greenCount === 2) return 'yellow';
  return 'red';
}

/**
 * 進場評分燈號（Checklist）
 * ≥5/7 → 🟢 / 3~4 → 🟡 / <3 → 🔴
 */
export function calcChecklistSignal(checkedCount: number): SignalStatus {
  if (checkedCount >= 5) return 'green';
  if (checkedCount >= 3) return 'yellow';
  return 'red';
}
