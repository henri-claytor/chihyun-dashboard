## ADDED Requirements

### Requirement: 個股詳情頁顯示頭部資訊
The system SHALL display at the top: stock name, code, current price, daily change%, sector name, and sector position (一哥/二線).

#### Scenario: Header renders correct stock info
- **WHEN** user navigates to `/stocks/3017`
- **THEN** page shows "奇鋐 3017", price, change%, "散熱", "族群一哥 ✓"

---

### Requirement: 法人動向區塊
The system SHALL display a card showing 3 institutional rows: 投信（連買N日）、外資（買/賣超）、自營商（買/賣超）, each with a signal dot.

Signal logic:
- 投信: consecutiveBuyDays > 3 → green / 1-3 → yellow / ≤0 → red
- 外資: netBuy → green / else → red
- 自營商: netBuy → green / else → red (informational only, not counted in entry score)

#### Scenario: 投信連買5日顯示綠燈
- **WHEN** `consecutiveBuyDays` is 5
- **THEN** 投信 row shows green signal dot and "連買 5 日"

---

### Requirement: 量能狀態區塊
The system SHALL display a card showing today's volume ratio (today/5-day avg) and signal.

Signal: ratio > 1.2 → green 放量 / 0.8–1.2 → yellow 正常 / <0.8 → red 縮量

#### Scenario: Volume ratio 1.45 shows green
- **WHEN** `volume.ratio` is 1.45
- **THEN** 量能 card shows green dot and "放量 1.45x"

---

### Requirement: 自結 EPS 區塊
The system SHALL display a card showing the last 3 months of monthly self-reported EPS (自結) with: month label, EPS value, MoM growth rate, and a trend signal.

Trend signal: all 3 months positive growth → green / mixed → yellow / declining → red

#### Scenario: 3 months of positive growth shows green trend
- **WHEN** all 3 monthlyEps entries have positive growthRate
- **THEN** EPS card shows green trend signal

---

### Requirement: 風險提示區塊
The system SHALL display a card showing: disposal status (處置/正常) and price position (近高點/中段/近低點).

#### Scenario: Disposed stock shows red warning
- **WHEN** `isDisposed` is true
- **THEN** 處置狀態 shows red signal and "處置中" label

---

### Requirement: 半自動進場評分（Checklist 整合）
The system SHALL display an entry scoring section at the bottom of the detail page with 7 conditions:

**Conditions 1–6（自動，唯讀）：**
1. 投信連買超過 3 日？ → from indicators.itrust
2. 外資買超？ → from indicators.foreign
3. 成交量放大？ → from indicators.volume
4. 非處置股？ → from indicators.isDisposed
5. EPS 趨勢成長？ → from monthlyEps trend
6. 股價非近高點？ → from pricePosition (near-low or mid = green)

**Condition 7（手動）：**
7. 買紅不買綠（漲勢中買入）？ → `useState<boolean>`, user toggles

The system SHALL compute a score: count of green signals (conditions 1-6 auto) + condition 7 (if checked).
Score display: X/7 條件符合 + composite signal (≥5 green / 3-4 yellow / <3 red)

#### Scenario: 5 auto conditions pass + user checks condition 7
- **WHEN** 5 of 6 auto conditions are green and user checks condition 7
- **THEN** score shows "6/7 條件符合" with green signal

#### Scenario: Unchecking condition 7 reduces score
- **WHEN** user unchecks condition 7
- **THEN** score decreases by 1

---

### Requirement: 返回導覽
The system SHALL display a back button (←) in the page header that navigates back to `/stocks`.

#### Scenario: Back button returns to stock list
- **WHEN** user taps ← button on stock detail page
- **THEN** app navigates to `/stocks`
