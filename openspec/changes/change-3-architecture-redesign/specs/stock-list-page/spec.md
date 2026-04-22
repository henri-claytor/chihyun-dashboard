## ADDED Requirements

### Requirement: 股票列表頁顯示搜尋入口
The system SHALL display a search bar at the top of the stock list page. The search bar SHALL be UI-only (no search logic in mock phase); tapping it shows a static alert "搜尋功能開發中".

#### Scenario: Search bar renders at top
- **WHEN** user navigates to `/stocks`
- **THEN** a search input field is visible at the top of the page

#### Scenario: Tapping search bar shows placeholder alert
- **WHEN** user taps the search input
- **THEN** browser alert displays "搜尋功能開發中"

---

### Requirement: 股票列表顯示追蹤中股票的快速燈號
The system SHALL display a list of tracked stocks (from MOCK_WATCHLIST) with a compact row per stock showing: name, code, price, change%, and composite entry signal dot. Tapping a row navigates to `/stocks/:code`.

#### Scenario: Stock rows render from mock watchlist
- **WHEN** stock list page renders
- **THEN** 5 stock rows display (奇鋐/廣達/台達電/台光電/尖點)

#### Scenario: Tapping stock row navigates to detail
- **WHEN** user taps 奇鋐 row
- **THEN** app navigates to `/stocks/3017`
