## MODIFIED Requirements

### Requirement: Application has 5-route navigation structure
The system SHALL define the following routes using React Router v6:
- `/` → 大盤（MarketTemperaturePage）
- `/stocks` → 股票列表（StockListPage）
- `/stocks/:code` → 個股詳情（StockDetailPage）
- `/etf` → ETF 列表（EtfListPage）
- `/etf/:code` → ETF 詳情（EtfDetailPage）
- `/watchlist` → 追蹤清單（WatchlistPage）
- `/settings` → 設定（SettingsPage）
- All other paths → redirect to `/`

The routes `/sector` and `/signal` SHALL be removed.

#### Scenario: Navigating to /stocks shows stock list
- **WHEN** user navigates to `/stocks`
- **THEN** StockListPage is rendered

#### Scenario: Navigating to /stocks/3017 shows stock detail
- **WHEN** user navigates to `/stocks/3017`
- **THEN** StockDetailPage is rendered with 奇鋐 data

#### Scenario: Navigating to /etf shows ETF list
- **WHEN** user navigates to `/etf`
- **THEN** EtfListPage is rendered

### Requirement: BottomNav displays 5 navigation tabs (updated)
The system SHALL render a fixed bottom navigation bar with the following 5 tabs:
大盤（/）、股票（/stocks）、ETF（/etf）、追蹤（/watchlist）、設定（/settings）

The `族群` and `信號` tabs SHALL be removed.

Active tab detection SHALL use pathname prefix matching:
- `/stocks` and `/stocks/:code` both activate the 股票 tab
- `/etf` and `/etf/:code` both activate the ETF tab

#### Scenario: On stock detail page, 股票 tab is active
- **WHEN** user is at `/stocks/3017`
- **THEN** 股票 tab shows `border-b-[3px] border-blue-400`

#### Scenario: On ETF detail page, ETF tab is active
- **WHEN** user is at `/etf/00981A`
- **THEN** ETF tab shows `border-b-[3px] border-blue-400`
