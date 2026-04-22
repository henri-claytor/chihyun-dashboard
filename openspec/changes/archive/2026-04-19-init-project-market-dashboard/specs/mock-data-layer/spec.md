## ADDED Requirements

### Requirement: TypeScript interfaces define market data shape
The system SHALL define TypeScript interfaces in `src/types/market.ts` that represent the expected API response structure for all market indicators on the 大盤體溫計 page.

Required interfaces:
- `OilPriceData` — price, dailyChangePercent, percentile3M
- `TaifexNightData` — changePercent, pointChange
- `ForeignShortData` — netShortContracts, historicalPercentile
- `BitcoinData` — price, dailyChangePercent
- `EtfComparisonData` — etf00981AChange, etf0050Change
- `TaiguangSignalData` — dailyChangePercent, isNearHigh
- `MarketDashboardData` — aggregates all of the above plus `updatedAt: string`

#### Scenario: Interfaces are importable
- **WHEN** a component imports from `src/types/market.ts`
- **THEN** TypeScript compiler resolves types without errors

---

### Requirement: Mock data constants match interface shapes
The system SHALL provide a `MOCK_MARKET_DATA` constant in `src/data/mockData.ts` of type `MarketDashboardData` with realistic hardcoded values.

Mock values SHALL include:
- Oil price: ~$82.50, daily +1.2%, percentile 72 (near high, 🔴)
- Taifex night: +0.85%, +152 points (🟢)
- Foreign short: 45,000 contracts, 28th percentile (🟢)
- Bitcoin: ~$94,200, daily -0.8% (🟢)
- 00981A: +1.3%, 0050: +0.9% (🟢)
- 台光電: +2.1%, isNearHigh: true (🟢)
- updatedAt: "14:30"

Result: 5/5 indicators green → composite signal = 🟢 多頭 5/5 指標看多

#### Scenario: Mock data produces bullish composite signal
- **WHEN** `MOCK_MARKET_DATA` is loaded
- **THEN** signal calculation results in 🟢 多頭 with "5/5 指標看多"

---

### Requirement: Signal calculation functions are pure and testable
The system SHALL implement signal calculation utilities in `src/utils/signals.ts` as pure functions, each accepting typed data and returning a `SignalStatus` ('green' | 'yellow' | 'red').

Required functions:
- `calcOilSignal(data: OilPriceData): SignalStatus`
- `calcFuturesNightSignal(data: TaifexNightData): SignalStatus`
- `calcForeignShortSignal(data: ForeignShortData): SignalStatus`
- `calcBitcoinSignal(data: BitcoinData, twIndexChange: number): SignalStatus`
- `calcEtfComparisonSignal(data: EtfComparisonData): SignalStatus`
- `calcCompositeSignal(signals: SignalStatus[]): SignalStatus`

#### Scenario: Oil signal returns red when percentile exceeds 85
- **WHEN** `calcOilSignal({ percentile3M: 90, ... })`
- **THEN** returns `'red'`

#### Scenario: Composite signal returns green when 3+ are green
- **WHEN** `calcCompositeSignal(['green', 'green', 'green', 'red', 'yellow'])`
- **THEN** returns `'green'`

#### Scenario: Composite signal returns red when fewer than 2 are green
- **WHEN** `calcCompositeSignal(['red', 'red', 'red', 'yellow', 'red'])`
- **THEN** returns `'red'`
