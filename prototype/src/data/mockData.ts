import type { MarketDashboardData, SectorData, WatchlistStock, StockDetail, EtfDetail } from '../types/market';

// Mock data simulating a 5/5 bullish scenario.
// Replace this with an API call in the next change.
export const MOCK_MARKET_DATA: MarketDashboardData = {
  taifexNight: {
    changePercent: 0.85, // >+0.5% → 🟢
    pointChange: 152,
  },
  foreignShort: {
    netShortContracts: 34403, // <38,000 → 🟢 低水位（直雲親述：38,000 口以內為低水位）
  },
  foreignCash: {
    netBuySellBillion: 288, // +288 億 → 🟢 大買
  },
  keyEtfs: {
    etfs: [
      { name: '00981A', changePercent: 1.3, isActive: true },
      { name: '00982A', changePercent: 1.5, isActive: true },
      { name: '0050',   changePercent: 0.9, isActive: false },
    ],
    // 平均 (1.3+1.5+0.9)/3 = 1.23 → 🟢
  },
  taiguang: {
    dailyChangePercent: 2.1,
    isNearHigh: true, // 台光電 creating new high → 🟢 投信資金標誌
  },
  nasdaqFutures: {
    changePercent: 1.2, // >+0.5% → 🟢（直雲：那斯達克期貨漲 = 次日亞洲盤開盤方向參考）
  },
  updatedAt: '14:30',
};

// ── 族群溫度 Mock Data ────────────────────────────────────────────────────────
// 按族群代表股今日漲幅降序排列，電源管理領漲

export const MOCK_SECTORS: SectorData[] = [
  {
    id: 'power',
    name: '電源管理',
    leader: { name: '台達電', code: '2308', changePercent: 3.2 },
    subStocks: [
      { name: '光寶科', code: '2301', changePercent: 2.1 },
      { name: '碩禾', code: '3691', changePercent: 1.8 },
    ],
  },
  {
    id: 'ai-server',
    name: 'AI 伺服器',
    leader: { name: '廣達', code: '2382', changePercent: 2.5 },
    subStocks: [
      { name: '緯創', code: '3231', changePercent: 1.9 },
      { name: '英業達', code: '2356', changePercent: 1.2 },
    ],
  },
  {
    id: 'cooling',
    name: '散熱',
    leader: { name: '奇鋐', code: '3017', changePercent: 2.1 },
    subStocks: [
      { name: '超眾', code: '6230', changePercent: 1.4 },
      { name: '雙鴻', code: '3324', changePercent: 0.9 },
    ],
  },
  {
    id: 'pcb',
    name: 'PCB',
    leader: { name: '台光電', code: '2383', changePercent: 2.1 },
    subStocks: [
      { name: '聯茂', code: '6213', changePercent: 1.5 },
      { name: '金像電', code: '2368', changePercent: 0.7 },
    ],
  },
  {
    id: 'drill',
    name: '鑽針',
    leader: { name: '尖點', code: '6016', changePercent: 1.3 },
    subStocks: [
      { name: '凱崴', code: '3017', changePercent: 0.8 },
    ],
  },
  {
    id: 'memory',
    name: '記憶體',
    leader: { name: '南亞科', code: '2408', changePercent: 0.6 },
    subStocks: [
      { name: '華邦電', code: '2344', changePercent: 0.3 },
      { name: '旺宏', code: '2337', changePercent: -0.2 },
    ],
  },
  {
    id: 'semiconductor',
    name: '半導體',
    leader: { name: '聯電', code: '2303', changePercent: 0.2 },
    subStocks: [
      { name: '世界先進', code: '5347', changePercent: 0.5 },
      { name: '力積電', code: '6770', changePercent: -0.3 },
    ],
  },
  {
    id: 'shipping',
    name: '航運',
    leader: { name: '長榮', code: '2603', changePercent: -0.8 },
    subStocks: [
      { name: '陽明', code: '2609', changePercent: -1.1 },
      { name: '萬海', code: '2615', changePercent: -1.5 },
    ],
  },
];

// ── 個股追蹤清單 Mock Data ────────────────────────────────────────────────────

export const MOCK_WATCHLIST: WatchlistStock[] = [
  {
    name: '奇鋐', code: '3017', price: 285.0, changePercent: 2.1,
    isLeader: true, sectorName: '散熱',
    indicators: { itrust: { consecutiveBuyDays: 5 }, foreign: { netBuy: true }, volume: { ratio: 1.45 }, isDisposed: false },
  },
  {
    name: '廣達', code: '2382', price: 312.5, changePercent: 2.5,
    isLeader: true, sectorName: 'AI 伺服器',
    indicators: { itrust: { consecutiveBuyDays: 3 }, foreign: { netBuy: true }, volume: { ratio: 1.1 }, isDisposed: false },
  },
  {
    name: '台達電', code: '2308', price: 378.0, changePercent: 3.2,
    isLeader: true, sectorName: '電源管理',
    indicators: { itrust: { consecutiveBuyDays: 7 }, foreign: { netBuy: true }, volume: { ratio: 1.6 }, isDisposed: false },
  },
  {
    name: '台光電', code: '2383', price: 1180.0, changePercent: 2.1,
    isLeader: true, sectorName: 'PCB',
    indicators: { itrust: { consecutiveBuyDays: 4 }, foreign: { netBuy: false }, volume: { ratio: 1.3 }, isDisposed: false },
  },
  {
    name: '尖點', code: '6016', price: 156.5, changePercent: 1.3,
    isLeader: true, sectorName: '鑽針',
    indicators: { itrust: { consecutiveBuyDays: 2 }, foreign: { netBuy: false }, volume: { ratio: 0.75 }, isDisposed: false },
  },
];

// ── 個股詳情 Mock Data ────────────────────────────────────────────────────────

export const MOCK_STOCK_DETAILS: Record<string, StockDetail> = {
  '3017': {
    name: '奇鋐', code: '3017', price: 285.0, changePercent: 2.1,
    isLeader: true, sectorName: '散熱', pricePosition: 'mid',
    indicators: {
      itrust: { consecutiveBuyDays: 5 }, foreign: { netBuy: true },
      volume: { ratio: 1.45 }, isDisposed: false,
      proprietary: { netBuy: false },
    },
    monthlyEps: [
      { month: '2026/01', eps: 1.05, growthRate: 8.2 },
      { month: '2026/02', eps: 1.18, growthRate: 12.4 },
      { month: '2026/03', eps: 1.35, growthRate: 14.4 },
    ],
  },
  '2382': {
    name: '廣達', code: '2382', price: 312.5, changePercent: 2.5,
    isLeader: true, sectorName: 'AI 伺服器', pricePosition: 'near-high',
    indicators: {
      itrust: { consecutiveBuyDays: 3 }, foreign: { netBuy: true },
      volume: { ratio: 1.1 }, isDisposed: false,
      proprietary: { netBuy: true },
    },
    monthlyEps: [
      { month: '2026/01', eps: 2.10, growthRate: 5.0 },
      { month: '2026/02', eps: 2.35, growthRate: 11.9 },
      { month: '2026/03', eps: 2.58, growthRate: 9.8 },
    ],
  },
  '2308': {
    name: '台達電', code: '2308', price: 378.0, changePercent: 3.2,
    isLeader: true, sectorName: '電源管理', pricePosition: 'near-high',
    indicators: {
      itrust: { consecutiveBuyDays: 7 }, foreign: { netBuy: true },
      volume: { ratio: 1.6 }, isDisposed: false,
      proprietary: { netBuy: true },
    },
    monthlyEps: [
      { month: '2026/01', eps: 3.20, growthRate: 6.7 },
      { month: '2026/02', eps: 3.55, growthRate: 10.9 },
      { month: '2026/03', eps: 3.90, growthRate: 9.9 },
    ],
  },
  '2383': {
    name: '台光電', code: '2383', price: 1180.0, changePercent: 2.1,
    isLeader: true, sectorName: 'PCB', pricePosition: 'mid',
    indicators: {
      itrust: { consecutiveBuyDays: 4 }, foreign: { netBuy: false },
      volume: { ratio: 1.3 }, isDisposed: false,
      proprietary: { netBuy: false },
    },
    monthlyEps: [
      { month: '2026/01', eps: 5.50, growthRate: 3.8 },
      { month: '2026/02', eps: 5.80, growthRate: 5.5 },
      { month: '2026/03', eps: 6.10, growthRate: 5.2 },
    ],
  },
  '6016': {
    name: '尖點', code: '6016', price: 156.5, changePercent: 1.3,
    isLeader: true, sectorName: '鑽針', pricePosition: 'near-low',
    indicators: {
      itrust: { consecutiveBuyDays: 2 }, foreign: { netBuy: false },
      volume: { ratio: 0.75 }, isDisposed: false,
      proprietary: { netBuy: false },
    },
    monthlyEps: [
      { month: '2026/01', eps: 0.85, growthRate: -2.3 },
      { month: '2026/02', eps: 0.90, growthRate: 5.9 },
      { month: '2026/03', eps: 0.95, growthRate: 5.6 },
    ],
  },
};

// ── ETF Mock Data ─────────────────────────────────────────────────────────────

export const MOCK_ETF_LIST: EtfDetail[] = [
  {
    name: '0050', fullName: '元大台灣50',
    price: 182.5, changePercent: 0.9, premiumDiscount: 0.02,
    trackingError: 0.12, monthlyReturn: 2.1, indexMonthlyReturn: 2.0,
    topHoldings: [
      { name: '台積電', code: '2330', weight: 35.2, changePercent: 0.5 },
      { name: '鴻海', code: '2317', weight: 5.8, changePercent: 1.2 },
      { name: '聯發科', code: '2454', weight: 5.1, changePercent: 0.8 },
      { name: '台達電', code: '2308', weight: 3.2, changePercent: 3.2 },
      { name: '廣達', code: '2382', weight: 2.8, changePercent: 2.5 },
    ],
  },
  {
    name: '006208', fullName: '富邦台50',
    price: 102.3, changePercent: 0.8, premiumDiscount: 0.01,
    trackingError: 0.10, monthlyReturn: 2.0, indexMonthlyReturn: 2.0,
    topHoldings: [
      { name: '台積電', code: '2330', weight: 35.0, changePercent: 0.5 },
      { name: '鴻海', code: '2317', weight: 5.9, changePercent: 1.2 },
      { name: '聯發科', code: '2454', weight: 5.2, changePercent: 0.8 },
      { name: '台達電', code: '2308', weight: 3.1, changePercent: 3.2 },
      { name: '廣達', code: '2382', weight: 2.9, changePercent: 2.5 },
    ],
  },
  {
    name: '00981A', fullName: '元大中型100',
    price: 45.2, changePercent: 1.3, premiumDiscount: 0.05,
    trackingError: 0.18, monthlyReturn: 3.2, indexMonthlyReturn: 3.0,
    topHoldings: [
      { name: '奇鋐', code: '3017', weight: 8.5, changePercent: 2.1 },
      { name: '廣達', code: '2382', weight: 7.2, changePercent: 2.5 },
      { name: '台達電', code: '2308', weight: 6.8, changePercent: 3.2 },
      { name: '台光電', code: '2383', weight: 5.5, changePercent: 2.1 },
      { name: '尖點', code: '6016', weight: 3.2, changePercent: 1.3 },
    ],
  },
  {
    name: '00933B', fullName: '中信台灣智慧50',
    price: 20.1, changePercent: 1.1, premiumDiscount: 0.08,
    trackingError: 0.25, monthlyReturn: 2.8, indexMonthlyReturn: 2.5,
    topHoldings: [
      { name: '台積電', code: '2330', weight: 20.0, changePercent: 0.5 },
      { name: '鴻海', code: '2317', weight: 8.5, changePercent: 1.2 },
      { name: '聯發科', code: '2454', weight: 7.2, changePercent: 0.8 },
      { name: '廣達', code: '2382', weight: 5.1, changePercent: 2.5 },
      { name: '台達電', code: '2308', weight: 4.8, changePercent: 3.2 },
    ],
  },
];

export const MOCK_ETF_DETAILS: Record<string, EtfDetail> =
  Object.fromEntries(MOCK_ETF_LIST.map((e) => [e.name, e]));
