# sector-temperature-page Specification

## Purpose
TBD - created by archiving change change-2-pages-visual. Update Purpose after archive.
## Requirements
### Requirement: 頁頂顯示今日強勢族群 banner
The system SHALL display a banner row at the top of the sector page showing the top-performing sector and its change percentage (e.g., "今日領漲：電源管理 +3.2%").

#### Scenario: Banner shows top sector
- **WHEN** sector page renders
- **THEN** banner displays the sector with the highest change percent and its representative stock gain

---

### Requirement: 族群排行列表顯示 8 個族群卡片
The system SHALL render a vertical list of sector cards, one per sector. Each card SHALL display: sector name, representative stock name + code, today's change %, and a signal dot.

Signal logic: change > +2% → green / 0%~+2% → yellow / negative → red

Sectors to include: 電源管理（台達電 2308）、AI伺服器（廣達 2382）、散熱（奇鋐 3017）、PCB（台光電 2383）、鑽針（尖點 6016）、記憶體（南亞科 2408）、航運（長榮 2603）、半導體（聯電 2303）

#### Scenario: Card renders all required fields
- **WHEN** sector page renders
- **THEN** each card shows sector name, stock name+code, change%, and signal dot

#### Scenario: Green signal for high performer
- **WHEN** representative stock change is +3.2%
- **THEN** signal dot is green

#### Scenario: Red signal for declining sector
- **WHEN** representative stock change is -1.5%
- **THEN** signal dot is red

---

### Requirement: 點擊族群卡片展開子股列表
The system SHALL allow tapping a sector card to toggle an expanded view showing 2–3 other stocks in the same sector. Only one sector SHALL be expanded at a time.

Each sub-stock row SHALL show: stock name, code, today's change %, and a signal dot.

#### Scenario: Tapping closed card expands it
- **WHEN** user taps a collapsed sector card
- **THEN** card expands to show sub-stocks list

#### Scenario: Tapping expanded card collapses it
- **WHEN** user taps an already-expanded sector card
- **THEN** card collapses, hiding the sub-stocks

#### Scenario: Only one sector expanded at a time
- **WHEN** user taps a second sector card while another is expanded
- **THEN** the previously expanded card collapses and the new one expands

