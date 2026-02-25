# ReactDateRangePicker — Functional Flow Checklist

> **Version:** 1.0
> **Date:** 2026-02-25
> **Purpose:** End-to-end functional validation for migration
> **Companion:** `ReactDateRangePicker_PRD.md`

---

## How to Use This Checklist

- Each section targets a specific functional area
- Items marked with `[ ]` are testable assertions
- Items are grouped by: **Initialization → Interaction → Output → Edge Cases**
- Test each `type` variant independently where indicated
- "Parent" refers to any consumer component (40+ files)

---

## 1. Component Initialization

### 1.1 Default State Setup
- [ ] Component reads `cycleId` from localStorage on mount
- [ ] Component reads `cycleDetail` from localStorage and parses JSON on mount
- [ ] Component reads `cycleDuration` from localStorage on mount
- [ ] Component reads `year` from localStorage on mount
- [ ] `selectedMinDate` initializes to `minimumDate` prop value
- [ ] `selectedMaxDate` initializes to `maximumDate` prop value
- [ ] `openCalender` initializes to `false` (calendar is closed)
- [ ] `calenderAnchorEl` initializes to `null`
- [ ] `modalProps` initializes to `{ open: false, message: '' }`
- [ ] `currentCycleId` initializes to localStorage `cycleId`
- [ ] `currentSelectedCycleYear` initializes to localStorage `year`

### 1.2 Date Range Initialization (useEffect on mount)
- [ ] When `selectionType === 'range'` AND both `startDateValue` and `endDateValue` exist → `selectedDateRange` is set to `moment().range(startDateValue, endDateValue)`
- [ ] When `selectionType === 'range'` AND only `startDateValue` exists (no endDateValue) → `selectedDateRange` is set to `moment(startDateValue)`
- [ ] When `selectionType !== 'range'` AND `startDateValue` exists → `selectedDateRange` is set to `moment(startDateValue)`
- [ ] When neither `startDateValue` nor `endDateValue` exist → `selectedDateRange` is `null`

### 1.3 Prop-Driven State Sync
- [ ] When `minimumDate` prop changes → `selectedMinDate` updates to new value
- [ ] When `minimumDate` prop is `null/undefined` → `selectedMinDate` does NOT update (guard: `minimumDate && setSelectedMinDate(...)`)
- [ ] When `maximumDate` prop changes → `selectedMaxDate` updates to new value
- [ ] When `maximumDate` prop is `null/undefined` → `selectedMaxDate` does NOT update
- [ ] When `KRDateRangeDetail` prop is provided with `start` and `end` → `selectedDateRange` is overridden with the KR range
- [ ] When `KRDateRangeDetail` is missing `start` or `end` → no override occurs

### 1.4 Contributor/Score Extraction (for cycle-change validation)
- [ ] When `resToUseInCalendar.myGoalsDetails` changes → `contributor` state updates to array of contributor counts
- [ ] When `resToUseInCalendar.myGoalsDetails` changes → `score` state updates to array of scores
- [ ] When `resToUseInCalendar` is `undefined` → no error thrown (optional chaining handles it)

---

## 2. Trigger UI Rendering

### 2.1 Type: Text Input Field (`isDateRangeTextFieldVisible === true`)
- [ ] Renders `<input type="text" readOnly>` element
- [ ] Input has `id="date-range-inputfield"`
- [ ] Input has `aria-label="CalenderDate"`
- [ ] Input has `className="form-control"`
- [ ] When `placeholderText` provided → shows as input placeholder
- [ ] When `isDatePickerDisable === true` → input has `disabled` attribute
- [ ] **Range mode display:** Shows `"MMM D, YYYY - MMM D, YYYY"` when both dates selected
- [ ] **Range mode empty:** Shows empty string when no dates selected
- [ ] **Single mode display:** Shows `"MMM D, YYYY"` when date selected
- [ ] **Single mode empty:** Shows empty string when no date selected
- [ ] Clicking input calls `handleCalenderToggle` → opens calendar

### 2.2 Type: `PipDateRange` (subtype of text input)
- [ ] Renders with `Tooltip` showing `tooltipText` or fallback `t('PipListDateRangeText')`
- [ ] Same input field behavior as standard text input
- [ ] Tooltip has `arrow` prop enabled

### 2.3 Type: `FeedbackDates`
- [ ] Renders text input field with `Tooltip`
- [ ] Tooltip title is `t('')` (empty tooltip)
- [ ] Same display formatting as standard text input

### 2.4 Type: `PipReviewDates`
- [ ] Renders `OKRButton` with `MeetingDays` icon
- [ ] When date selected → button shows `"MMM D, YYYY"` formatted date
- [ ] When no date selected → button shows `t('selectedDate')`
- [ ] Title and text props are identical (same content)

### 2.5 Type: `FutureCheckIns`
- [ ] When `futureCheckInsDisplayDate` is non-empty:
  - [ ] Renders a chip container (`selected-cal-chip` class)
  - [ ] Shows `futureCheckInsIcon` if provided, otherwise empty
  - [ ] Shows `futureCheckInsDisplayDate` as button text
  - [ ] Has tooltip "View Check-in weeks" with `future-week-tooltip` class
  - [ ] Clicking the chip opens the calendar
- [ ] When `futureCheckInsDisplayDate` is empty:
  - [ ] Shows `OKRButton` with `CalendarIcon`
  - [ ] Shows `placeholderText` as title/text
  - [ ] Clicking the button opens the calendar

### 2.6 Type: `EditSOTimeFrame`
- [ ] Renders `OKRButton` with `EditIcon`
- [ ] Title is `t('editTimeFrame')`
- [ ] Has `editIcon` CSS class
- [ ] Clicking opens calendar AND re-syncs `selectedDateRange` from props

### 2.7 Type: `SO` (Strategic Objectives)
- [ ] Renders `OKRButton` with `CalendarIcon`
- [ ] Uses `customClassName` prop if provided
- [ ] Shows `placeholderText` as both title and text

### 2.8 Type: `GlobalTask`
#### 2.8.1 When date IS selected (`selectedDateRange` exists):
- [ ] Renders container with `selected-item selected-due-on` classes
- [ ] Container adds `active-popup` class when calendar is open
- [ ] Shows `OKRButton` with `DueDateIcon`
- [ ] Button text: `isCreateTaskDetails.dueDateText` OR `getMonthDateYear(selectedDateRange)`
- [ ] Button has `btn-link-type1` class
- [ ] Button respects `isDatePickerDisable` prop
- [ ] Button has unique ID: `{uniqueId}_due_on_btn` or `due_on_btn`
- [ ] **Due date history tooltip:** When `isDueDateUpdated && dueDateHistoryList.length > 0`:
  - [ ] Tooltip shows "Due Date Change History" title
  - [ ] Shows table with "Changed On" and "Changed To" columns
  - [ ] Lists each history item with formatted dates (`getMonthDateYearTime`)
  - [ ] Tooltip has `timeframe-tooltip due-date-history-tooltip` class
- [ ] **Default tooltip:** When no history → shows HTML content from `t('dueOnNew')`
- [ ] **Cancel/Reset button:** When NOT disabled AND NOT `isKRandDueDateRemove` → shows `CancelIcon` button that calls `handleReset`
- [ ] **Overdue alert:** When NOT `isCreateTask` AND `isOverDue`:
  - [ ] Shows `AlertInfoIcon` button
  - [ ] Tooltip: "Overdue (X days)" with line break
  - [ ] Has `alert-due-on` class and `tooltip-alert` tooltip class

#### 2.8.2 When date is NOT selected (`selectedDateRange` is null):
- [ ] Renders `OKRButton` with `DueDateIcon`
- [ ] Has `blue-btn` class
- [ ] Tooltip shows `t('dueOnNew')` as HTML
- [ ] Respects `isDatePickerDisable`
- [ ] Has unique ID: `{uniqueId}_due_on_btn` or `due_on_btn`

### 2.9 Type: `OneOnOneTask`
- [ ] Renders `OKRButton` with `CalendarIcon`
- [ ] When date selected → shows `"MMM D, YYYY"` formatted date as title and text
- [ ] When no date selected → shows `t('dueDateText')`

### 2.10 Type: `WeeklyTrend`
- [ ] Renders two `OKRButton` components separated by `ForwardArrow` icon
- [ ] Left button shows start date: `"MMM D, YYYY"`
- [ ] Right button shows end date: `"MMM D, YYYY"`
- [ ] Both buttons open the same calendar on click
- [ ] Container has `timeline-field wt-timeline-field` classes
- [ ] Each button has `wt-date-btn` class

### 2.11 Type: Due Date View (`isOnlyDueDateVisible === true`)
- [ ] Renders `OKRButton` with `CalendarIcon`
- [ ] **Range mode:** Text shows `"MMM D (CycleSymbol, Year)"` for end date
- [ ] **Single mode:** Text shows `"MMM D (CycleSymbol, Year)"` for selected date
- [ ] **Creation flow tooltip:** When `props.isCreationFlow` → title shows `t('blankSelection')`
- [ ] **Normal tooltip:** Shows full formatted date range
- [ ] Respects `isDatePickerDisable`
- [ ] Below button: renders `bottomChildComponent` inside Typography h6
- [ ] Container has `timeline-field` class

### 2.12 Tooltip Behavior (isTooltip prop)
- [ ] When `isTooltip === true` on text input types → tooltip shows the formatted date range
- [ ] When `isTooltip === false` → tooltip is empty string
- [ ] Tooltip has `tooltip-layout9` popper class

---

## 3. Calendar Popover Behavior

### 3.1 Opening the Calendar
- [ ] `handleCalenderToggle` prevents default event and stops propagation
- [ ] Sets `calenderAnchorEl` to `e.currentTarget`
- [ ] Toggles `openCalender` state (true ↔ false)
- [ ] If type is `EditSOTimeFrame`: re-syncs `selectedDateRange` from props before opening

### 3.2 Non-GlobalTask Calendar (OKRPopover)
- [ ] Uses `OKRPopover` component (Material UI Popover wrapper)
- [ ] Popover has `calender-control-popover` class
- [ ] Additional class `calender-checkins-popover` when type is `FutureCheckIns`
- [ ] Popover inner container has `calender-control-inner` class
- [ ] Closing popover sets `openCalender = false` and `calenderAnchorEl = null`
- [ ] Supports custom positioning via `popperAnchorOrigin`, `popperTransformOrigin`, `popperAnchorPosition`
- [ ] Supports custom style via `isCustomStyle`

### 3.3 GlobalTask Calendar (Popper)
- [ ] Uses Material UI `Popper` with `ClickAwayListener`
- [ ] Popper has `calender-control-popover task-calender-control-popover` classes
- [ ] Placement is `bottom-start`
- [ ] Flip modifier is disabled (`flip: { enabled: false }`)
- [ ] Popper ID is `taskCalenderPopup`
- [ ] When `callingFrom === 'GlobalTask'` → container is `document.body`
- [ ] When `callingFrom !== 'GlobalTask'` → container is `#kr-task-drawer` element
- [ ] `ClickAwayListener` calls `handleClose` → sets both `openCalender` and `calenderAnchorEl` to null/false

### 3.4 Calendar Header
- [ ] When `selectionType === 'range'` → header shows `t('dateRangeTitle')`
- [ ] When `selectionType !== 'range'` AND `calendarTitle` is provided → header shows `calendarTitle`
- [ ] When `selectionType !== 'range'` AND no `calendarTitle` → header shows `t('singleDateTitle')`
- [ ] Header element has `date-range-header` class and `id="mainCylceDiv"`
- [ ] **GlobalTask calendar does NOT have a header** (no title or cycle dropdown)

### 3.5 Cycle Dropdown (within calendar)
- [ ] Only rendered when `isCycleVisible === true`
- [ ] Passes all cycle-related props to `CycleDropdown` component
- [ ] `CycleDropdown` shows current cycle: `"Cycle: Q1, 2026"`
- [ ] Clicking dropdown opens cycle list (unless locked)
- [ ] Selecting a cycle calls `handleCycleChange`
- [ ] When `isCycleDisable === true` → dropdown is visible but disabled
- [ ] When `resToUseInCalendar.source !== 0` in edit mode → dropdown is locked (contributor source restriction)
- [ ] Future cycle (ID > current) shows `not-current-cycle` CSS class and "future cycle" tooltip

### 3.6 DateRangePicker (react-daterange-picker)
- [ ] Receives `numberOfCalendars` prop (1 or 2)
- [ ] Receives `selectionType` prop (`'single'` or `'range'`)
- [ ] `singleDateRange` is always `true`
- [ ] `initialFromValue` is always `true`
- [ ] `minimumDate` is `moment(new Date(selectedMinDate))`
- [ ] `maximumDate` is `moment(new Date(selectedMaxDate))`
- [ ] `value` is `selectedDateRange`
- [ ] `onSelect` calls `handleSelect`
- [ ] Spreads `extraParams` (used for FutureCheckIns: `stateDefinitions`, `dateStates`, `defaultState`)
- [ ] Dates before `minimumDate` are greyed out / non-selectable
- [ ] Dates after `maximumDate` are greyed out / non-selectable

### 3.7 Calendar Footer Bar
- [ ] Only shown in non-GlobalTask calendars
- [ ] Left side: When `showBottomText` → shows `getDueDaysText(startDateValue, endDateValue, selectedCycleDetails)`
- [ ] Left side: When NOT `showBottomText` → shows `bottomChildComponent`
- [ ] Right side (range mode only): Shows `"Selected: MMM D, YYYY - MMM D, YYYY"`
- [ ] Right side (single mode): Shows nothing (empty fragment)
- [ ] Footer has `calender-footer-bar` class

### 3.8 Scroll Behavior (GlobalTask)
- [ ] After clicking GlobalTask trigger → `handlePopperScroll` is called
- [ ] Uses `setTimeout(100ms)` to find element by `elementId`
- [ ] Calls `element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })`
- [ ] Target element ID is `taskCalenderPopup`

---

## 4. Date Selection Flow

### 4.1 Range Selection
- [ ] User selects start date → highlights start
- [ ] User selects end date → highlights range between start and end
- [ ] `handleSelect` extracts: `startDT = formatDate(range.start._d)` → `"MM/DD/YYYY"`
- [ ] `handleSelect` extracts: `endDT = formatDate(range.end._d)` → `"MM/DD/YYYY"`
- [ ] Calls `handleDateSelection(range, startDT, endDT, 'range', false, selectedCycleDetails, selectedCycleDetails)`
- [ ] `isCycleChanged` is `false` (date selection, not cycle change)
- [ ] Calendar closes after selection (`setOpenCalender(false)`)

### 4.2 Single Date Selection
- [ ] User selects one date
- [ ] `handleSelect` extracts: `startDT = formatDate(range._d)` → `"MM/DD/YYYY"`
- [ ] `endDT` remains `null`
- [ ] Calls `handleDateSelection(range, startDT, null, 'single', false, selectedCycleDetails, selectedCycleDetails)`
- [ ] Calendar closes after selection

### 4.3 Date Format Output
- [ ] `formatDate()` outputs `"MM/DD/YYYY"` format (e.g., "01/15/2026")
- [ ] Moment range object is passed as first argument for parent to use
- [ ] Display format is `"MMM D, YYYY"` (e.g., "Jan 15, 2026") via `getMonthDateYear()`
- [ ] Short display format is `"MMM D"` (e.g., "Jan 15") via `getMonthDate()`

---

## 5. Cycle Change Flow

### 5.1 Cycle Selection
- [ ] User opens CycleDropdown → sees list of available cycles
- [ ] User selects a different cycle → `handleCycleChange(id, quarterData, year)` is called
- [ ] `quarterData` contains: `{ organisationCycleId, startDate, endDate, symbol, cycleDuration, ... }`

### 5.2 Cycle Change — No Risk (Direct Update)
- [ ] Condition: New cycle same as current → no action needed
- [ ] Condition: No goals exist (`myGoalsDetails.length === 0`) → update directly
- [ ] Condition: Not in edit mode (`editModee === false`) → update directly
- [ ] Condition: Single contributor or less → update directly
- [ ] `updateCycleDetails` is called immediately

### 5.3 Cycle Change — With Contributors AND Score
- [ ] Condition: Different cycle + goals exist + contributors > 1 + score > 0 + edit mode
- [ ] Opens AlertDialog with type `dateRangeCycleChange`
- [ ] Message: `t('OkrContributorAndContribution')`
- [ ] Modal stores `{ quarterData, year }` in `modalProps.cycleDetails`

### 5.4 Cycle Change — With Contributors, No Score
- [ ] Condition: Different cycle + goals exist + contributors > 1 + no score + edit mode
- [ ] Opens AlertDialog with type `dateRangeCycleChange1`
- [ ] Message: `t('OkrContributorNoContribution')`
- [ ] Modal stores `{ quarterData, year }` in `modalProps.cycleDetails`

### 5.5 Modal Confirmation
- [ ] User clicks Confirm (action === 1) → `updateCycleDetails(quarterData, year)` proceeds
- [ ] User clicks Cancel (action !== 1) → modal closes, no state change
- [ ] Modal always closes: `setModalProps({ open: false, message: '' })`

### 5.6 updateCycleDetails Behavior
- [ ] Creates new moment range from `quarterData.startDate` to `quarterData.endDate` (range mode)
- [ ] Creates moment from `quarterData.startDate` (single mode)
- [ ] Updates `selectedMinDate` to `quarterData.startDate`
- [ ] Updates `selectedMaxDate` to `quarterData.endDate`
- [ ] Updates `currentCycleId` to `quarterData.organisationCycleId`
- [ ] Updates `currentSelectedCycleYear` to `year`
- [ ] Updates `selectedCycleDetails` to `{ ...quarterData, year }`
- [ ] Calls `handleDateSelection` with `isCycleChanged = true`
- [ ] Passes both new cycle details AND previous cycle details to parent
- [ ] Date range is auto-set to full cycle range (start to end of new cycle)

---

## 6. Reset Flow

### 6.1 Reset Button
- [ ] Only visible when `isResetButtonVisible === true` (currently only used in GlobalTask)
- [ ] GlobalTask shows `CancelIcon` button when date is selected AND not disabled AND not `isKRandDueDateRemove`
- [ ] Clicking reset calls `handleReset()`
- [ ] `handleReset` calls parent's `handleResetButtonClick()`
- [ ] `handleReset` closes calendar: `setOpenCalender(false)`

---

## 7. Below-Trigger Display (`showBottomText`)

### 7.1 Cycle & Remaining Days
- [ ] Only rendered when `showBottomText === true`
- [ ] Container has `cycle-and-remaining-days` class
- [ ] Shows cycle label: `"Cycle: {symbol}, {year}"` (e.g., "Cycle: Q1, 2026")
- [ ] When `selectedCycleDetails` is null → cycle text shows `"Cycle: "`
- [ ] Shows due days text from `getDueDaysText(startDateValue, endDateValue, selectedCycleDetails)`

### 7.2 Due Days Text Logic
- [ ] **Current cycle, positive days:** Shows `"Due in X days"`
- [ ] **Current cycle, negative days:** Shows `"Overdue by X days"`
- [ ] **Current cycle, 1 day:** Shows `"Due in 1 day"` (singular)
- [ ] **Non-current cycle:** Shows `"X days term"` (no "due in" / "overdue")
- [ ] Day calculation: `endDate - startDate + 1` (for non-current); `endDate - today + 1` (for current)
- [ ] Cycle status check: `selectedCycleDetails.cycleStatus === Enums.CURRENT_CYCLE_ID`

---

## 8. Disabled / Locked States

### 8.1 Date Picker Disable
- [ ] When `isDatePickerDisable === true` → text input has `disabled` attribute
- [ ] When `isDatePickerDisable === true` → OKRButton has `disabled` prop
- [ ] Disabled state prevents `handleCalenderToggle` from opening calendar
- [ ] GlobalTask: disabled hides the cancel/reset button

### 8.2 Cycle Disable
- [ ] When `isCycleDisable === true` → CycleDropdown button has `disabled` prop
- [ ] Cycle disable does NOT prevent date selection within current cycle bounds
- [ ] CycleDropdown shows no expand icon when disabled

### 8.3 Contributor Source Lock
- [ ] When `resToUseInCalendar.source !== 0` AND `editModee === true` → CycleDropdown locks
- [ ] Shows `t('contributorCannot')` tooltip
- [ ] Click handler is suppressed (`!notsource && setOpen(...)`)
- [ ] `disableRipple` is set to `true`

---

## 9. Edge Cases & Fallback Handling

### 9.1 Date Edge Cases
- [ ] Selecting start date after end date in range mode → library handles reorder
- [ ] Minimum date equals maximum date → only one date is selectable
- [ ] `startDateValue` changes after mount → component does NOT re-sync (only mount effect)
- [ ] `endDateValue` changes after mount → same (no re-sync except via `KRDateRangeDetail`)
- [ ] `EditSOTimeFrame` re-syncs on every calendar open (special handling)

### 9.2 Cycle Edge Cases
- [ ] Empty `allCycleDetails` → CycleDropdown renders empty; no cycles navigable
- [ ] `allCycleDetails.cycleDetails` is empty array → no expansion panels rendered
- [ ] `selectedCycleDetails` is null → cycle text renders empty, due days text may error
- [ ] Cycle change to same cycle → no modal shown, `updateCycleDetails` still fires (no guard)
- [ ] Multiple rapid cycle changes → last `modalProps` state wins

### 9.3 Popover Edge Cases
- [ ] Clicking trigger while calendar is open → toggles closed (no double-open)
- [ ] GlobalTask: `#kr-task-drawer` element missing → `document.getElementById` returns null (Popper may misposition)
- [ ] Multiple ReactDateRangePicker instances on same page → each has independent state
- [ ] Parent unmounts while calendar is open → component unmounts, popover disappears

### 9.4 Data Format Edge Cases
- [ ] Invalid date string passed as `startDateValue` → `new Date(invalid)` creates Invalid Date → moment shows "Invalid date"
- [ ] `null` passed as date → `moment(null)` creates Invalid Moment
- [ ] `undefined` dates in cycle data → optional chaining (`?.`) prevents crashes
- [ ] localStorage returns `null` for missing keys → `parseInt(null)` returns `NaN`

### 9.5 Rendering Edge Cases
- [ ] The type-checking uses a chain of `&&` conditions (e.g., `type !== 'A' && type !== 'B' && type === 'C'`). If a `type` value doesn't match ANY known type → no trigger UI renders, but bottom text and modal may still render
- [ ] `bottomChildComponent` defaults to `<></>` → renders empty fragment (no visual impact)
- [ ] `extraParams` defaults to `{}` → spread on DateRangePicker is safe

---

## 10. Cross-Cutting Concerns

### 10.1 Internationalization (i18n)
- [ ] All user-facing strings use `t()` translation function
- [ ] Date formats use hardcoded moment format strings (NOT i18n-aware)
- [ ] `dangerouslySetInnerHTML` is used for `t('dueOnNew')` — verify no XSS risk in translation values

### 10.2 Accessibility
- [ ] Text inputs have `aria-label="CalenderDate"`
- [ ] OKRButtons have `title` prop for tooltip/aria
- [ ] No `aria-expanded`, `aria-haspopup`, or `role` attributes on calendar trigger
- [ ] No keyboard navigation support for calendar open/close
- [ ] No focus trap inside calendar popover

### 10.3 Performance
- [ ] Multiple `useEffect` hooks with `eslint-disable-next-line react-hooks/exhaustive-deps` — dependency arrays are intentionally incomplete
- [ ] `moment().range()` is called on every initialization — expensive with many instances
- [ ] `document.getElementById` in `handlePopperScroll` runs on every GlobalTask trigger click
- [ ] No memoization on date formatting functions

### 10.4 localStorage Coupling
- [ ] Component reads 4 keys from localStorage on mount: `cycleId`, `cycleDetail`, `cycleDuration`, `year`
- [ ] Changes to localStorage after mount are NOT detected (no listener)
- [ ] If localStorage is cleared mid-session → component retains initial values

---

## 11. Integration Test Scenarios

### 11.1 Goal Creation Flow (GoalAttributeDetail)
- [ ] Open goal creation drawer
- [ ] Date picker shows current cycle's date range
- [ ] Cycle dropdown shows current cycle (e.g., "Q1, 2026")
- [ ] Select a date range within current cycle → dates update in form
- [ ] Switch to a different cycle → if has contributors with score, confirmation modal appears
- [ ] Confirm cycle change → date range updates to new cycle's full range
- [ ] Cancel cycle change → dates remain unchanged
- [ ] Below trigger shows "Cycle: Q1, 2026" and "Due in X days"
- [ ] Lock the goal → date picker becomes disabled
- [ ] Imported goal → cycle dropdown is disabled but date selection still works

### 11.2 Key Result Creation Flow (CreateKeyResult)
- [ ] KR date picker opens with OKR's date range as bounds
- [ ] Cannot select dates outside parent OKR's range
- [ ] `KRDateRangeDetail` pre-populates when editing existing KR
- [ ] Cycle dropdown respects parent OKR's cycle

### 11.3 Global Task Flow (AddGenericTask)
- [ ] No date selected → shows blue DueDateIcon button
- [ ] Click → Popper opens below button
- [ ] Select date → shows date in chip format with cancel button
- [ ] Click cancel → calls reset, date clears
- [ ] Overdue task → shows red alert icon with overdue text
- [ ] Task with date change history → tooltip shows history table
- [ ] Disabled task → button is disabled, no cancel icon shown

### 11.4 Strategic Objectives Flow (SOCreate/Attributes)
- [ ] SO creation shows calendar icon button with placeholder
- [ ] Select date range → updates SO timeframe
- [ ] Edit SO → shows edit icon button
- [ ] On edit open → re-syncs selected range from current SO data

### 11.5 PIP Flow (PipDetails + ReviewDates)
- [ ] PipDetails: date range input with PIP-specific tooltip
- [ ] ReviewDates: OKRButton with meeting icon for single date selection
- [ ] Single calendar view (`numberOfCalendars = 1`)

### 11.6 Weekly Check-ins (WeekRangeTabsScrollar)
- [ ] Shows calendar button or chip based on `futureCheckInsDisplayDate`
- [ ] Calendar receives `extraParams` with date states for highlighting
- [ ] Single date selection mode
- [ ] `futureCheckInsIcon` renders beside the date text

### 11.7 1-on-1 Meeting (RequestOneOnOneForm)
- [ ] Single date selection for meeting date
- [ ] Shows calendar icon with selected date or "Due Date" placeholder
- [ ] Single calendar view

### 11.8 Weekly Trend (WeeklyTrendDetails)
- [ ] Shows two date buttons with arrow separator
- [ ] Both buttons open the same calendar
- [ ] Range selection updates both start and end displays

---

## 12. Migration Validation Matrix

Use this matrix to verify that the migrated component preserves all behaviors:

| # | Feature | Current Behavior | Migrated | Notes |
|---|---|---|---|---|
| 1 | Range date selection | Dual calendar, start-end highlight | [ ] | |
| 2 | Single date selection | Single/dual calendar, one date | [ ] | |
| 3 | Min/max date constraints | Greyed-out dates outside bounds | [ ] | |
| 4 | Cycle dropdown | Accordion-based cycle list | [ ] | |
| 5 | Cycle change confirmation | AlertDialog with 2 message types | [ ] | |
| 6 | Cycle source lock | Non-interactive when source !== 0 | [ ] | |
| 7 | Due days calculation | "Due in X days" / "Overdue by X" | [ ] | |
| 8 | Date format: display | "MMM D, YYYY" (e.g., Jan 1, 2026) | [ ] | |
| 9 | Date format: output | "MM/DD/YYYY" (e.g., 01/01/2026) | [ ] | |
| 10 | GlobalTask Popper | Material UI Popper + ClickAway | [ ] | |
| 11 | GlobalTask overdue alert | Red icon with overdue tooltip | [ ] | |
| 12 | GlobalTask date history | Tooltip table with change history | [ ] | |
| 13 | GlobalTask reset button | Cancel icon clears date | [ ] | |
| 14 | FutureCheckIns states | Date state indicators on calendar | [ ] | |
| 15 | EditSOTimeFrame re-sync | Re-reads props on calendar open | [ ] | |
| 16 | WeeklyTrend dual buttons | Start → End with arrow | [ ] | |
| 17 | Bottom text (cycle + days) | Below trigger text display | [ ] | |
| 18 | Calendar footer bar | Due days + selected range text | [ ] | |
| 19 | Disabled state | Non-interactive trigger | [ ] | |
| 20 | Cycle disabled | Dropdown locked, calendar works | [ ] | |
| 21 | localStorage reads | 4 keys on mount | [ ] | |
| 22 | handleDateSelection callback | 7-param signature preserved | [ ] | |
| 23 | All 12+ type variants | Each renders correct trigger UI | [ ] | |
| 24 | i18n integration | All strings through t() | [ ] | |
| 25 | Popover positioning props | Custom anchor/transform/position | [ ] | |

---

## 13. Consumer File Reference

Quick-reference for all files that import this component (for regression testing):

| # | File | Type Value |
|---|---|---|
| 1 | Goals/CreateObjective/GoalAttributeDetail.tsx | GoalAttribute |
| 2 | Goals/KeyResult/CreateKeyResult.tsx | CreateKR |
| 3 | Goals/KeyResult/KeyResultAttributes.tsx | KRAttribute |
| 4 | Goals/KeyResult/AddContributorDetail.tsx | ContributorList |
| 5 | Goals/TeamsKr/ContributorList.tsx | ContributorList |
| 6 | Goals/OkrListing/KrDateSelection.tsx | varies |
| 7 | Goals/WeeklyCheckIns/WeekRangeTabsScrollar.tsx | FutureCheckIns |
| 8 | OkrAction/CreateAlignOkr/CreateObjectiveDetail.tsx | CreateObjectiveAttribute |
| 9 | Header/GlobalTask/AddGenericTask.tsx | GlobalTask |
| 10 | Header/GlobalTask/GlobalTaskDrawer.tsx | GlobalTask |
| 11 | Header/GlobalTask/GlobalTasksList.tsx | GlobalTask |
| 12 | GlobalTask/TaskQuickLinks.tsx | GlobalTask |
| 13 | GlobalTask/TaskList/index.tsx | GlobalTask |
| 14 | Engagement/Request1on1/RequestOneOnOneForm.tsx | OneOnOneTask |
| 15 | Engagement/Request1on1/OneOnOneTaskList.tsx | OneOnOneTask |
| 16 | Engagement/Request1on1/MomDrawer.tsx | varies |
| 17 | Engagement/Request1on1/LaunchTemplate.tsx | varies |
| 18 | Engagement/Request1on1/GenerateTaskList.tsx | varies |
| 19 | Engagement/index.js | varies |
| 20 | StrategicObjectives/SOCreate/Attributes.tsx | SO |
| 21 | StrategicObjectives/TimeFrameDropdown.tsx | EditSOTimeFrame |
| 22 | PerformanceDevelopment/PerformanceImprovementPlan/CreatePip/PipDetails.tsx | PipDateRange |
| 23 | PerformanceDevelopment/PerformanceImprovementPlan/CreatePip/ReviewDates.tsx | PipReviewDates |
| 24 | PerformanceDevelopment/PerformanceFeedback/CreateFeedback/CreateFeedbackDrawer.tsx | FeedbackDates |
| 25 | PerformanceDevelopment/ThreeSixetyExperience/CreateThreeSixtyExperience/CreateThreeSixtyExperienceDrawer.tsx | FeedbackDates |
| 26 | PerformanceDevelopment/Common/CommonFilters.tsx | FeedbackDates |
| 27 | Common/WeeklyTrendDetails.js | WeeklyTrend |
| 28 | Admin/Settings/AlignGoalsSetting/GoalCycle/CreateCycleForm/index.tsx | varies |
| 29 | Admin/Settings/AlignGoalsSetting/AssignUsers/index.tsx | varies |
| 30 | Admin/Settings/AlignSetting/DefaultOkr/CreateDefaultOkr/index.tsx | varies |
| 31 | Admin/Settings/AlignSetting/DefaultOkr/CreateDefaultOkr/DefaultKeyResultAttributes.tsx | varies |
| 32 | Admin/Settings/AlignSetting/OrgnizationKpis/CreateDefaultKpis/index.tsx | varies |
| 33 | Admin/Settings/AlignSetting/OrgnizationKpis/CreateDefaultKpis/DefaultKpiAttributes.tsx | varies |
| 34 | Admin/Settings/PerformanceReview/AddPerformanceReview/GeneralSettings.tsx | FeedbackDates |
| 35 | Admin/Settings/PerformanceReview/AddPerformanceReview/AssessmentSettingVisibility.tsx | FeedbackDates |
| 36 | Admin/Settings/PerformanceReview/AddPerformanceReview/PerformanceInputsStream.tsx | FeedbackDates |
| 37 | Admin/Settings/GoalReviewSettings/CreateGoalReview/index.tsx | varies |
| 38 | Admin/Settings/GoalReviewSettings/AssignUsers/index.tsx | varies |
| 39 | Admin/User/CreateUser/CreateUserForm.tsx | FeedbackDates |
| 40 | Admin/Header/DownloadReports.js | varies |
| 41 | GoalsReview/TrainingData.tsx | varies |
| 42 | GoalsReview/TeamReviewFinalRating.tsx | varies |
| 43 | Kpi/MyKpi/CreateDefaultKpis/CreateDefaultKpi.tsx | varies |
| 44 | Kpi/MyKpi/CreateDefaultKpis/DefaultKpiAttributes.tsx | varies |
| 45 | LetterGen/LetterGen.tsx | PipDateRange |
| 46 | Recognize/index.tsx | FeedbackDates |
| 47 | PerformanceGoals/index.tsx | varies |
| 48 | Perform/index.tsx | FeedbackDates |
