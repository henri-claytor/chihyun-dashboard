// Market Dashboard TypeScript Interfaces
// These define the expected shape of API responses.
// Mock data currently uses these; replace data layer calls with API fetches later.

export interface TaifexNightData {
  changePercent: number; // e.g. 0.85 means +0.85%
  pointChange: number;   // e.g. 152 means +152 points
}

// 外資台指期淨空單（口數）— 直雲：38,000 口以內為低水位（看多）
export interface ForeignShortData {
  netShortContracts: number; // e.g. 34403
}

// 外資現貨買超/賣超（億元）— 直雲幾乎每篇貼文都會提
export interface ForeignCashData {
  netBuySellBillion: number; // 正=買超, 負=賣超. e.g. +317 or -580
}

// 重要市場 ETF 表現 — 主動式 ETF（00981A、00982A...）與 0050 的當日漲跌
export interface KeyEtfItem {
  name: string;          // e.g. "00981A"
  changePercent: number; // daily change %
  isActive: boolean;     // true=主動式, false=被動式（如 0050）
}

export interface KeyEtfsData {
  etfs: KeyEtfItem[]; // 主要追蹤列表，至少 2 檔
}

export interface TaiguangSignalData {
  dailyChangePercent: number; // e.g. 2.1 means +2.1%
  isNearHigh: boolean;        // whether making new N-day high
}

// 那斯達克期貨 — 直雲用來判斷次日亞洲盤開盤方向
export interface NasdaqFuturesData {
  changePercent: number; // e.g. 1.2 means +1.2%
}

// Aggregated market dashboard payload
export interface MarketDashboardData {
  taifexNight: TaifexNightData;
  foreignShort: ForeignShortData;
  foreignCash: ForeignCashData;
  keyEtfs: KeyEtfsData;
  taiguang: TaiguangSignalData;
  nasdaqFutures: NasdaqFuturesData;
  updatedAt: string; // "HH:MM" display string
}

export type SignalStatus = 'green' | 'yellow' | 'red';

// ── 族群溫度 ──────────────────────────────────────────────────────────────────

export interface SubStock {
  name: string;
  code: string;
  changePercent: number; // e.g. 1.5 means +1.5%
}

export interface SectorData {
  id: string;   // kebab-case identifier
  name: string; // display name, e.g. "電源管理"
  leader: {
    name: string;
    code: string;
    changePercent: number;
  };
  subStocks: SubStock[]; // 2–3 other stocks in the same sector
}

// ── 個股追蹤清單 ──────────────────────────────────────────────────────────────

export interface WatchlistIndicators {
  itrust: { consecutiveBuyDays: number }; // >3=green, 1–3=yellow, ≤0=red
  foreign: { netBuy: boolean };            // true=green, false=red
  volume: { ratio: number };               // today/5dayAvg; >1.2=green, 0.8–1.2=yellow, <0.8=red
  isDisposed: boolean;                     // false=green, true=red
}

export interface WatchlistStock {
  name: string;
  code: string;
  price: number;          // e.g. 285.0
  changePercent: number;  // e.g. 2.3 means +2.3%
  isLeader: boolean;      // true = 族群一哥
  sectorName: string;
  indicators: WatchlistIndicators;
}

// ── 個股詳情（StockDetailPage） ───────────────────────────────────────────────

export interface MonthlyEps {
  month: string;       // e.g. "2026/01"
  eps: number;         // e.g. 1.25
  growthRate: number;  // MoM % e.g. 12.5 means +12.5%
}

export type PricePosition = 'near-high' | 'mid' | 'near-low';

export interface StockDetail {
  name: string;
  code: string;
  price: number;
  changePercent: number;
  isLeader: boolean;
  sectorName: string;
  indicators: WatchlistIndicators & {
    proprietary: { netBuy: boolean }; // 自營商
  };
  monthlyEps: MonthlyEps[];    // 近 3 個月
  pricePosition: PricePosition;
}

// ── ETF 詳情（EtfDetailPage） ─────────────────────────────────────────────────

export interface EtfHolding {
  name: string;
  code: string;
  weight: number;         // 持股比例 % e.g. 8.5
  changePercent: number;  // 今日漲跌
}

export interface EtfDetail {
  name: string;      // e.g. "00981A"
  fullName: string;  // e.g. "元大中型100"
  price: number;
  changePercent: number;
  premiumDiscount: number;     // 折溢價 % (正=溢價, 負=折價)
  trackingError: number;       // 追蹤誤差 % (月)
  monthlyReturn: number;       // 本月報酬 %
  indexMonthlyReturn: number;  // 追蹤指數本月報酬 %
  topHoldings: EtfHolding[];  // 前5大持股
}
