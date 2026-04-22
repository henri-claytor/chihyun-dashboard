# watchlist-page Specification

## Purpose
TBD - created by archiving change change-2-pages-visual. Update Purpose after archive.
## Requirements
### Requirement: 追蹤清單顯示股票卡片列表
The system SHALL render a vertical list of watchlist stock cards. Each card SHALL display:
- Stock name + code (e.g., 奇鋐 3017)
- Today's price and daily change %
- 4 indicator signal rows (icon + label + SignalDot)
- Sector position badge (一哥 ✓ or 二線)
- Composite entry signal dot (top-right)

#### Scenario: Card renders all required fields
- **WHEN** watchlist page renders with mock data
- **THEN** each card shows name, code, price, 4 indicator rows, sector badge, and composite signal

---

### Requirement: 4 個指標燈號邏輯
The system SHALL calculate signal status for each of the 4 indicators per stock:

1. **投信買賣**: consecutive buy days > 3 → green / 1–3 → yellow / selling → red
2. **外資動向**: net buy → green / net sell → red
3. **成交量**: today volume > 5-day avg → green / within 20% → yellow / below → red
4. **處置狀態**: not disposed → green / disposed → red

#### Scenario: 投信連買 5 日顯示綠燈
- **WHEN** `itrust.consecutiveBuyDays` is 5
- **THEN** 投信買賣 signal is green

#### Scenario: 處置中顯示紅燈
- **WHEN** `isDisposed` is true
- **THEN** 處置狀態 signal is red

---

### Requirement: 綜合進場燈由 4 指標計算
The system SHALL compute a composite entry signal: ≥3 green → green / 2 green → yellow / <2 green → red.

#### Scenario: 3 of 4 indicators green
- **WHEN** 3 indicators are green and 1 is red
- **THEN** composite signal is green

---

### Requirement: 右下角 FAB 新增按鈕
The system SHALL display a floating action button (+) at the bottom-right corner. Tapping it SHALL show a browser alert with text "輸入股票代號（功能開發中）".

#### Scenario: FAB tap shows alert
- **WHEN** user taps the FAB button
- **THEN** browser alert displays the placeholder message

