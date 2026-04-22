## ADDED Requirements

### Requirement: ETF 詳情頁顯示頭部資訊
The system SHALL display: ETF code, full name, price, change%, and premium/discount % (折溢價).

#### Scenario: ETF header shows all fields
- **WHEN** user navigates to `/etf/00981A`
- **THEN** page shows code, full name, price, change%, premiumDiscount

---

### Requirement: 追蹤表現區塊
The system SHALL display a card showing: this month's ETF return vs tracked index return, and tracking error.

#### Scenario: ETF return vs index renders
- **WHEN** ETF detail page renders
- **THEN** card shows ETF monthly return and index monthly return side by side

---

### Requirement: 資金輪動信號區塊
The system SHALL display a card comparing 00981A vs 0050 using MOCK_MARKET_DATA.etfComparison, showing the current signal and interpretation.

#### Scenario: 00981A stronger shows green signal
- **WHEN** 00981A change > 0050 change
- **THEN** card shows green signal "中小型股資金充裕"

---

### Requirement: 前5大成份股今日表現
The system SHALL display a list of the ETF's top 5 holdings with: name, code, weight%, today's change%, and signal dot per holding.

#### Scenario: 5 holdings render with all fields
- **WHEN** ETF detail page renders
- **THEN** 5 holding rows show name, code, weight, changePercent, signal dot

---

### Requirement: 整體適合度燈號
The system SHALL display a summary signal at the bottom: 🟢 適合布局 / 🟡 觀察中 / 🔴 暫時迴避, based on: premiumDiscount, top holdings signal, and 00981A vs 0050.

#### Scenario: All conditions favorable shows green
- **WHEN** premium <0.5%, top holdings mostly green, 00981A > 0050
- **THEN** summary shows 🟢 適合布局

---

### Requirement: 返回導覽
The system SHALL display a back button (←) that navigates back to `/etf`.

#### Scenario: Back button returns to ETF list
- **WHEN** user taps ← on ETF detail page
- **THEN** app navigates to `/etf`
