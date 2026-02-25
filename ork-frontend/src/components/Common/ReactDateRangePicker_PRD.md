# ReactDateRangePicker — Product Requirements Document (PRD)

> **Version:** 1.0
> **Date:** 2026-02-25
> **Status:** Migration-Ready Reference
> **Source:** `ork-frontend/src/components/Common/ReactDateRangePicker.js`
> **Consumers:** 40+ files across the application

---

## 1. Feature Overview

### 1.1 Purpose

`ReactDateRangePicker` is a **shared, polymorphic date-selection component** used across the entire Unlock OKR application. It renders a trigger UI element (button, input field, or chip) that opens a calendar popover, supporting both **single-date** and **date-range** selection modes. It optionally includes an organizational **cycle dropdown** that constrains date boundaries and propagates cycle-change events to parent components.

### 1.2 Design Philosophy

The component is designed as a **single source of truth** for all date selection needs in the application. It uses a `type` prop to switch between drastically different UI presentations, making it a configuration-driven component rather than a composition-based one.

### 1.3 Key Capabilities

| Capability | Description |
|---|---|
| Single date selection | User picks one date from a calendar |
| Date range selection | User picks a start and end date from a dual-calendar view |
| Cycle-bound date selection | Dates are constrained within an organizational cycle (quarter/year) |
| Cycle switching | User can switch between cycles, which adjusts min/max dates |
| Cycle change confirmation | Modal warns if changing cycles affects contributors or scores |
| Due date display with overdue alert | Shows due date with history tooltip and overdue warnings |
| Future check-in week view | Special calendar view with date state indicators |
| Reset capability | Optional reset button to clear selected dates |
| Disabled/Locked state | Entire component can be disabled based on permissions |

---

## 2. Props API Reference

### 2.1 Core Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| `type` | `string` | — | Yes | Determines trigger UI variant. See §2.2 for all values. |
| `selectionType` | `'range' \| 'single'` | `'range'` | No | Whether to pick a range or a single date |
| `handleDateSelection` | `function` | — | Yes | Callback: `(range, startDT, endDT, selectionType, isCycleChanged, selectedQuarterData, prevCycleDetails) => void` |
| `startDateValue` | `Date \| string \| null` | — | No | Initial start date value |
| `endDateValue` | `Date \| string \| null` | — | No | Initial end date value |
| `minimumDate` | `Date \| string` | — | Yes | Earliest selectable date |
| `maximumDate` | `Date \| string` | — | Yes | Latest selectable date |

### 2.2 Type Prop Values & Their Trigger UI

| `type` Value | Trigger UI | Calendar Display | Used In |
|---|---|---|---|
| `GoalAttribute` | Text input field | OKRPopover with dual calendar + cycle dropdown | Goal creation/edit |
| `CreateKR` | Text input field | OKRPopover with dual calendar + cycle dropdown | Key Result creation |
| `KRAttribute` | Text input field | OKRPopover with dual calendar | Key Result attributes |
| `ContributorList` | Text input field | OKRPopover with single calendar | Contributor date selection |
| `CreateObjectiveAttribute` | Text input field | OKRPopover with dual calendar | Objective creation |
| `GlobalTask` | OKRButton with due-date chip + cancel + overdue alert | Material UI Popper with ClickAwayListener | Task management |
| `OneOnOneTask` | OKRButton with calendar icon | OKRPopover | 1-on-1 meetings |
| `FutureCheckIns` | OKRButton or chip with icon | OKRPopover with single calendar + state indicators | Weekly check-ins |
| `EditSOTimeFrame` | OKRButton with edit icon | OKRPopover | Strategic Objectives edit |
| `SO` | OKRButton with calendar icon | OKRPopover | Strategic Objectives create |
| `WeeklyTrend` | Two OKRButtons (start → end) with forward arrow | OKRPopover | Weekly trend analysis |
| `PipReviewDates` | OKRButton with meeting icon | OKRPopover with single calendar | PIP review dates |
| `FeedbackDates` | Text input field | OKRPopover | Feedback date selection |
| `PipDateRange` | Text input field with PIP tooltip | OKRPopover | PIP date range |

### 2.3 Calendar & Display Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `numberOfCalendars` | `number` | `Enums.TWO` (2) | 1 = single month view, 2 = side-by-side months |
| `selectedDateRange` | `MomentRange \| Moment \| null` | — | Controlled state for selected dates |
| `setSelectedDateRange` | `function` | — | State setter for selected dates |
| `isDateRangeTextFieldVisible` | `boolean` | `false` | Shows the text input trigger |
| `isOnlyDueDateVisible` | `boolean` | `false` | Shows the due date button trigger with cycle info |
| `showBottomText` | `boolean` | `false` | Shows cycle info + due days text below the trigger |
| `bottomChildComponent` | `JSX.Element` | `<></>` | Custom component rendered in calendar footer or below trigger |
| `calendarTitle` | `string` | — | Overrides the default calendar header title |
| `placeholderText` | `string` | — | Placeholder for input/button text |
| `isTooltip` | `boolean` | `false` | Shows date range as tooltip on hover |
| `tooltipText` | `string` | `''` | Custom tooltip text (used for PipDateRange type) |
| `customClassName` | `string` | — | Additional CSS class for the trigger element |

### 2.4 Cycle Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isCycleVisible` | `boolean` | `false` | Shows cycle dropdown in calendar header |
| `isCycleDisable` | `boolean` | `false` | Disables cycle dropdown interaction |
| `allCycleDetails` | `object` | — | Full cycle configuration with `cycleDetails` array |
| `selectedCycleDetails` | `object` | — | Currently active cycle: `{ organisationCycleId, startDate, endDate, symbol, year, cycleStatus }` |
| `setSelectedCycleDetails` | `function` | — | State setter for cycle selection |
| `isCurrentCycle` | `object \| null` | — | Reference to the current organizational cycle for comparison |

### 2.5 State & Behavioral Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isDatePickerDisable` | `boolean` | `false` | Disables the entire date picker |
| `isResetButtonVisible` | `boolean` | `false` | Shows a reset/remove date button |
| `handleResetButtonClick` | `function` | — | Callback when reset button is clicked |
| `resToUseInCalendar` | `object` | — | Goal response data used for cycle-change validation (contains `myGoalsDetails`) |
| `editModee` | `boolean` | — | Indicates edit mode — enables cycle-change confirmation modals |
| `setEditModee` | `function` | — | State setter for edit mode |
| `KRDateRangeDetail` | `object` | — | Pre-set date range: `{ start, end }` — used for Key Results |

### 2.6 Popover Positioning Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isCustomStyle` | `boolean` | — | Enables custom MUI Popover styles |
| `popperAnchorOrigin` | `object` | `{ vertical: 'top', horizontal: 'left' }` | MUI Popover anchor origin |
| `popperTransformOrigin` | `object` | `{ vertical: 'top', horizontal: 'left' }` | MUI Popover transform origin |
| `popperAnchorPosition` | `object` | — | Absolute positioning for the popover |

### 2.7 GlobalTask-Specific Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isCreateTaskDetails` | `object` | — | Task metadata: `{ dueDateText, isDueDateUpdated, dueDateHistoryList, isKRandDueDateRemove, isCreateTask, isOverDue, overDueText }` |
| `uniqueId` | `string` | — | Unique DOM ID prefix for the trigger button |
| `callingFrom` | `string` | — | `'GlobalTask'` for body-level mounting, otherwise mounts in `#kr-task-drawer` |

### 2.8 FutureCheckIns-Specific Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `futureCheckInsDisplayDate` | `string` | `''` | Display text for the check-in date chip |
| `futureCheckInsIcon` | `JSX.Element \| null` | `null` | Icon shown beside the check-in date |
| `extraParams` | `object` | `{}` | Passed directly to `DateRangePicker`: `{ stateDefinitions, dateStates, defaultState }` |
| `extraEndDate` | `Date \| null` | `null` | Additional end date reference |

---

## 3. Functional Behavior

### 3.1 Initialization Flow

```
Component Mounts
  │
  ├─ Read cycleId, cycleDetail, cycleDuration, year from localStorage
  │
  ├─ Initialize local state:
  │    ├─ selectedMinDate ← minimumDate prop
  │    ├─ selectedMaxDate ← maximumDate prop
  │    ├─ currentCycleId ← cycleId from localStorage
  │    ├─ currentSelectedCycleYear ← year from localStorage
  │    └─ selectedDateRange ← computed from startDateValue/endDateValue
  │
  ├─ useEffect[]: Set selectedDateRange from startDateValue + endDateValue
  │    ├─ If selectionType === 'range' && both dates exist → moment().range(start, end)
  │    ├─ If only startDateValue exists → moment(startDateValue)
  │    └─ Otherwise → null
  │
  ├─ useEffect[minimumDate]: Update selectedMinDate when prop changes
  │
  ├─ useEffect[maximumDate]: Update selectedMaxDate when prop changes
  │
  ├─ useEffect[KRDateRangeDetail]: Override selectedDateRange if KR detail exists
  │
  └─ useEffect[resToUseInCalendar]: Extract contributor count and score for cycle-change validation
```

### 3.2 Calendar Open/Close Flow

```
User clicks trigger (input/button)
  │
  ├─ handleCalenderToggle(e)
  │    ├─ e.preventDefault() + e.stopPropagation()
  │    ├─ If type === 'EditSOTimeFrame': re-sync selectedDateRange from props
  │    ├─ Set calenderAnchorEl = e.currentTarget
  │    └─ Toggle openCalender state
  │
  ├─ Calendar Popover Opens
  │    ├─ If type === 'GlobalTask': Material UI Popper + ClickAwayListener
  │    └─ All other types: OKRPopover (Material UI Popover wrapper)
  │
  └─ Calendar Closes When:
       ├─ User selects a date/range → handleSelect closes it
       ├─ User clicks outside (ClickAwayListener for GlobalTask)
       ├─ OKRPopover onClose fires
       ├─ handleClose() is called
       └─ handleReset() is called
```

### 3.3 Date Selection Flow

```
User selects date(s) on calendar
  │
  ├─ handleSelect(range)
  │    ├─ If selectionType === 'range':
  │    │    ├─ startDT = formatDate(range.start._d)  →  'MM/DD/YYYY'
  │    │    └─ endDT = formatDate(range.end._d)  →  'MM/DD/YYYY'
  │    └─ If selectionType === 'single':
  │         └─ startDT = formatDate(range._d)
  │
  ├─ Call parent: handleDateSelection(range, startDT, endDT, selectionType, false, selectedCycleDetails, selectedCycleDetails)
  │    │     isCycleChanged = false (user selected dates, not cycle)
  │
  └─ setOpenCalender(false)  →  Close calendar
```

### 3.4 Cycle Change Flow

```
User selects new cycle from CycleDropdown
  │
  ├─ handleCycleChange(id, quarterData, year)
  │
  ├─ CONDITION CHECK (all must be true for modal):
  │    ├─ New cycle !== current cycle (organisationCycleId mismatch)
  │    ├─ Goals exist (resToUseInCalendar.myGoalsDetails.length > 0)
  │    ├─ Multiple contributors (contributor > 1)
  │    └─ In edit mode (editModee === true)
  │
  ├─ If score > 0 (has contributions):
  │    └─ Show modal type 'dateRangeCycleChange' → "OkrContributorAndContribution" message
  │
  ├─ Else if no score but has contributors:
  │    └─ Show modal type 'dateRangeCycleChange1' → "OkrContributorNoContribution" message
  │
  ├─ Else (no risk):
  │    └─ Proceed directly → updateCycleDetails(quarterData, year)
  │
  └─ Modal Confirmation:
       ├─ action === 1 (Confirm): updateCycleDetails(quarterData, year)
       └─ action !== 1 (Cancel): Close modal, keep current cycle
```

### 3.5 updateCycleDetails Flow

```
updateCycleDetails(quarterData, year)
  │
  ├─ Create new momentDate:
  │    ├─ range: moment().range(quarterData.startDate, quarterData.endDate)
  │    └─ single: moment(quarterData.startDate)
  │
  ├─ Update local state:
  │    ├─ setSelectedMinDate(quarterData.startDate)
  │    ├─ setSelectedMaxDate(quarterData.endDate)
  │    ├─ setCurrentCycleId(quarterData.organisationCycleId)
  │    ├─ setCurrentSelectedCycleYear(year)
  │    └─ setSelectedCycleDetails({ ...quarterData, year })
  │
  └─ Call parent: handleDateSelection(
       momentDate,
       quarterData.startDate,
       quarterData.endDate,
       selectionType,
       true,                        ← isCycleChanged = true
       { ...quarterData, year },    ← new cycle details
       selectedCycleDetails          ← previous cycle details
     )
```

---

## 4. UI States

### 4.1 Trigger UI States

| State | Condition | Visual |
|---|---|---|
| **Default (empty)** | No date selected, `selectedDateRange` is null | Placeholder text or calendar icon |
| **Date selected** | `selectedDateRange` has value(s) | Formatted date string (e.g., "Jan 1, 2026 - Mar 31, 2026") |
| **Disabled** | `isDatePickerDisable === true` | Input/button is non-interactive, greyed out |
| **Locked (virtual disable)** | Parent wraps in `disabled-virtual` CSS class | Component renders but is visually locked |
| **With overdue alert** | GlobalTask type + `isCreateTaskDetails.isOverDue === true` | Red alert icon with "Overdue (X days)" tooltip |
| **With due date history** | GlobalTask type + `isCreateTaskDetails.isDueDateUpdated === true` | Tooltip shows change history table |
| **Future check-in chip** | FutureCheckIns type + `futureCheckInsDisplayDate` exists | Chip with icon and date text |

### 4.2 Calendar Popover States

| State | Condition | Visual |
|---|---|---|
| **Closed** | `openCalender === false` | No popover rendered |
| **Open — Range mode** | `openCalender && selectionType === 'range'` | Dual calendar with range highlight, header shows "Select a date range" |
| **Open — Single mode** | `openCalender && selectionType === 'single'` | Single calendar (or dual), header shows custom title or "Select a date" |
| **With cycle dropdown** | `isCycleVisible === true` | CycleDropdown appears in calendar header |
| **Cycle disabled** | `isCycleDisable === true` | Cycle dropdown is visible but non-interactive |
| **Cycle — future warning** | Selected cycle ID > current cycle ID | Yellow "future cycle" indicator on dropdown |
| **Cycle — contributor source lock** | `resToUseInCalendar.source !== 0` in edit mode | Cycle dropdown is locked (cannot change) |

### 4.3 Confirmation Modal States

| State | Condition | Message |
|---|---|---|
| **Hidden** | `modalProps.open === false` | Not rendered |
| **Cycle change — with contributions** | `type === 'dateRangeCycleChange'` | "OkrContributorAndContribution" (contributors have progress) |
| **Cycle change — without contributions** | `type === 'dateRangeCycleChange1'` | "OkrContributorNoContribution" (contributors exist, no progress) |

### 4.4 Footer Bar States

| State | Condition | Visual |
|---|---|---|
| **With due days text** | `showBottomText === true` | Inside popover: due days text on left. Below trigger: cycle symbol + due days. |
| **With custom component** | `bottomChildComponent` provided | Custom JSX rendered in footer |
| **Range selected footer** | `selectionType === 'range'` && dates selected | "Selected: Jan 1, 2026 - Mar 31, 2026" on right side |

---

## 5. Data Flow Architecture

### 5.1 State Ownership

```
┌─────────────────────────────────────────────────────────────┐
│  PARENT COMPONENT (e.g., GoalAttributeDetail)               │
│                                                              │
│  Owned State:                                                │
│  ├─ selectedDateRange / setSelectedDateRange                 │
│  ├─ selectedCycleDetails / setSelectedCycleDetails           │
│  ├─ allCycleDetails                                          │
│  ├─ isCurrentCycle                                           │
│  ├─ editModee / setEditModee                                 │
│  ├─ goalsAttribute.startDate / endDate                       │
│  └─ resToUseInCalendar                                       │
│                                                              │
│  Passes via props ↓                                          │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐   │
│  │  ReactDateRangePicker                                  │   │
│  │                                                        │   │
│  │  Internal State:                                       │   │
│  │  ├─ selectedMinDate / selectedMaxDate  (local clones) │   │
│  │  ├─ openCalender / calenderAnchorEl   (popover)       │   │
│  │  ├─ currentCycleId / currentSelectedCycleYear         │   │
│  │  ├─ modalProps  (confirmation dialog)                  │   │
│  │  ├─ contributor / score (extracted from calendar res)  │   │
│  │  └─ Reads from localStorage: cycleId, cycleDetail,    │   │
│  │     cycleDuration, year                                │   │
│  │                                                        │   │
│  │  Calls parent back via:                                │   │
│  │  ├─ handleDateSelection(range, start, end, ...)       │   │
│  │  ├─ setSelectedDateRange(range)                        │   │
│  │  ├─ setSelectedCycleDetails(cycleDetails)              │   │
│  │  ├─ setEditModee(value)                                │   │
│  │  └─ handleResetButtonClick()                           │   │
│  │                                                        │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │  CycleDropdown (sub-component)                   │   │   │
│  │  │  ├─ Renders cycle list from allCycleDetails      │   │   │
│  │  │  ├─ Calls handleCycleChange on selection         │   │   │
│  │  │  └─ Locks if resToUseInCalendar.source !== 0     │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                        │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │  DateRangePicker (react-daterange-picker)        │   │   │
│  │  │  ├─ Receives min/max dates                       │   │   │
│  │  │  ├─ Receives current value                       │   │   │
│  │  │  └─ Calls onSelect → handleSelect               │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  └───────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Data Sources

| Data | Source | Format |
|---|---|---|
| Cycle configuration | `localStorage('cycleDetail')` | JSON string → parsed object |
| Current cycle ID | `localStorage('cycleId')` | String → parseInt |
| Cycle duration | `localStorage('cycleDuration')` | String |
| Current year | `localStorage('year')` | String |
| Goal data for validation | `resToUseInCalendar` prop | Object with `myGoalsDetails` array |

### 5.3 Date Format Pipeline

```
Input (props)                    Internal (moment)              Output (callback)
─────────────────────           ──────────────────             ─────────────────
startDateValue (string/Date) →  moment().range() object    →   formatDate() → 'MM/DD/YYYY'
endDateValue (string/Date)   →  (or moment() for single)  →   Raw moment range also passed
minimumDate (string/Date)    →  moment(new Date(...))      →   (used for calendar bounds)
maximumDate (string/Date)    →  moment(new Date(...))      →   (used for calendar bounds)
```

---

## 6. Dependencies

### 6.1 External Libraries

| Library | Version Constraint | Usage |
|---|---|---|
| `react-daterange-picker` | — | Core calendar rendering + date range selection |
| `react-daterange-picker/dist/css/react-calendar.css` | — | Calendar CSS styles |
| `moment` | — | All date manipulation, formatting, and range creation |
| `moment-range` | — | `moment().range()` used for date range objects |
| `@material-ui/core` | v4.x | Box, Button, Typography, Tooltip, Popper, ClickAwayListener, Paper, List, ListItem, Badge |
| `react-i18next` | — | `useTranslation()` for all user-facing text |

### 6.2 Internal Components

| Component | Path | Usage |
|---|---|---|
| `CycleDropdown` | `./CycleDropdown.tsx` | Renders cycle selection dropdown inside calendar header |
| `CycleDropdownData` | `./CycleDropdownData` | Sub-component of CycleDropdown for rendering cycle list |
| `OKRPopover` | `./OKRPopover.tsx` | Wrapper around MUI Popover for all non-GlobalTask calendars |
| `OKRButton` | `./OKRButton` | Reusable button component used for triggers and actions |
| `AlertDialog` | `./Dialog` | Confirmation modal for cycle-change warnings |

### 6.3 Utility Functions

| Function | Path | Format Output |
|---|---|---|
| `formatDate(date)` | `config/utils.js` | `'MM/DD/YYYY'` |
| `getMonthDate(date)` | `config/utils.js` | `'MMM D'` (e.g., "Jan 1") |
| `getMonthDateYear(date)` | `config/utils.js` | `'MMM D, YYYY'` (e.g., "Jan 1, 2026") |
| `getDateMonthTime(date)` | `config/utils.js` | `'D MMM'` (e.g., "1 Jan") |
| `getMonthDateYearTime(date)` | `config/utils.js` | `'MMM D, YYYY'` |
| `getDueDaysText(start, end, cycle)` | `config/utils.js` | "Due in X days" / "Overdue by X days" / "X days term" |
| `getDueDays(start, end, isCurrentCycle)` | `config/utils.js` | Number (day difference + 1) |
| `getLocalStorageItem(key)` | `services/StorageService` | String value from localStorage |

### 6.4 SVG Icons

| Icon | Source | Used In |
|---|---|---|
| `CalendarIcon` | `config/svg/CommonSvgIcon` | Trigger buttons for SO, OneOnOneTask, due-date |
| `ForwardArrow` | `config/svg/ArrowSvg` | WeeklyTrend: separator between start/end buttons |
| `AlertInfoIcon` | `config/svg/CommonSvg` | GlobalTask: overdue warning |
| `DueDateIcon` | `config/svg/CommonSvg` | GlobalTask: due date button |
| `MeetingDays` | `config/svg/CommonSvg` | PipReviewDates: trigger button |
| `EditIcon` | `config/svg/CommonSvg` | EditSOTimeFrame: edit trigger |
| `CancelIcon` | `config/svg/Action` | GlobalTask: reset/clear button |
| `DownFilledArrow` | `config/svg/ArrowSvg` | CycleDropdown: expand icon |
| `CycleIcon` | `config/svg/CommonSvg` | CycleDropdown: cycle indicator |

### 6.5 Translation Keys (i18n)

| Key | Context |
|---|---|
| `dateRangeTitle` | Calendar header for range mode ("Select a date range") |
| `singleDateTitle` | Calendar header for single mode ("Select a date") |
| `dateRangeBottomRightText` | Footer label ("Selected") |
| `dueDateText` | Placeholder for due date |
| `selectedDate` | PIP review date placeholder |
| `editTimeFrame` | Edit SO timeframe tooltip |
| `cycle` | "Cycle" label prefix |
| `currentCycle` | Cycle tooltip text |
| `futureCycle` | Future cycle warning tooltip |
| `contributorCannot` | Source-locked cycle tooltip |
| `OkrContributorAndContribution` | Modal: cycle change with contributions |
| `OkrContributorNoContribution` | Modal: cycle change without contributions |
| `removeDate` | Reset button text (commented out) |
| `blankSelection` | Creation flow tooltip |
| `PipListDateRangeText` | PIP date range tooltip |
| `dueOnNew` | Due date tooltip HTML |
| `dueDateChangeHistory` | Due date history tooltip title |
| `changedOnDate` | History column header |
| `changedToDate` | History column header |
| `checkInValidation` | Check-in validation (commented reference) |

---

## 7. Validation Rules

### 7.1 Date Boundary Validation

| Rule | Enforced By | Behavior |
|---|---|---|
| Dates must be ≥ minimumDate | `DateRangePicker` `minimumDate` prop | Calendar greys out dates before minimum |
| Dates must be ≤ maximumDate | `DateRangePicker` `maximumDate` prop | Calendar greys out dates after maximum |
| Min/max update on prop change | `useEffect[minimumDate]`, `useEffect[maximumDate]` | Local state syncs when parent changes bounds |
| Cycle changes reset min/max | `updateCycleDetails()` | New cycle's startDate/endDate become new bounds |

### 7.2 Cycle Change Validation

| Rule | Condition | Action |
|---|---|---|
| Warn if contributors + score exist | `contributor > 1 && score > 0 && editModee` | Show "dateRangeCycleChange" modal |
| Warn if contributors only | `contributor > 1 && !score && editModee` | Show "dateRangeCycleChange1" modal |
| Block cycle change if source ≠ 0 | `resToUseInCalendar.source !== 0` in CycleDropdown | CycleDropdown becomes non-interactive |
| Imported goals lock cycle | `goalsAttribute.importedId > 0` (parent) | `isCycleDisable={true}` passed to component |

### 7.3 Disable Rules

| Condition | Effect |
|---|---|
| `isDatePickerDisable === true` | Trigger element is disabled, clicks ignored |
| `isLocked === true` (parent) | Parent wraps component in `disabled-virtual` CSS class |
| `goalsAttribute.isDefaultGoalObjective` (parent) | Same as locked |
| `isCycleDisable === true` | Cycle dropdown disabled but calendar still works |

---

## 8. Error Handling Scenarios

### 8.1 Null/Undefined Date Handling

| Scenario | Handling |
|---|---|
| `startDateValue` is null/undefined | Display value shows empty string, `selectedDateRange` set to null |
| `endDateValue` is null/undefined | Range mode shows empty, single mode falls back to startDateValue only |
| `minimumDate` is null | `useEffect` skips update (`minimumDate && setSelectedMinDate(...)`) |
| `maximumDate` is null | `useEffect` skips update (`maximumDate && setSelectedMaxDate(...)`) |
| `selectedDateRange` is null | Trigger shows placeholder text or empty state |
| `KRDateRangeDetail.start/end` missing | `useEffect` condition check prevents range creation |

### 8.2 Cycle Data Edge Cases

| Scenario | Handling |
|---|---|
| `allCycleDetails` is empty/null | CycleDropdown renders nothing; no cycle navigation possible |
| `selectedCycleDetails` is null | Cycle text shows empty, due days text shows empty |
| `cycleDetail` in localStorage is empty | `JSON.parse('')` may throw; component initializes with null |
| Cycle change cancelled by user | `handleCloseModal` with action !== 1 closes modal, no state change |
| `resToUseInCalendar` is undefined | `useEffect` safely accesses via optional chaining (`?.`) |

### 8.3 Calendar Popover Edge Cases

| Scenario | Handling |
|---|---|
| Click on already-open calendar trigger | `setOpenCalender((prev) => !prev)` toggles it closed |
| GlobalTask: Popper container missing | Falls back: if `callingFrom !== 'GlobalTask'`, uses `#kr-task-drawer` |
| EditSOTimeFrame: stale date range | Re-syncs `selectedDateRange` from props on every toggle open |
| Scroll positioning for GlobalTask | `handlePopperScroll` uses `setTimeout(100ms)` + `scrollIntoView` |

---

## 9. CSS Class Architecture

### 9.1 Key CSS Classes

| Class | Element | Purpose |
|---|---|---|
| `calender-control-popover` | OKRPopover/Popper | Main popover container |
| `calender-global-popover` | Popper (GlobalTask only) | GlobalTask-specific popover styling |
| `calender-checkins-popover` | OKRPopover | FutureCheckIns-specific popover styling |
| `task-calender-control-popover` | Popper (GlobalTask) | Task calendar popper override |
| `calender-control-inner` | OKRPopover inner wrapper | Inner content container |
| `calender-control-area` | Box | Calendar content wrapper |
| `not-range-cal` | Box (modifier) | Applied when `selectionType === 'single'` |
| `date-range-header` | Box | Header containing title + cycle dropdown |
| `calender-footer-bar` | Box | Footer with due days + selected range |
| `cycle-and-remaining-days` | Box | Below-trigger cycle info + due days |
| `timeline-field` | Box | Trigger wrapper for due-date/calendar views |
| `calendar-btn` | Box | Button wrapper inside timeline field |
| `selected-cal-chip` | Box | FutureCheckIns chip container |
| `selected-item selected-due-on` | Box | GlobalTask selected state container |
| `active-popup` | Box (modifier) | Applied to GlobalTask when calendar is open |
| `due-date-history` | Box | GlobalTask due date + cancel button wrapper |

---

## 10. Migration Considerations

### 10.1 Critical Migration Notes

1. **Moment.js dependency:** The component deeply relies on `moment` and `moment-range`. Migration should consider replacing with `date-fns`, `dayjs`, or native `Intl` APIs. All date formatting functions in `config/utils.js` will need equivalents.

2. **react-daterange-picker:** This is the core calendar library. Evaluate modern alternatives like `react-day-picker`, `react-date-range`, or a headless date picker library (e.g., `@internationalized/date`).

3. **Material UI v4 → v5+:** The component uses MUI v4 APIs (`Popover`, `Popper`, `ClickAwayListener`, `ExpansionPanel`). These need MUI v5+ equivalents (`Accordion` replaces `ExpansionPanel`, etc.).

4. **localStorage coupling:** The component reads directly from localStorage (`cycleId`, `cycleDetail`, `cycleDuration`, `year`). Consider injecting these via props or a context provider.

5. **Type-based branching:** The `type` prop creates ~12 different UI variants via conditional rendering. Consider decomposing into smaller, focused components (e.g., `DateRangeInput`, `DueDateButton`, `CheckInDatePicker`) that share a common calendar hook.

6. **Callback signature:** `handleDateSelection` has 7 positional parameters. Consider using a single options object: `handleDateSelection({ range, startDate, endDate, selectionType, isCycleChanged, newCycleDetails, prevCycleDetails })`.

7. **Controlled state split:** `selectedDateRange` and `setSelectedDateRange` are owned by the parent but also manipulated internally (in `useEffect` and `handleSelect`). This creates potential sync issues.

### 10.2 Recommended Migration Architecture

```
New Architecture:
├─ useDateRangePicker()          ← Custom hook for all state + logic
├─ DatePickerTrigger             ← Renders trigger UI based on variant
│   ├─ DateInputTrigger          ← Text input variant
│   ├─ DueDateButtonTrigger      ← GlobalTask due date variant
│   ├─ IconButtonTrigger         ← Simple icon button variant
│   └─ ChipTrigger               ← FutureCheckIns chip variant
├─ DateCalendarPopover           ← Popover with calendar
│   ├─ CalendarHeader            ← Title + CycleSelector
│   ├─ CalendarBody              ← Date picker (new library)
│   └─ CalendarFooter            ← Due days text + selected range
├─ CycleSelector                 ← Standalone cycle dropdown
└─ CycleChangeConfirmation       ← Confirmation dialog
```

### 10.3 Prop Mapping for Migration

The `handleDateSelection` callback is the **primary integration point** for all consumers. Every parent component implements this callback to process selected dates. During migration, ensure the callback contract is preserved or all 40+ consumers are updated simultaneously.

---

## 11. Consumer Modules Summary

| Module | Files Using Component | Primary Type Values |
|---|---|---|
| **Goals / OKR** | GoalAttributeDetail, CreateKeyResult, KeyResultAttributes, CreateObjectiveDetail, KrDateSelection, AddContributorDetail, ContributorList | GoalAttribute, CreateKR, KRAttribute, ContributorList, CreateObjectiveAttribute |
| **Tasks** | AddGenericTask, GlobalTaskDrawer, GlobalTasksList, TaskQuickLinks, TaskList | GlobalTask |
| **Engagement / 1-on-1** | RequestOneOnOneForm, OneOnOneTaskList, MomDrawer, LaunchTemplate, GenerateTaskList | OneOnOneTask, FeedbackDates |
| **Strategic Objectives** | Attributes, TimeFrameDropdown | SO, EditSOTimeFrame |
| **Performance Development** | PipDetails, ReviewDates, CreateFeedbackDrawer, CreateThreeSixtyExperienceDrawer, CommonFilters | PipDateRange, PipReviewDates, FeedbackDates |
| **Performance Reviews** | PerformanceInputsStream, AssessmentSettingVisibility, GeneralSettings | FeedbackDates |
| **Goals Review** | TrainingData, TeamReviewFinalRating, CreateGoalReview, AssignUsers | Various |
| **KPI** | CreateDefaultKpi, DefaultKpiAttributes | CreateKR |
| **Weekly Check-ins** | WeekRangeTabsScrollar | FutureCheckIns |
| **Weekly Trend** | WeeklyTrendDetails | WeeklyTrend |
| **Admin Settings** | CreateCycleForm, CreateDefaultOkr, DefaultKeyResultAttributes, DownloadReports | Various |
| **Recognition** | Recognize | FeedbackDates |
| **Letter Generation** | LetterGen | PipDateRange |
| **Perform** | Perform index | FeedbackDates |
| **User Management** | CreateUserForm | FeedbackDates |
