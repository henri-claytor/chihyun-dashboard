# project-scaffold Specification

## Purpose
TBD - created by archiving change init-project-market-dashboard. Update Purpose after archive.
## Requirements
### Requirement: Project initializes with Vite + React + TypeScript + Tailwind v4
The system SHALL be scaffolded using Vite with React + TypeScript template, with Tailwind CSS v4 integrated via `@tailwindcss/vite` plugin.

#### Scenario: Development server starts successfully
- **WHEN** developer runs `npm run dev`
- **THEN** Vite dev server starts without errors and serves the app at `localhost:5173`

#### Scenario: Tailwind v4 styles apply correctly
- **WHEN** a component uses Tailwind utility classes (e.g., `bg-[#0F0F0F]`, `text-blue-400`)
- **THEN** styles are correctly compiled and applied in the browser

---

### Requirement: Application uses Dark Theme global layout
The system SHALL render all pages within a dark-themed Layout component with background color `#0F0F0F`.

#### Scenario: Dark background is applied globally
- **WHEN** any page is rendered
- **THEN** the root background is `#0F0F0F` and text defaults to white

---

### Requirement: Application has 5-route navigation structure
The system SHALL define the following routes using React Router v6:
- `/` → 大盤體溫計（MarketTemperaturePage）
- `/sector` → 族群溫度（SectorTemperaturePage — placeholder）
- `/watchlist` → 個股追蹤清單（WatchlistPage — placeholder）
- `/signal` → 買進 Checklist（SignalPage — placeholder）
- `/settings` → 設定（SettingsPage — placeholder）

#### Scenario: Navigating to root shows 大盤體溫計
- **WHEN** user navigates to `/`
- **THEN** MarketTemperaturePage is rendered

#### Scenario: Navigating to unknown route
- **WHEN** user navigates to an undefined path
- **THEN** application redirects to `/` or shows a fallback

---

### Requirement: BottomNav displays 5 navigation tabs
The system SHALL render a fixed bottom navigation bar with 5 tabs: 體溫計、族群、追蹤、信號、設定，each with an icon and label.

#### Scenario: Active tab is highlighted
- **WHEN** user is on the `/` route
- **THEN** 體溫計 tab shows `border-b-[3px] border-blue-400` styling

#### Scenario: Tapping a tab navigates to its route
- **WHEN** user taps the 族群 tab
- **THEN** app navigates to `/sector`

#### Scenario: BottomNav remains visible while scrolling
- **WHEN** page content is taller than viewport and user scrolls
- **THEN** BottomNav stays fixed at the bottom of the screen

---

### Requirement: Page content does not overlap BottomNav
The system SHALL add sufficient bottom padding to page content so it is not obscured by the fixed BottomNav.

#### Scenario: Content above BottomNav
- **WHEN** a page renders content near the bottom of the viewport
- **THEN** last content item is visible above the BottomNav without overlap

