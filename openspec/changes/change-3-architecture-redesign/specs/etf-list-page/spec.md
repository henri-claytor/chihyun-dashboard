## ADDED Requirements

### Requirement: ETF 列表頁顯示熱門 ETF 列表
The system SHALL display a list of ETF rows from MOCK_ETF_LIST. Each row shows: ETF code, full name, price, daily change%, and a composite suitability signal dot. Tapping a row navigates to `/etf/:code`.

ETF suitability signal logic:
- green: 00981A stronger than 0050 AND premiumDiscount < 0.5% AND top holdings mostly green
- yellow: partial conditions met
- red: otherwise

#### Scenario: ETF rows render from mock data
- **WHEN** user navigates to `/etf`
- **THEN** 4 ETF rows display (0050/006208/00981A/00933B)

#### Scenario: Tapping ETF row navigates to detail
- **WHEN** user taps 00981A row
- **THEN** app navigates to `/etf/00981A`

---

### Requirement: ETF 資金輪動快速信號
The system SHALL display a banner at the top of the ETF list page showing the current 00981A vs 0050 signal: "中小型股資金充裕 🟢" or "資金集中大型股 🔴".

#### Scenario: 00981A outperforming 0050 shows green banner
- **WHEN** etfComparison.etf00981AChange > etf0050Change
- **THEN** banner shows green signal "中小型股資金充裕"
