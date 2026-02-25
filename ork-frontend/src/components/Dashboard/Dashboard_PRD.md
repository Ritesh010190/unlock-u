# Dashboard Component - Product Requirements Document (PRD)

**Component Path:** `src/components/Dashboard/index.tsx`
**Last Updated:** 2026-02-17
**Status:** Current Implementation Review

---

## 1. Feature Overview

The **Dashboard** component is the OKR (Objectives & Key Results) progress summary panel displayed at the top of the Goals/OKR listing page. It provides a visual snapshot of the logged-in user's overall OKR progress and a breakdown by status categories: **On Track**, **Lagging**, **At Risk**, and **Not Started**.

### Purpose

- Give users an at-a-glance view of their OKR health
- Allow filtering of the OKR list by clicking on status category cards
- Display aggregate metrics: average score, objective count, key result count, and contributor count
- Provide color-coded visual indicators for progress status

### Component Hierarchy

```
MyGoal Container (Redux-connected)
  └── Goals Component (fetches data, manages state)
       └── OkrListing Component (passes props)
            └── Dashboard Component (renders UI)
                 ├── Main Progress Card (My Progress)
                 ├── ProgressCard x4 (On Track, Lagging, At Risk, Not Started)
                 └── ContributorsListPopover (conditional)
```

---

## 2. Functional Behavior

### 2.1 Main Progress Card ("My Progress")

| Behavior | Description |
|----------|-------------|
| Average Score | Displays `avgScore` as a percentage with `%` superscript |
| Progress Bar | Material-UI `Slider` (disabled) filled to `avgScore` value, color derived from `progressCode` |
| Objective Count | Shows `okrCount` with `ObjectiveIcon` SVG |
| Key Result Count | Shows `keyCount` with `KeyResultIcon` SVG |
| Contributors Count | Shows `contributorsCount` with `ProfileIcon` SVG and tooltip "Contributors" |
| Color Logic | `progressCode` hex maps: `07A363` = green, `FF9401` = yellow, `FF0000` = red, default = grey |

### 2.2 Status Category Cards (ProgressCard)

Four cards are rendered using the internal `ProgressCard` function component:

| Card | `cardType` | `cardClassName` | `cardId` | Data Source |
|------|-----------|-----------------|----------|-------------|
| On Track | `onTrack` | `green` | `on-track-card` | `dashboardProgressData.onTrack` |
| Lagging | `lagging` | `yellow` | `lagging-card` | `dashboardProgressData.lagging` |
| At Risk | `atRisk` | `red` | `at-risk-card` | `dashboardProgressData.atRisk` |
| Not Started | `notStarted` | `grey` | `not-started-card` | `dashboardProgressData.notStarted` |

Each card displays:
- **Score**: `cardData[0].score` as a percentage (falls back to `0%`)
- **Progress Bar**: Slider filled to the score, color matches card class
- **OKR Count Label**: `cardData[0].objectiveCount` (falls back to `0`)

### 2.3 Card Click / Filtering

- Clicking a card invokes `handleCardClick(event, cardType)`
- The parent (`Goals` component) toggles the corresponding key in the `cardDashboard` state object
- Active cards receive the CSS class `active` (appended to `progress-card`)
- Multiple cards can be active simultaneously (toggle behavior)
- Clicking an active card deactivates it
- Card activation clears any existing alignment filters via `props.addAlignmentFilter([])`

### 2.4 Contributors List Popover (Currently Dormant)

- The `ContributorsListPopover` component is imported and conditionally rendered when `open === true`
- The trigger code (`handleProgressOpen`) is **commented out** in the current implementation
- The popover is designed to show `deltaScoreData.contributorsLastSevenDaysProgress`
- State variables `anchorEl`, `open`, and `popupView` are declared but the open trigger is inactive

### 2.5 Delta Progress Indicator (Currently Dormant)

- The delta progress section (showing up/down arrows and percentage change) is **commented out**
- `isDeltaVisible` and `deltaProgress` are destructured from props but not actively rendered
- When active, it would show `ProgressUpArrow` or `ProgressDownArrow` based on sign of `deltaProgress`

---

## 3. UI States

### 3.1 Component-Level States

| State | Type | Initial | Purpose |
|-------|------|---------|---------|
| `anchorEl` | `any` | `null` | Popover anchor element reference |
| `open` | `boolean` | `false` | Controls ContributorsListPopover visibility |
| `popupView` | `number` | `0` | Controls popover view mode (0 = regular, 1 = virtual) |

### 3.2 Visual States

| State | Condition | Visual Result |
|-------|-----------|---------------|
| Default Card | `cardDashboard[cardType]` is falsy | `className="progress-card"` |
| Active Card | `cardDashboard[cardType]` is truthy | `className="progress-card active"` |
| Score Present | `cardData[0].score` exists | Shows score percentage |
| Score Absent | No `cardData` or no `score` | Shows `0%` |
| OKR Count Present | `cardData[0].objectiveCount` exists | Shows count |
| OKR Count Absent | Missing data | Shows `0` |
| Progress Bar Green | `progressCode` = `07A363` | Green slider track |
| Progress Bar Yellow | `progressCode` = `FF9401` | Yellow slider track |
| Progress Bar Red | `progressCode` = `FF0000` | Red slider track |
| Progress Bar Grey | Any other/missing code | Grey slider track (default) |
| Popover Open | `open === true` | Renders `ContributorsListPopover` |
| Popover Closed | `open === false` | Popover not in DOM |

### 3.3 Loading / Empty States

The component does **not** implement explicit loading or empty states. It relies on:
- Fallback values (`avgScore || 0`, `okrCount || 0`, `keyCount || 0`, `contributorsCount || 0`)
- Ternary checks on `cardData` arrays before rendering scores
- Parent component (`Goals`) manages loading states via Redux `dashboardProgressStatus`

---

## 4. Data Flow

### 4.1 Props Interface

```typescript
// Props received by Dashboard
{
  deltaScoreData: {
    contributorsLastSevenDaysProgress: ContributorDetail[];
  };
  handleCardClick: (event: React.MouseEvent, cardType: string) => void;
  cardDashboard: {
    onTrack?: boolean;
    lagging?: boolean;
    atRisk?: boolean;
    notStarted?: boolean;
  };
  dashboardProgressData: {
    progressCode: string;       // Hex color code (without #)
    avgScore: number;           // 0-100
    okrCount: number;           // Total objectives
    keyCount: number;           // Total key results
    atRisk: ProgressItem[];     // Array with score & objectiveCount
    lagging: ProgressItem[];
    notStarted: ProgressItem[];
    onTrack: ProgressItem[];
    contributorsCount: number;
    deltaProgress: number;      // Percentage change (can be negative)
    isDeltaVisible: boolean;
  };
  // ...additional props spread from parent (resetOkr, updateRoute, etc.)
}
```

### 4.2 ProgressItem Data Shape

```typescript
interface ProgressItem {
  score: number;            // Percentage score (0-100)
  objectiveCount: number;   // Number of OKRs in this category
}
```

### 4.3 Redux State Mapping

| Redux State Path | Prop Name | Source Reducer |
|------------------|-----------|----------------|
| `state.okrReducer.dashboardProgressData` | `dashboardProgressData` | `myGoal.js` |
| `state.okrReducer.dashboardProgressStatus` | `dashboardProgressStatus` | `myGoal.js` |
| `state.okrReducer.deltaScoreResult` | `deltaScoreData` | `myGoal.js` |

**Container file:** `src/containers/Dashboard/index.js`

### 4.4 Data Fetch Sequence

```
1. Goals component mounts
2. useEffect triggers getDashboardProgress(data)
   → data = `empId=${employeeId}&cycle=${cycleId}&year=${selectedYear}`
3. Action: getDashboardProgress() dispatches:
   - DASHBOARD_PROGRESS_PENDING → sets status to 'pending'
   - API call: GET /Dashboard/AllOkrProgressCard?empId=...&cycle=...&year=...
   - On success: DASHBOARD_PROGRESS_SUCCESS → stores response.data.entity
   - On failure: DASHBOARD_PROGRESS_FAILED → resets data to [], status to 'error'
4. Redux state updates → Dashboard re-renders with new data
```

---

## 5. Dependencies

### 5.1 External Libraries

| Library | Usage |
|---------|-------|
| `react` | Component, useState hook |
| `@material-ui/core` | Box, Slider, Typography, Tooltip |
| `react-i18next` | `useTranslation` hook for i18n labels |

### 5.2 Internal Dependencies

| Dependency | Path | Purpose |
|------------|------|---------|
| `ProfileIcon` | `src/config/svg/CommonSvg` | Contributors count icon |
| `ProgressDownArrow` | `src/config/svg/ArrowSvg` | Delta progress down indicator (dormant) |
| `ProgressUpArrow` | `src/config/svg/ArrowSvg` | Delta progress up indicator (dormant) |
| `ContributorsListPopover` | `src/components/Common/ContributorsListPopover` | Contributors popup (dormant trigger) |
| `KeyResultIcon` | `src/config/svg/MyGoalSvg` | KR count icon |
| `ObjectiveIcon` | `src/config/svg/MyGoalSvg` | Objective count icon |

### 5.3 Stylesheets

| File | Scope |
|------|-------|
| `src/styles/dashboard.scss` | Global dashboard styles (progress bars, cards, colors) |
| `src/components/Dashboard/style.scss` | Component-specific overrides |

### 5.4 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/Dashboard/AllOkrProgressCard` | GET | Fetch progress data for all OKR status categories |
| `/Dashboard/DeltaScore` | GET | Fetch delta score & contributor progress (dormant) |

**Query Parameters:** `empId`, `cycle`, `year`

### 5.5 Translation Keys

| Key | Usage |
|-----|-------|
| `myProgressLabel` | Main card title ("My Progress") |
| `okrsLabel` | OKR count label on status cards |
| `contributorsLabel` | Tooltip for contributors icon |
| `deltaProgressHover` | Tooltip for delta progress (dormant) |

---

## 6. Validation Rules

### 6.1 Data Validation

| Rule | Implementation |
|------|----------------|
| Null-safe score display | Checks `cardData && cardData.length > 0 && cardData[0] && cardData[0].score` before rendering |
| Null-safe OKR count | Checks `cardData && cardData.length > 0 && cardData[0] && cardData[0].objectiveCount` |
| Fallback average score | Uses `avgScore \|\| 0` for display and slider value |
| Fallback counts | `okrCount \|\| 0`, `keyCount \|\| 0`, `contributorsCount \|\| 0` |
| Progress color validation | `progressCode?.toLowerCase()` comparison with safe navigation |
| Default color | Falls back to `'grey'` if progressCode doesn't match known values |

### 6.2 Input Constraints

| Constraint | Detail |
|------------|--------|
| Slider range | 0-100 (Material-UI default), disabled (read-only) |
| Card types | Only `onTrack`, `lagging`, `atRisk`, `notStarted` are valid |
| Progress codes | Only `07A363`, `FF9401`, `FF0000` are recognized; all others default to grey |

---

## 7. Error Handling Scenarios

### 7.1 API Failure

| Scenario | Handling |
|----------|----------|
| `dashboardProgressAPI` returns non-200 | Dispatches `DASHBOARD_PROGRESS_FAILED`; reducer resets `dashboardProgressData` to `[]` |
| Network error / exception | Caught in `.catch()`; dispatches `DASHBOARD_PROGRESS_FAILED` |
| Loader management | `showLoader(false)` called in both success and failure paths |

### 7.2 Missing / Malformed Data

| Scenario | Component Behavior |
|----------|-------------------|
| `dashboardProgressData` is `undefined` | Destructuring will throw; no guard in component |
| `dashboardProgressData` is `[]` (array) | Destructuring yields `undefined` for all fields; fallbacks display `0` |
| `onTrack` / `lagging` / etc. is `null` | ProgressCard shows `0%` and `0` OKRs (ternary handles it) |
| `onTrack` is empty array `[]` | `cardData.length > 0` check prevents access to `cardData[0]`; shows `0%` |
| `deltaScoreData` is `null` | `contributorDetails` evaluates to `null` via `&&` short-circuit |
| `handleCardClick` is `undefined` | Clicking a card will throw (no guard) |
| `cardDashboard` is `undefined` | Active class check `cardDashboard[cardType]` will throw |

### 7.3 Known Risks / Technical Debt

| Risk | Detail |
|------|--------|
| No TypeScript interfaces | Component uses `React.FC<any>` and `any` for all prop types |
| No loading skeleton | No visual feedback while API is pending |
| No error UI | No visual feedback when API call fails |
| Commented-out code | Delta progress and handleProgressOpen are commented out but code remains |
| Popover unreachable | `ContributorsListPopover` is rendered but `open` can never become `true` (trigger commented out) |
| `ProgressCard` not memoized | Inner component re-creates on every parent render |
| Unused state variables | `anchorEl`, `open`, `popupView` are stateful but serve no active purpose |

---

## 8. Functional Flow Checklist

### 8.1 Component Initialization

- [ ] Component receives `dashboardProgressData`, `deltaScoreData`, `handleCardClick`, `cardDashboard` via props
- [ ] `dashboardProgressData` is destructured into: `progressCode`, `avgScore`, `okrCount`, `keyCount`, `atRisk`, `lagging`, `notStarted`, `onTrack`, `contributorsCount`, `deltaProgress`, `isDeltaVisible`
- [ ] `useTranslation()` hook initializes for i18n
- [ ] Local state initialized: `anchorEl = null`, `open = false`, `popupView = 0`
- [ ] `contributorDetails` derived from `deltaScoreData?.contributorsLastSevenDaysProgress`

### 8.2 Data Fetching (Parent - Goals Component)

- [ ] On mount, Goals component calls `getDashboardProgress(data)` with `empId`, `cycle`, `year`
- [ ] Redux dispatches `DASHBOARD_PROGRESS_PENDING` (sets status to `'pending'`)
- [ ] API call: `GET /Dashboard/AllOkrProgressCard?empId={id}&cycle={id}&year={year}`
- [ ] On 200 response: dispatches `DASHBOARD_PROGRESS_SUCCESS` with `response.data.entity`
- [ ] On non-200 response: dispatches `DASHBOARD_PROGRESS_FAILED` with `'error'`
- [ ] On network error: dispatches `DASHBOARD_PROGRESS_FAILED` with error object
- [ ] Loader hidden after API completes (success or failure)
- [ ] Redux state `okrReducer.dashboardProgressData` updates, triggering re-render

### 8.3 Main Progress Card Rendering

- [ ] Title "My Progress" rendered using `t('myProgressLabel')`
- [ ] Average score displayed as `{avgScore}%` with `<sup>` tag
- [ ] Slider rendered with `value={avgScore || 0}`, disabled
- [ ] Slider color class set by `getCardColor(progressCode)`:
  - [ ] `'ff9401'` (case-insensitive) maps to `'yellow'`
  - [ ] `'ff0000'` maps to `'red'`
  - [ ] `'07a363'` maps to `'green'`
  - [ ] Any other / null maps to `'grey'`
- [ ] Objective count: `{okrCount || 0} Objective(s)` with `ObjectiveIcon`
- [ ] Key Result count: `{keyCount || 0} Key Result(s)` with `KeyResultIcon`
- [ ] Contributors count: `{contributorsCount || 0}` with `ProfileIcon` and tooltip

### 8.4 Status Category Cards Rendering

For each of the 4 cards (On Track, Lagging, At Risk, Not Started):

- [ ] Card wrapper has correct `id` attribute (`on-track-card`, `lagging-card`, `at-risk-card`, `not-started-card`)
- [ ] Card applies `active` CSS class when `cardDashboard[cardType]` is truthy
- [ ] Card `onClick` calls `handleCardClick(event, cardType)`
- [ ] Score display:
  - [ ] If `cardData && cardData.length > 0 && cardData[0] && cardData[0].score` → show `{score}%`
  - [ ] Otherwise → show `0%`
- [ ] Card name badge rendered with correct color class (`green`, `yellow`, `red`, `grey`)
- [ ] Progress bar slider:
  - [ ] Value set to `cardData[0].score` or `0` (with full null-check chain)
  - [ ] Slider disabled (read-only)
  - [ ] Color class matches card type
- [ ] OKR count label:
  - [ ] Label text from `t('okrsLabel')`
  - [ ] Count from `cardData[0].objectiveCount` or `0`

### 8.5 Card Click Interaction (Parent Handling)

- [ ] `handleCardClick(event, cardType)` called with correct `cardType` string
- [ ] `event.preventDefault()` called
- [ ] Existing alignment filters cleared via `props.addAlignmentFilter([])`
- [ ] `cardDashboard` state toggled: `{ ...prev, [cardType]: !prev[cardType] }`
- [ ] Dashboard re-renders with updated `cardDashboard` prop
- [ ] Active card shows `active` class styling (border highlight, shadow)
- [ ] Toggling off removes `active` class
- [ ] Multiple cards can be active simultaneously

### 8.6 ContributorsListPopover (Dormant Feature)

- [ ] Popover only renders when `open === true`
- [ ] Currently `open` cannot become `true` (trigger is commented out)
- [ ] When active, popover receives: `open`, `setOpen`, `anchorEl`, `setAnchorEl`, `contributorDetails`, `popupView`, `setPopupView`
- [ ] `contributorDetails` sourced from `deltaScoreData.contributorsLastSevenDaysProgress`
- [ ] Popover supports two views: regular (0) and virtual alignment (1)
- [ ] Popover shows contributor avatars, names, progress scores, last update times

### 8.7 Delta Progress Indicator (Dormant Feature)

- [ ] `isDeltaVisible` and `deltaProgress` are available in props but rendering is commented out
- [ ] When active: if `deltaProgress < 0` → `ProgressDownArrow`; if `> 0` → `ProgressUpArrow`; if `0` → no arrow
- [ ] Tooltip shows `t('deltaProgressHover')` text
- [ ] Click would trigger `handleProgressOpen` to open the contributors popover

### 8.8 Edge Cases & Boundary Conditions

- [ ] `dashboardProgressData` has all properties as `undefined` → all counts show `0`, score shows `0%`
- [ ] `onTrack` / `lagging` / etc. is `null` → card shows `0%` and `0` OKRs
- [ ] `onTrack` is `[]` (empty array) → `cardData.length > 0` is false → shows `0%` and `0`
- [ ] `avgScore` is `0` → slider shows 0, percentage shows `0%`
- [ ] `avgScore` is `100` → slider fully filled
- [ ] `progressCode` is `null` → `getCardColor` returns `'grey'` (default)
- [ ] `progressCode` is mixed case (e.g., `'Ff9401'`) → `.toLowerCase()` normalizes to match
- [ ] `cardDashboard` is `{}` (empty object) → no cards show `active` class
- [ ] Rapid successive clicks on same card → toggles state back and forth correctly
- [ ] All four cards clicked simultaneously → all show `active` class
- [ ] `deltaScoreData` is `null` → `contributorDetails` is `null` (safe due to `&&` operator)

### 8.9 Styling & Layout

- [ ] Dashboard wrapped in `.pad-container` → `.progress-cards` → `.progress-cards-dashboard`
- [ ] Main progress card: dark background (`$color-threshold`), white text, min-width 400px, border-radius 6px
- [ ] Status cards: white background, 160px width, grouped with 1px gap
- [ ] First status card: left border-radius 6px; last card: right border-radius 6px
- [ ] Progress bars: 15px height on main card, 4px height on status cards
- [ ] Color-coded slider tracks: green (`$color-on-track`), yellow (`$color-lagging`), red (`$color-text-info`), grey (`$color-not-started`)
- [ ] Card name badges: pill-shaped (`border-radius: 1.6em`), uppercase text, color-coded backgrounds
- [ ] Slider thumb: 14px circle, white background, semi-transparent (opacity 0.5), hidden when disabled

### 8.10 Internationalization (i18n)

- [ ] `t('myProgressLabel')` used for main card title
- [ ] `t('okrsLabel')` used for OKR count label on each status card
- [ ] `t('contributorsLabel')` used for contributor tooltip
- [ ] `t('deltaProgressHover')` referenced but dormant (commented out)
- [ ] Hard-coded strings remain: `"On Track"`, `"Lagging"`, `"At Risk"`, `"Not Started"`, `"Objective(s)"`, `"Key Result(s)"`

### 8.11 Accessibility

- [ ] Slider has `aria-label=""` (empty - needs improvement)
- [ ] Tooltips provided for contributors count and delta progress
- [ ] Cards are clickable `Box` elements (not `button` - may impact keyboard nav)
- [ ] Unique `id` attributes on cards and score elements for test/automation selectors

### 8.12 Test Coverage

- [ ] Current test: shallow render existence check only (`index.test.tsx`)
- [ ] Missing tests: card click handler invocation
- [ ] Missing tests: score display with various data states
- [ ] Missing tests: color mapping via `getCardColor`
- [ ] Missing tests: active class toggle
- [ ] Missing tests: fallback rendering for null/empty data
- [ ] Missing tests: tooltip rendering
- [ ] Missing tests: i18n translation keys

---

## 9. Recommendations for Improvement

| Area | Recommendation | Priority |
|------|---------------|----------|
| Type Safety | Replace `React.FC<any>` with a proper TypeScript interface for props | High |
| Dead Code | Remove commented-out delta progress and `handleProgressOpen` code | Medium |
| Unused State | Remove `anchorEl`, `open`, `popupView` states if popover feature is deprecated | Medium |
| Loading State | Add skeleton/loading UI while `dashboardProgressStatus === 'pending'` | Medium |
| Error State | Add error banner or fallback UI when `dashboardProgressStatus === 'error'` | Medium |
| Accessibility | Add meaningful `aria-label` to sliders and use `<button>` for clickable cards | Medium |
| i18n | Translate hard-coded strings ("On Track", "Lagging", etc.) | Low |
| Testing | Add comprehensive unit tests covering all states and interactions | High |
| Performance | Memoize `ProgressCard` with `React.memo` or extract as a named component | Low |
| Guard Clause | Add null check for `dashboardProgressData` before destructuring | High |
