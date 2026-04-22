## MODIFIED Requirements

### Requirement: Mock data constants match interface shapes
The system SHALL extend `src/types/market.ts` with new interfaces and `src/data/mockData.ts` with new constants.

**New interfaces to add to `market.ts`:**

```ts
interface SubStock {
  name: string; code: string; changePercent: number;
}
interface SectorData {
  id: string; name: string;
  leader: { name: string; code: string; changePercent: number };
  subStocks: SubStock[];
}
interface WatchlistIndicators {
  itrust: { consecutiveBuyDays: number }; // >3=green, 1-3=yellow, <=0=red
  foreign: { netBuy: boolean };            // true=green, false=red
  volume: { ratio: number };               // >1.2=green, 0.8-1.2=yellow, <0.8=red
  isDisposed: boolean;                     // false=green, true=red
}
interface WatchlistStock {
  name: string; code: string;
  price: number; changePercent: number;
  isLeader: boolean;
  indicators: WatchlistIndicators;
}
```

**New mock constants to add to `mockData.ts`:**
- `MOCK_SECTORS: SectorData[]` — 8 sectors with leader + 2~3 sub-stocks each
- `MOCK_WATCHLIST: WatchlistStock[]` — 5 stocks: 奇鋐(3017)、廣達(2382)、台達電(2308)、台光電(2383)、尖點(6016)

#### Scenario: New types compile without errors
- **WHEN** `npm run build` is executed after adding types
- **THEN** TypeScript compiler produces no errors

#### Scenario: MOCK_SECTORS contains 8 entries
- **WHEN** `MOCK_SECTORS.length` is evaluated
- **THEN** result is 8

#### Scenario: MOCK_WATCHLIST contains 5 entries with all required fields
- **WHEN** `MOCK_WATCHLIST` is imported
- **THEN** each entry has name, code, price, changePercent, isLeader, and indicators
