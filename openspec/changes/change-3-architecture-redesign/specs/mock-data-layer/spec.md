## MODIFIED Requirements

### Requirement: Mock data constants match interface shapes
The system SHALL extend `src/types/market.ts` and `src/data/mockData.ts` with new interfaces and constants for stock detail and ETF detail pages.

**New interfaces to add to `market.ts`:**

```ts
// 月度自結 EPS 資料點
interface MonthlyEps {
  month: string;       // e.g. "2026/01"
  eps: number;         // e.g. 1.25
  growthRate: number;  // MoM % e.g. 12.5
}

// 個股完整詳情（供 StockDetailPage 使用）
interface StockDetail {
  name: string; code: string;
  price: number; changePercent: number;
  isLeader: boolean; sectorName: string;
  indicators: WatchlistIndicators;      // 複用 Change 2 定義
  monthlyEps: MonthlyEps[];             // 近 3 個月
  pricePosition: 'near-high' | 'mid' | 'near-low'; // 股價相對位置
}

// ETF 成份股
interface EtfHolding {
  name: string; code: string;
  weight: number;          // 持股比例 % e.g. 8.5
  changePercent: number;   // 今日漲跌
}

// ETF 完整詳情
interface EtfDetail {
  name: string; code: string; fullName: string;
  price: number; changePercent: number;
  premiumDiscount: number;     // 折溢價 % (正=溢價, 負=折價)
  trackingError: number;       // 追蹤誤差 % (月)
  monthlyReturn: number;       // 本月報酬 %
  indexMonthlyReturn: number;  // 追蹤指數本月報酬 %
  topHoldings: EtfHolding[];  // 前5大持股
}
```

**New mock constants:**
- `MOCK_STOCK_DETAILS: Record<string, StockDetail>` — key by stock code, 5 stocks: 3017/2382/2308/2383/6016
- `MOCK_ETF_LIST: EtfDetail[]` — 4 ETFs: 0050/006208/00981A/00933B
- `MOCK_ETF_DETAILS: Record<string, EtfDetail>` — key by ETF code

#### Scenario: StockDetail for 奇鋐 has all required fields
- **WHEN** `MOCK_STOCK_DETAILS['3017']` is accessed
- **THEN** it contains name, code, price, indicators, monthlyEps (3 entries), pricePosition

#### Scenario: EtfDetail for 00981A has top holdings
- **WHEN** `MOCK_ETF_DETAILS['00981A']` is accessed
- **THEN** topHoldings has 5 entries with name, code, weight, changePercent
