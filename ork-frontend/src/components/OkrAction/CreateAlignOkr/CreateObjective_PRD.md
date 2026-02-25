# PRD: CreateObjective Component

**Component Path:** `src/components/OkrAction/CreateAlignOkr/CreateObjective.tsx`
**Last Reviewed:** 2026-02-18
**Status:** Current Implementation Documentation

---

## 1. Feature Overview

The `CreateObjective` component is the primary container for creating and editing OKRs (Objectives and Key Results) in the Unlock OKR application. It orchestrates the full lifecycle of objective creation — from entering an objective name, adding Key Results, setting attributes (dates, type, ownership, privacy), to final save or draft persistence.

### Core Responsibilities

- Render the objective creation form via `CreateObjectiveDetail`
- Manage objective and KR state (add, edit, delete Key Results)
- Open/close the `GoalAttributes` drawer for detailed objective settings
- Open/close the `CreateKeyResult` drawer for KR-level editing
- Handle auto-save (draft persistence) via debounced logic
- Integrate with Redux for AI-generated Key Results
- Validate forms before submission
- Handle unsaved-changes warnings and confirmation dialogs
- Support both current and future cycle date handling

---

## 2. Component Architecture

```
CreateObjective (state container)
├── CommonMessages (snackbar/toast notifications)
├── CreateObjectiveDetail (objective form UI)
│   └── CreateKeyResult[] (inline KR rows)
├── GoalAttributes (side drawer for objective settings)
│   └── GoalAttributeDetail (form fields inside drawer)
├── CreateKeyResult (standalone KR editing drawer)
└── AlertDialog (confirmation modals)
```

---

## 3. Props Interface

The component accepts `React.FC<any>` with the following destructured props:

| Prop | Type | Description |
|------|------|-------------|
| `showAddGoal` | `boolean` | Controls visibility of the create objective panel |
| `showAddGoalForm` | `(show: boolean) => void` | Toggles the form visibility |
| `t` | `Function` | i18n translation function |
| `fetchOkr` | `(force?: boolean) => void` | Re-fetches the OKR list from API |
| `goalDetail` | `object` | Contains drawer action context (`showAttributeDrawer`, `actionType`, `okr`, `kr`) |
| `setGoalDetail` | `Function` | Setter for `goalDetail` |
| `setIsGoalCreated` | `Function` | Marks whether a goal was successfully created |
| `saveAndEditObjectiveAndKr` | `Function` | API call to persist objective and KRs |
| `formSubmit` | `any` | Form submission handler reference |
| `isGoalCreated` | `boolean` | Whether a goal was created in this session |
| `showApiMsgs` | `(msg, variant) => void` | Displays API response messages |
| `setIsTabChanged` | `Function` | Tracks tab change state |
| `addObjectiveCallback` | `(type: Number) => void` | Callback after objective is saved |
| `appDrawerInfo` | `object` | Tracks which drawers are open |
| `isAnyDrawerOpened` | `Function` | Updates drawer state |
| `resToUseInCalendar` | `any` | Calendar resource data |
| `editModee` | `boolean` | Edit mode flag |
| `setEditModee` | `Function` | Setter for edit mode |
| `handleOpenGenerateKrDrawer` | `Function` | Opens AI KR generation drawer |
| `setShowAddGoal` | `Function` | Controls visibility of the add goal panel |
| `isLocked` | `boolean` | Whether the OKR cycle is locked |
| `userSelectedCycle` | `object` | Currently selected cycle (`organisationCycleId`, `year`, `startDate`, `endDate`, `cycleStatus`, `symbol`) |
| `updateGoalAttributes` | `Function` | API call to update goal attributes |
| `deleteObjective` | `Function` | API call to delete an objective |
| `updateCalloutPanel` | `Function` | Controls onboarding callout panels |
| `teamCycleDetails` | `array` | Available team cycles |
| `redirectToCycleId` | `Function` | Navigates to a specific cycle |
| `updateCurrentCycleId` | `Function` | Updates the active cycle |
| `isAddContributor` | `boolean` | Controls contributor add mode |
| `setIsAddContributor` | `Function` | Setter for contributor mode |

---

## 4. State Management

### 4.1 Local State

| State Variable | Type | Default | Purpose |
|---|---|---|---|
| `durationCycleDetail` | `any` | `null` | End-of-month date options for the current cycle |
| `finalSubmitted` | `boolean` | `false` | Tracks if the form was submitted at least once |
| `openCalender` | `boolean` | `false` | Calendar popover visibility |
| `openDrawer` | `boolean` | `false` | GoalAttributes drawer visibility |
| `modalProps` | `object` | `{ open: false, type: '', message: '', module: '', details: { id: '' } }` | Confirmation dialog configuration |
| `keyDetailObject` | `object` | `getKeyDetailObject()` | Template for new Key Results |
| `goalDetailObject` | `object` | `getGoalDetailObject()` | Template for new Objectives |
| `objectiveDetail` | `object` | `{ myGoalsDetails: [] }` | **Primary state** — the full objective being created/edited |
| `goalAttrDateError` | `object` | `{ error: '', helperText: '', type: '' }` | GoalAttributes drawer validation errors |
| `goalFormError` | `object` | `{ error: '', helperText: '', type: '' }` | Objective form validation errors |
| `isSaveDisabled` | `boolean` | `true` | Controls GoalAttributes save button state |
| `goalsAttribute` | `object` | `{}` | Snapshot of objective data passed to GoalAttributes drawer |
| `showKr` | `boolean` | `false` | CreateKeyResult drawer visibility |
| `snackbarProps` | `object` | `{}` | Toast notification configuration |
| `loader` | `boolean` | `false` | Loading spinner state |
| `autoSaveData` | `any` | `null` | Response from last auto-save (contains `goalObjectiveId`) |
| `isAutoSaving` | `any` | `null` | Auto-save progress indicator (`null` = idle, `true` = saving, `false` = done) |
| `isDataSaved` | `boolean` | `false` | Whether data was saved |
| `parentKeyAttribute` | `object` | `{}` | Parent KR attributes for the KR drawer |
| `krFocus` | `boolean` | `false` | Whether to focus the KR input field |
| `objectiveExistingData` | `object` | `{}` | Stores pre-edit objective data for contributor reset |
| `autoSave` | `any` | `null` | Triggers the debounced auto-save flow |

### 4.2 Redux State

| Selector | Source | Purpose |
|---|---|---|
| `newKr` | `state.commonReducer` | AI-generated KR to add to the objective |
| `removedKr` | `state.commonReducer` | AI-generated KR to remove from the objective |

### 4.3 Redux Dispatches

| Action | Dispatch Trigger |
|---|---|
| `updateAiKr(null)` | After adding an AI-generated KR to the form |
| `removeAiKr(null)` | After removing an AI-generated KR from the form |
| `setOkrCreationInProgress(boolean)` | On save success (`false`) and during debounced editing (`true` if name non-empty) |

### 4.4 LocalStorage Dependencies

| Key | Purpose |
|---|---|
| `currentCycleEndDate` | End date of the active cycle |
| `cycleDuration` | Duration type of the active cycle |
| `cycleStartDate` | Start date of the active cycle |
| `cycleId` | ID of the active cycle |
| `lastSavedGoal` | Stores last saved goal data for expanded objectives |
| `showCallouts` | Controls onboarding callout visibility |
| `updatedGoalObjId` | ID of the last updated objective (for UI refresh) |

---

## 5. Data Structures

### 5.1 Objective Detail (`objectiveDetail`)

```typescript
{
  goalObjectiveId: number,        // 0 for new, >0 for existing
  employeeId: number,             // Current user's ID
  year: number,                   // Cycle year
  isPrivate: boolean,             // Privacy flag
  objectiveName: string,          // Objective title
  objectiveDescription: string,   // Objective description
  objectiveCycleId: number,       // Organisation cycle ID
  startDate: string,              // MM/DD/YYYY
  endDate: string,                // MM/DD/YYYY
  dueDate: string,                // MM/DD/YYYY
  goalStatusId: number,           // 1=Draft, 2=Public
  goalTypeId: number,             // 1=Team, 2=Individual
  goalNatureId: number,           // Nature of OKR
  owner: number,                  // Owner employee ID
  ownerFirstName: string,
  ownerLastName: string,
  ownerEmailId: string,
  ownerDesignation: string,
  ownerImagePath: string,
  ownerEmployeeCode: string,
  teamId: number,
  teamName: string,
  teamLogo: string,
  teamMembersCount: number,
  teamOkrRequests: TeamOkrRequest[],
  linkedObjectiveId: number,
  linkedObjective: object | null,
  myGoalsDetails: KeyResult[],    // Array of Key Results
  symbol: string,                 // Cycle symbol (e.g., "Q1")
  cycleDetailData: object,        // Full cycle details
  isTyped: boolean,               // Tracks if user typed (for auto-save)
  isSaveClicked: boolean,
  isLocked: boolean,
  isCoach: boolean,
}
```

### 5.2 Key Result (`KeyResult`)

```typescript
{
  id: string,                     // UUID
  goalKeyId: number,              // 0 for new, >0 for existing
  keyDescription: string,         // KR title
  keyNotes: string,               // Notes
  score: number,
  startDate: string,
  dueDate: string,
  contributors: Contributor[],
  metricId: number,               // Metric type (percentage, number, etc.)
  currencyId: number,
  startValue: number,
  targetValue: number,
  assignmentTypeId: number,
  krStatusId: number,             // 1=Pending, 2=Accepted, 3=Declined
  goalStatusId: number,
  isNewKey: boolean,              // Whether this is a new blank row
  isTyped: boolean,               // Whether user has typed in this KR
  owner: number,
  weightId: number,
  confidenceId: number,
  isGroupTarget: boolean,
  metricName: string,
  showCurrentTarget: boolean,
  krMsg: string,
}
```

### 5.3 Contributor

```typescript
{
  employeeId: number,
  assignmentTypeId: number,       // 2 = standard
  isExternal: boolean,
  objectiveName: string,
  fullName: string,
  firstName: string,
  lastName: string,
  emailId: string,
  designation: string,
  keyResult: string,
  krStatusId: number,
  krStatusName: string,
  isSelfCreation: boolean,
  score: number,
  startDate: string,
  dueDate: string,
  startValue: number,
  targetValue: number,
  krAssignerMessage: string,
  imagePath: string,
  goalStatusId: number,
  cycleId: number,
  year: number,
  teamId: number,
  teamName: string,
  backGroundColorCode: string,
  colorCode: string,
  isTeamSelected: boolean,
  selectedMetric: object,
  isKrOwner: boolean,
  checkEdited: boolean,
  goalId: number,
}
```

---

## 6. Functional Behavior

### 6.1 Initialization Flow

1. **On mount**, the component reads `cycleStartDate`, `currentCycleEndDate`, `cycleDuration`, and `cycleId` from localStorage.
2. Computes `durationCycleDetail` via `getEndDateForEveryMonthForQuarter()`.
3. If `objectiveDetail.myGoalsDetails` is empty, initializes the objective with default template data from `getGoalDetailObject()` and one blank KR from `getKeyDetailObject()`.
4. For **future cycles** (`cycleStatus === Enums.FUTURE_CYCLE_ID`), dates are overridden with the future cycle's start/end dates.
5. Sets up a click-outside listener to detect when the user clicks away from the form.

### 6.2 Objective Name Entry

1. User types in the objective name field.
2. `handleObjectiveNameChange()` updates `objectiveDetail.objectiveName`.
3. Clears any existing `goalFormError`.
4. Triggers `getCallAutoSave()` which sets `autoSave` state.
5. Debounced auto-save logic (`debouncedNoAutoSave`) fires after 1200ms of inactivity.
6. If the objective name is non-empty, `setOkrCreationInProgress(true)` is dispatched to Redux.

### 6.3 Date Selection

**Calendar Date Change (`handleDateChange`):**
1. Closes the calendar popover.
2. Updates all KR due dates if the new objective end date is earlier than existing KR dates.
3. Updates contributor dates and cycle info for all KRs.
4. Updates the objective's `endDate`, `startDate`, `objectiveCycleId`, `year`, and `symbol`.
5. Triggers auto-save.

**End-of-Month Date Selection (`handleEndOfMonthDateSelection`):**
1. Closes the calendar popover.
2. Updates KR due dates only if existing KR dates exceed the new end date.
3. Updates the objective's `endDate`.
4. Triggers auto-save.

### 6.4 Key Result Management

**Adding a New KR (`addNewKR`):**
1. Resets `finalSubmitted` to `false`.
2. If the user typed in the last KR row, appends a new blank KR with a fresh UUID.
3. New KR inherits the objective's `startDate` and `endDate`.

**Deleting a KR (`deleteAddedKR`):**
1. If the KR has a description, shows a confirmation dialog (`DeleteKR` type).
2. If the KR is blank, removes it immediately from `myGoalsDetails`.
3. On dialog confirmation, filters out the KR by ID.

**Updating KR Fields (`updateFormDetail`):**
- Supports two modes:
  - **`isKeyData = true`**: Bulk update from KR attributes drawer (dates, values, metric, contributors, weight, confidence, etc.).
  - **`isKeyData = false`**: Individual field update (e.g., `keyDescription`, `dueDate`).
- When `resetContribtor = true`, strips all contributors except the KR owner.
- Triggers auto-save for `keyDescription` and `dueDate` changes.

**Reset KR Attributes (`resetKeyAttributeById`):**
- Resets a specific KR's dates to the objective's dates.
- Resets `startValue`, `targetValue`, `metricId`, `currencyId` to 0.

### 6.5 AI-Generated Key Results (Redux Integration)

**Adding AI KR (`newKr` from Redux):**
1. When `newKr` is set (non-null) in the Redux store, a `useEffect` fires.
2. Inserts the AI-generated KR before the last (blank) KR row.
3. The AI KR gets a new UUID, inherits objective dates, and includes the owner as a contributor.
4. Dispatches `updateAiKr(null)` to clear the Redux state.

**Removing AI KR (`removedKr` from Redux):**
1. When `removedKr` is set (non-null), a `useEffect` fires.
2. Finds and removes the KR matching `removedKr.keyResult` by description.
3. Dispatches `removeAiKr(null)` to clear the Redux state.

### 6.6 GoalAttributes Drawer

**Opening:**
1. `handleDrawerOpen()` copies `objectiveDetail` into `goalsAttribute`.
2. Sets `editModee = false`, `showKr = false`, and opens the drawer.

**Opening via External Action (`goalDetail` prop):**
1. When `goalDetail.showAttributeDrawer === true`:
   - `actionType === 'editGoal'`: Opens drawer with provided OKR data.
   - `actionType === 'editKr'` or `'addNewKr'`: Opens CreateKeyResult drawer instead.

**Closing with Save (`type === 'save'`):**
1. Validates start date is not after end date.
2. **Edit Mode** (`goalDetail.actionType === 'editGoal'`):
   - Validates team is selected for team OKRs (`goalTypeId === 1`).
   - Runs `validGoalAttributeForm()`.
   - Calls `props.updateGoalAttributes()` API.
   - On success (200): shows success snackbar, resets drawer state, refreshes OKR list.
   - On failure (400): shows error snackbar with API message.
3. **Create Mode**:
   - Runs `validGoalAttributeForm()`.
   - Merges `goalsAttribute` back into `objectiveDetail`.
   - Handles owner logic: team OKRs use `organisationHead` unless it's the user's own team.
   - Updates cycle, date, team, and owner details.
   - Closes drawer and resets state.

**Closing without Save (`type === 'close'`):**
1. Checks `isGoalAttributeUpdated()` to detect unsaved changes.
2. If changes exist, shows unsaved-changes confirmation dialog.
3. If no changes, closes drawer directly.

### 6.7 Save Objective

`handleSaveObjective(event, type, request?)` handles four save types:

| Type | Description | `goalStatusId` |
|------|-------------|-----------------|
| 1 | Save and Add Another | 2 (Public) |
| 2 | Save and Exit | 2 (Public) |
| 3 | Save as Draft | 1 (Draft) |
| 4 | Auto-Save | 1 (Draft) |

**Flow:**
1. Determines the API request object based on save type and whether auto-save data exists.
2. If auto-save data exists (type 1 or 2), merges `goalObjectiveId` from prior auto-save.
3. Sets `owner` on all KRs to match the objective's owner.
4. Filters out KRs with empty descriptions.
5. Calls `validateAddContributorForm()`:
   - Validates objective name is non-empty.
   - For types 1 and 2: validates at least one KR with a description exists.
6. Calls `saveAndEditObjectiveAndKr(apiRequest, type, isNew)`.
7. **On success:**
   - Dispatches `setOkrCreationInProgress(false)`.
   - For non-auto-save: removes callout panel, clears localStorage.
   - Resets form to blank state.
   - Calls `addObjectiveCallback(type)`.
   - Updates `appDrawerInfo` to mark form as closed.
8. **On auto-save response (non-error with `goalObjectiveId`):**
   - Stores response in `autoSaveData` for subsequent saves.
   - Appends a new blank KR row if the typed KR was the last one.
9. Sets auto-save indicator states for UI feedback.

### 6.8 Confirmation Dialogs

The component uses `AlertDialog` for the following scenarios:

| `modalProps.type` | Trigger | "Yes" Action (type=1) | "No" Action (type=2) |
|---|---|---|---|
| `GoalAttr` | Closing drawer with unsaved changes | Discard changes, close drawer | N/A |
| `Goal` | Canceling create form with unsaved data | Save as draft | Delete auto-saved objective (if exists), discard form |
| `outClick` | Clicking outside form with data (commented out) | Close form, reset state | N/A |
| `deleteMyObjective` | Delete button click | N/A | Show success message, close form |
| `DeleteKR` | Delete KR with description | N/A | Remove KR from list |

### 6.9 Click-Outside Detection

1. A `mousedown` event listener is registered on `document`.
2. On click outside the form `ref`:
   - Checks `checkUnSavePopUpVisible()` to avoid false triggers.
   - Checks that the click is not inside a Material-UI drawer.
   - If the form has data (`myStateRef.current === true`): unsaved-changes logic (currently commented out).
   - If the form is empty: closes the form via `setShowAddGoal(false)`.

---

## 7. Validation Rules

### 7.1 Objective Form Validation (`validateAddContributorForm`)

| Rule | Error Message Key | Applied On |
|------|---|---|
| Objective name is required and non-empty (trimmed) | `objectiveNameError` | Save types 1, 2, 3 |
| At least one KR with non-empty description required | `keyResultError` | Save types 1 and 2 only |

### 7.2 GoalAttributes Validation (`validGoalAttributeForm`)

| Rule | Error Message Key | Error Type |
|------|---|---|
| Objective name is required | `objectiveNameError` | `objectiveName` |
| Objective name must not be blank after trim | `objectiveNameError` | `objectiveName` |
| Goal Nature ID is required and > 0 | `errorTxtNatureOfOKR` | `natureError` |
| Goal Type ID is required and > 0 | `objectiveTypeError` | `objectiveTypeError` |

### 7.3 Date Validation

| Rule | Error Message Key | Context |
|------|---|---|
| Start date must not be after end date | `startDateDueDateError` | GoalAttributes drawer save |

### 7.4 Team Validation

| Rule | Context |
|------|---------|
| If `goalTypeId === 1` (Team), `teamId` must be non-zero and non-null | GoalAttributes edit mode save |

---

## 8. API Integrations

### 8.1 Save/Edit Objective and Key Results

- **Function:** `saveAndEditObjectiveAndKr(apiRequest, type, isNew)` (from props)
- **Trigger:** `handleSaveObjective()`
- **Request:** Full `objectiveDetail` object with filtered KRs
- **Response:** `'success'` string or object with `goalObjectiveId`

### 8.2 Update Goal Attributes

- **Function:** `props.updateGoalAttributes(data)` (from props)
- **Trigger:** `handleDrawerClose()` in edit mode
- **Request:** `goalsAttribute` object
- **Response:** `{ data: { status: 200|400, messageList: { Result: string } } }`

### 8.3 Delete Objective

- **Function:** `props.deleteObjective(data)` (from props)
- **Trigger:** `handleCloseModal()` when discarding a drafted objective
- **Request:** Query string `employeeId=X&goalObjectiveId=Y&goalType=1`
- **Response:** `{ data: { status: 200, messageList: { Result: string } } }`

---

## 9. UI States

### 9.1 Form States

| State | Description |
|---|---|
| **Empty/Initial** | Blank objective name, one empty KR row, default dates from current cycle |
| **Typing** | User is entering objective name or KR descriptions |
| **Auto-Saving** | `isAutoSaving === true`, shows saving indicator |
| **Auto-Save Complete** | `isAutoSaving === false` (briefly), then `null` |
| **Form Submitted** | `finalSubmitted === true`, validation errors displayed |
| **Locked Cycle** | `isLocked === true`, restricts editing capabilities |

### 9.2 Drawer States

| Drawer | State Variable | Trigger |
|---|---|---|
| GoalAttributes | `openDrawer` | Settings button or external `goalDetail` prop |
| CreateKeyResult | `showKr` | External `goalDetail` prop with `editKr`/`addNewKr` action |
| Calendar | `openCalender` | Date field click |

### 9.3 Modal States

| Modal Type | Message | Module |
|---|---|---|
| `GoalAttr` | Unsaved changes alert | `user` |
| `Goal` | Unsaved item alert | `createMyGoal` |
| `deleteMyObjective` | Delete OKR confirmation | `deleteMyObjective` |
| `DeleteKR` | Delete KR confirmation | `deleteKR` |
| `outClick` | Unsaved changes alert (commented out) | `user` |

### 9.4 Notification States

| Variant | Scenarios |
|---|---|
| `success` | Goal attributes saved, owner changed, OKR deleted |
| `error` | API failure (400 response), validation errors |

---

## 10. Dependencies

### 10.1 Internal Components

| Component | Path | Purpose |
|---|---|---|
| `CreateObjectiveDetail` | `./CreateObjectiveDetail` | Main form UI |
| `GoalAttributes` | `../../Goals/CreateObjective/GoalAttributes` | Objective settings drawer |
| `CreateKeyResult` | `../../Goals/KeyResult/CreateKeyResult` | KR creation/editing drawer |
| `AlertDialog` | `../../Common/Dialog` | Confirmation modals |
| `CommonMessages` | `../../Common/CommonMessages` | Snackbar notifications |

### 10.2 Utility Functions

| Function | Source | Purpose |
|---|---|---|
| `getCurrentQuarterAndYear` | `config/utils` | Gets current year and quarter symbol |
| `formatDate` | `config/utils` | Formats date to `MM/DD/YYYY` |
| `createUUID` | `config/utils` | Generates unique IDs for new KRs |
| `getUserDetails` | `config/utils` | Gets logged-in user info from localStorage |
| `getEndDateForEveryMonthForQuarter` | `config/utils` | Computes month-end dates within a cycle |
| `getSelectedCycle` | `config/utils` | Finds a cycle object by ID |
| `isTrialVersion` | `config/utils` | Checks if tenant is in trial mode |
| `GAevent` | `config/utils` | Sends Google Analytics events |
| `checkUnSavePopUpVisible` | `config/utils` | Checks click target for unsaved popup |
| `getKeyDetailObject` | `Common/OkrUtil` | Returns default KR template |
| `getGoalDetailObject` | `Common/OkrUtil` | Returns default objective template |

### 10.3 External Libraries

| Library | Usage |
|---|---|
| `react` | Core framework (useState, useEffect, useCallback, useRef) |
| `react-redux` | `useSelector`, `useDispatch` for Redux integration |
| `lodash/debounce` | Debouncing auto-save and KR row creation |
| `moment` | Date comparison (`isAfter`) |
| `@material-ui/core` | `Box` layout component |

### 10.4 Redux Actions

| Action | Source | Purpose |
|---|---|---|
| `updateAiKr` | `action/OkrAi` | Clears AI KR after adding to form |
| `removeAiKr` | `action/OkrAi` | Clears removed AI KR state |
| `setOkrCreationInProgress` | `action/common` | Tracks OKR creation status globally |

---

## 11. Error Handling Scenarios

### 11.1 Form-Level Errors

| Scenario | Handling |
|---|---|
| Empty objective name on save | Snackbar error: `objectiveNameError` |
| No KRs with descriptions on final save (type 1 or 2) | Snackbar error: `keyResultError` |
| Empty objective name in attributes drawer | Drawer inline error: `objectiveNameError` |
| Missing goal nature in attributes | Drawer inline error: `errorTxtNatureOfOKR` |
| Missing goal type in attributes | Drawer inline error: `objectiveTypeError` |
| Start date after end date | Drawer inline error: `startDateDueDateError` |
| Team OKR without team selected | Silent return (`return false`) — no team saves |

### 11.2 API Errors

| Scenario | Handling |
|---|---|
| `updateGoalAttributes` returns 400 | Extracts all messages from `messageList`, shows error snackbar |
| `deleteObjective` returns non-200 | Shows `deletedMessageFail` error message |
| `saveAndEditObjectiveAndKr` returns `'error'` | Sets `isAutoSaving = false`, no form reset |
| `saveAndEditObjectiveAndKr` returns object (partial save) | Stores as `autoSaveData`, continues auto-save flow |

### 11.3 Edge Cases

| Edge Case | Handling |
|---|---|
| User clicks outside form with unsaved data | Click-outside detection via `ref` (unsaved popup currently commented out; empty forms auto-close) |
| User cancels creation with auto-saved draft | Confirmation dialog offers "Save as Draft" or "Discard" (deletes via API) |
| Future cycle selected | All dates overridden with future cycle's start/end dates |
| Contributor reset on team change | `resetContribtor` flag strips non-owner contributors |
| AI KR added while form is populated | Inserted before the last (blank) KR row |
| Cycle change in GoalAttributes | All KR dates and contributor dates updated to match new cycle |
| Owner change for team OKR | Owner set to `organisationHead` unless it's the user's own team |

---

## 12. Auto-Save Mechanism

### Flow

1. User types in objective name or KR description, or changes a date.
2. `getCallAutoSave()` is called, which prepares a request object with `goalStatusId: 1` (Draft).
3. Sets `autoSave` state, triggering a `useEffect`.
4. `debouncedNoAutoSave` fires after 1200ms of inactivity.
5. Dispatches `setOkrCreationInProgress(true)` if the objective name is non-empty.
6. If all KR rows have content, appends a new blank KR row.
7. **Note:** The actual API auto-save call (`debouncedSave`) is currently disabled — only the blank-KR-row logic and creation-in-progress dispatch run.

### Auto-Save Data Lifecycle

1. First save returns a `goalObjectiveId` → stored in `autoSaveData`.
2. Subsequent saves merge this ID to update the existing draft.
3. On successful final save (types 1, 2, or 3), `autoSaveData` is cleared.
4. On form discard, the auto-saved draft is deleted via `props.deleteObjective()`.

---

## 13. Google Analytics Tracking

| Event | Category | Label | Trigger |
|---|---|---|---|
| Save as Draft (trial) | `SaveasDraft` | `Save as Draft` | Type 3 save on trial tenants |

---

## 14. Known Technical Observations

1. **Auto-save API call is commented out**: The `debouncedSave` function exists but `debouncedNoAutoSave` only manages KR rows and creation-in-progress state — it does not call the save API.
2. **`Object.assign([], array)`** is used in several places for shallow copying arrays.
3. **Click-outside unsaved popup is commented out**: The modal trigger at line ~1208 is commented, so clicking outside with data simply does nothing (unless the form is empty, in which case it closes).
4. **`dueDt` ternary at line 315-319** has identical branches (`formatDate(date)` in both cases).
5. **Component uses `React.FC<any>`** — no typed props interface.
6. **`event.persist()`** is used in `handleObjectiveNameChange` (legacy React synthetic event pattern).
7. **Double `setLoader(false)`** call at line 685-686 in `handleDrawerClose`.

---

# Functional Flow Checklist

## A. Component Initialization

- [ ] Component mounts and reads `cycleStartDate`, `currentCycleEndDate`, `cycleDuration`, `cycleId` from localStorage
- [ ] `durationCycleDetail` is computed via `getEndDateForEveryMonthForQuarter()`
- [ ] If `myGoalsDetails` is empty, objective is initialized with default template
- [ ] For **current cycle**: dates default to today (start) and cycle end date (end)
- [ ] For **future cycle** (`cycleStatus === FUTURE_CYCLE_ID`): dates use future cycle's start/end dates
- [ ] `objectiveCycleId`, `year`, and `symbol` are set from `userSelectedCycle`
- [ ] One default blank KR row is created with a UUID, inheriting objective dates
- [ ] Default KR includes the current user as a contributor (owner)
- [ ] Click-outside event listener is registered on `document`
- [ ] `isLocked` is propagated to `objectiveDetail`

## B. Objective Name Entry

- [ ] User types in the objective name input field
- [ ] `handleObjectiveNameChange()` updates `objectiveDetail.objectiveName`
- [ ] `goalFormError` is cleared on each keystroke
- [ ] All existing KRs have `isTyped` set to `false`
- [ ] `objectiveDetail.isTyped` is set to `true`
- [ ] `getCallAutoSave()` is triggered
- [ ] After 1200ms of inactivity, `debouncedNoAutoSave` fires
- [ ] If objective name is non-empty, `setOkrCreationInProgress(true)` is dispatched
- [ ] `myStateRef.current` is set to `true` (tracks unsaved data)

## C. Date Management

- [ ] User opens calendar via date field click
- [ ] `openCalender` state toggles to `true`
- [ ] User selects a date
- [ ] `handleDateChange()` updates objective `endDate` and `startDate`
- [ ] All KR due dates are updated if new date is earlier
- [ ] All KR contributor dates and cycle info are updated
- [ ] `objectiveCycleId`, `year`, and `symbol` update from selected cycle
- [ ] Calendar closes (`openCalender = false`)
- [ ] Auto-save is triggered
- [ ] **End-of-month selection**: `handleEndOfMonthDateSelection()` updates only `endDate` for month-boundary dates
- [ ] KR dates only update if they exceed the new end date

## D. Key Result Management

### D.1 Adding KRs
- [ ] User types in the last (blank) KR row
- [ ] `addNewKR()` appends a new blank KR to `myGoalsDetails`
- [ ] New KR gets a unique UUID via `createUUID()`
- [ ] New KR inherits objective's `startDate` and `endDate`
- [ ] `isNewKey` is set to `true` on the new blank row
- [ ] `finalSubmitted` is reset to `false`

### D.2 Editing KR Fields
- [ ] User edits KR description → `updateFormDetail(item, 'keyDescription', value, false, ...)`
- [ ] The KR's `isTyped` is set to `true`, `isNewKey` to `false`
- [ ] All other KRs have `isTyped` set to `false`
- [ ] Auto-save triggers for `keyDescription` and `dueDate` changes
- [ ] Bulk KR attribute update (from drawer) → `updateFormDetail(item, ..., ..., true, keyAttribute)`
- [ ] All properties from `keyAttribute` are merged into the KR
- [ ] `isNewKey` is set to `false` after attribute update

### D.3 Deleting KRs
- [ ] Delete button clicked on a KR with a description → confirmation dialog appears
- [ ] Delete button clicked on a blank KR → immediate removal (no dialog)
- [ ] On dialog confirmation → KR is filtered out by `id`
- [ ] `objectiveDetail.myGoalsDetails` is updated

### D.4 Resetting KR Attributes
- [ ] `resetKeyAttributeById()` resets the KR's dates to objective dates
- [ ] Resets `startValue`, `targetValue`, `metricId`, `currencyId` to 0

## E. AI-Generated Key Results

- [ ] AI KR generation drawer is opened via `handleOpenGenerateKrDrawer()`
- [ ] User selects an AI-suggested KR
- [ ] Redux dispatches `updateAiKr(krData)`
- [ ] `useEffect` on `newKr` fires
- [ ] AI KR is inserted before the last blank KR row
- [ ] AI KR gets a new UUID, inherits objective dates, includes owner as contributor
- [ ] `isNewKey` is `false`, `isTyped` is `true`
- [ ] `updateAiKr(null)` is dispatched to clear Redux state
- [ ] User removes an AI KR → Redux dispatches `removeAiKr(krData)`
- [ ] `useEffect` on `removedKr` fires, removes KR by matching `keyDescription`
- [ ] `removeAiKr(null)` is dispatched to clear Redux state

## F. GoalAttributes Drawer

### F.1 Opening
- [ ] User clicks settings/attributes button
- [ ] `handleDrawerOpen()` copies `objectiveDetail` into `goalsAttribute`
- [ ] `editModee` is set to `false`
- [ ] `showKr` is set to `false`
- [ ] `openDrawer` is set to `true`
- [ ] GoalAttributes component renders with current data

### F.2 Saving (Create Mode)
- [ ] Start date vs end date validation passes
- [ ] `validGoalAttributeForm()` runs — checks name, nature, type
- [ ] `goalsAttribute` merged back into `objectiveDetail`
- [ ] Owner is determined based on `goalTypeId`:
  - Team OKR: `organisationHead` (or user if own team)
  - Individual OKR: `goalsAttribute.owner`
- [ ] All KR contributors' `teamId` and `teamName` are updated
- [ ] Drawer closes, `goalsAttribute` is cleared
- [ ] `objectiveExistingData` is saved for potential rollback

### F.3 Saving (Edit Mode)
- [ ] Same date and form validation as create mode
- [ ] Team OKRs require a selected team (`teamId !== 0`)
- [ ] `props.updateGoalAttributes()` API is called
- [ ] On success (200): success snackbar, drawer closes, OKR list refreshes
- [ ] On owner change: specific `ownerChangeSuccess` message shown
- [ ] On failure (400): error snackbar with API messages
- [ ] If cycle changed: redirects to the new cycle
- [ ] Loader is shown during API call

### F.4 Closing Without Save
- [ ] `isGoalAttributeUpdated()` compares `goalsAttribute` with `objectiveDetail`
- [ ] Checks: description, name, privacy, owner, nature, linked objective, dates, goal type, team
- [ ] If changes detected → unsaved-changes dialog shown
- [ ] On dialog confirm → drawer closes, changes discarded
- [ ] If no changes → drawer closes directly

## G. Save Objective (Final Submission)

### G.1 Save and Add Another (type=1)
- [ ] Validates objective name and at least one KR
- [ ] If auto-save data exists, merges `goalObjectiveId`
- [ ] Sets `goalStatusId = 2` (Public)
- [ ] KR contributors get `krStatusId = KR_STATUS_PENDING` and parsed `targetValue`
- [ ] Filters out KRs with empty descriptions
- [ ] Sets `owner` on all KRs to match objective owner
- [ ] Calls `saveAndEditObjectiveAndKr()`
- [ ] On success: resets form to blank, calls `addObjectiveCallback(1)`
- [ ] `setOkrCreationInProgress(false)` dispatched

### G.2 Save and Exit (type=2)
- [ ] Same validation and API call as type 1
- [ ] On success: resets form, calls `addObjectiveCallback(2)`
- [ ] Removes `showCallouts` from localStorage

### G.3 Save as Draft (type=3)
- [ ] Validates only objective name (KRs not required)
- [ ] Sets `goalStatusId = 1` (Draft)
- [ ] If auto-save data exists, merges `goalObjectiveId`
- [ ] On trial version: fires GA event `SaveasDraft`
- [ ] On success: resets form, removes callouts

### G.4 Auto-Save (type=4) — currently disabled for API call
- [ ] Triggered by debounced logic after 1200ms
- [ ] Sets `goalStatusId = 1` (Draft)
- [ ] Uses request object directly (not `objectiveDetail`)
- [ ] On response with `goalObjectiveId`: stores in `autoSaveData`
- [ ] Appends new blank KR row if needed

## H. Confirmation Dialogs

- [ ] **Cancel creation with unsaved data** → "Save as Draft" / "Discard" dialog
- [ ] **Discard with auto-saved draft** → API call to delete the draft objective
- [ ] **Discard without auto-saved draft** → Form resets, OKR list refreshes
- [ ] **Close GoalAttributes with changes** → "Discard changes" dialog
- [ ] **Delete objective** → Shows `deleteOkrAlertMessage`, closes form on confirm
- [ ] **Delete KR with content** → Shows `deleteKrAlert`, removes KR on confirm

## I. Click-Outside Detection

- [ ] Click-outside listener is registered on mount
- [ ] Listener is removed on unmount (cleanup)
- [ ] Listener checks if click is outside the form `ref`
- [ ] Ignores clicks inside Material-UI drawers
- [ ] Ignores clicks that trigger `checkUnSavePopUpVisible()`
- [ ] If form is empty (`myStateRef.current === false`) → closes form
- [ ] If form has data → (currently no action; unsaved popup is commented out)

## J. Error Handling

- [ ] Objective name empty on save → snackbar error
- [ ] No KRs on final save → snackbar error
- [ ] GoalAttributes: missing name → inline error
- [ ] GoalAttributes: missing nature → inline error
- [ ] GoalAttributes: missing type → inline error
- [ ] GoalAttributes: start > end date → inline error
- [ ] API 400 response → error snackbar with server message
- [ ] API delete failure → error snackbar with failure message
- [ ] API save returns error string → auto-save indicator resets, no form change

## K. Cleanup & Teardown

- [ ] On form close: `setIsTabChanged(false)` is called
- [ ] On successful save: `removeLocalStorageItem('showCallouts')` is called
- [ ] On successful save: `updateCalloutPanel('')` resets the callout
- [ ] On successful save: `isAnyDrawerOpened` updates `isNewObjectiveFormOpened = false`
- [ ] Click-outside listener is removed via `useEffect` cleanup
- [ ] Redux state is cleared (`updateAiKr(null)`, `removeAiKr(null)`)
