## MODIFIED Requirements

### Requirement: 追蹤清單顯示股票卡片列表
The system SHALL upgrade the watchlist to a mixed stock + ETF list. Each item shows: name, code, price, change%, type badge (股票/ETF), and composite signal dot. Tapping navigates to the appropriate detail page (`/stocks/:code` or `/etf/:code`).

The FAB (+) button SHALL remain but navigate to a static alert.

#### Scenario: Stock item navigates to stock detail
- **WHEN** user taps 奇鋐 in watchlist
- **THEN** app navigates to `/stocks/3017`

#### Scenario: ETF item navigates to ETF detail
- **WHEN** user taps 00981A in watchlist
- **THEN** app navigates to `/etf/00981A`

#### Scenario: Mixed list renders stocks and ETFs
- **WHEN** watchlist page renders
- **THEN** stocks section and ETF section are displayed with section headers
