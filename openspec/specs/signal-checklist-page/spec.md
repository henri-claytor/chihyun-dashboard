# signal-checklist-page Specification

## Purpose
TBD - created by archiving change change-2-pages-visual. Update Purpose after archive.
## Requirements
### Requirement: 大盤環境 3 項確認區塊
The system SHALL display 3 market environment checks derived from `MOCK_MARKET_DATA`, each with a label, description, and signal dot. The checks are read-only (not interactive).

Checks:
1. **外資空單低水位**：`foreignShort.historicalPercentile < 30` → green / else → red
2. **夜盤正向**：`taifexNight.changePercent > 0.5` → green / 0~0.5 → yellow / negative → red
3. **台光電創近高**：`taiguang.isNearHigh === true` → green / else → red

#### Scenario: All 3 market checks pass
- **WHEN** percentile=28, night=+0.85%, isNearHigh=true
- **THEN** all 3 checks show green signal

---

### Requirement: 個股進場條件 7 項可勾選 Checklist
The system SHALL display 7 interactive checkbox items for stock entry conditions. Each item has a checkbox, label, and description. State is managed with `useState<boolean[]>`.

Conditions:
1. 族群是否為當下主流？（市場資金集中）
2. 是否為族群一哥？（最強代表股）
3. 投信是否由賣轉買或連買 3 日以上？
4. 外資是否同步買超？
5. 成交量是否放大（今日量 > 5日均量）？
6. 股票是否非處置股？
7. 是否買紅不買綠（漲勢中買入）？

#### Scenario: Tapping checkbox toggles its state
- **WHEN** user taps an unchecked checkbox
- **THEN** it becomes checked and contributes to the score

#### Scenario: Tapping checked checkbox untoggle it
- **WHEN** user taps a checked checkbox
- **THEN** it becomes unchecked and score decreases

---

### Requirement: 進場評分與燈號
The system SHALL display a score bar at the bottom showing "X/7 條件符合" and a composite signal:
- ≥5 → green（可考慮進場）
- 3–4 → yellow（再觀察）
- <3 → red（條件不足）

#### Scenario: 5 conditions checked
- **WHEN** 5 of 7 checkboxes are checked
- **THEN** score shows "5/7 條件符合" with green signal

---

### Requirement: 重置按鈕清空所有勾選
The system SHALL display a "重置" button that sets all 7 checkboxes back to unchecked.

#### Scenario: Reset clears all checks
- **WHEN** user taps 重置 after checking 4 items
- **THEN** all checkboxes become unchecked and score shows "0/7 條件符合"

