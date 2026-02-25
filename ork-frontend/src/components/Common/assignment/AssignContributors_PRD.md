# AssignContributors - Product Requirements Document (PRD)

**Component Path:** `src/components/Common/assignment/AssignContributors.tsx`
**Parent Component:** `KeyResultAttributes` (`src/components/Goals/KeyResult/KeyResultAttributes.tsx`)
**Version:** Current Implementation Analysis
**Date:** 2026-02-19

---

## Table of Contents

1. [Feature Overview](#1-feature-overview)
2. [Functional Behavior](#2-functional-behavior)
3. [UI States](#3-ui-states)
4. [Data Flow](#4-data-flow)
5. [Dependencies](#5-dependencies)
6. [Validation Rules](#6-validation-rules)
7. [Error Handling Scenarios](#7-error-handling-scenarios)
8. [Functional Flow Checklist](#8-functional-flow-checklist)

---

## 1. Feature Overview

### 1.1 Purpose

The `AssignContributors` component enables users to assign, manage, edit, and delete contributors to a Key Result (KR) within the OKR (Objectives and Key Results) system. It supports both **Individual** and **Team** goal types and integrates under/over assignment validation, alignment status checking, and target value distribution among contributors.

### 1.2 Component Hierarchy

```
KeyResultAttributes (Drawer)
  └── AssignContributors
        ├── UserAvatarGroup (displays contributor avatars)
        ├── IndividualKr (individual contributor selection flow)
        │     └── ContributorList / AddEditContributorDetail
        ├── TeamsKr (team-based contributor selection flow)
        │     └── ContributorList / AddEditContributorDetail
        ├── AddEditContributorDetail (edit single contributor detail)
        ├── ManageContributorList (manage all existing contributors)
        │     └── KrContributorList
        └── AlertDialog (confirmation modals)
```

### 1.3 Key Capabilities

| Capability | Description |
|---|---|
| Add Contributors | Add individual users or team members as contributors to a KR |
| Manage Contributors | Edit existing contributor target values, dates, and assignments |
| Delete Contributors | Remove contributors with automatic target redistribution |
| Alignment Check | Verify if a user is already aligned to the KR before adding |
| Under/Over Assignment | Detect and alert when contributor targets don't match KR target |
| Group Target | Support group-level target assignments |
| Metric Awareness | Adapt display based on metric type (%, #, Currency, Boolean, NoUnits) |
| Onboarding Callouts | Step-by-step guided onboarding for first-time users |
| Permission Control | Role-based access to add/manage contributors |

---

## 2. Functional Behavior

### 2.1 Rendering Conditions (in KeyResultAttributes)

The `AssignContributors` component renders only when ALL of the following conditions are met:

1. **Objective is NOT private** (`checkObjectiveIsPrivate()` returns `false`)
2. **Goal type is NOT zero** (goalTypeId !== 0 for the objective/OKR)
3. **User has ownership or contributor-only access** — the logged-in user is the objective owner, or `actionType` is `addNewKr`, or `isContributorOnly` is true
4. **A metric is selected** — `selectedMetricDetail?.selectedMetric?.metricId` is truthy

If the objective is private, the user lacks permission (`assignOkr` permission), or the OKR is a private goal where the current user isn't the owner, the component is hidden or replaced with a disabled placeholder.

When no metric is selected, a disabled placeholder with the message `noMetricContributor` is shown instead.

### 2.2 Adding Contributors

#### 2.2.1 Individual Goal Flow (`goalTypeId === 2` or `isContributorOnly === true`)

1. User clicks the **"+ Add Contributor"** button (`onHandleAddUserClick`)
2. `prepareIndividualData()` transforms existing `contributorDetails` into a flat tree node list
3. The `IndividualKr` component opens (popover-based UI)
4. User searches and selects individual employees via `globalSearchAPIWithTeam`
5. For each selected user, `userAligned()` is called to check alignment status via API
6. If the user is already aligned (Pending/Declined/Accepted), a snackbar notification is shown
7. If not aligned, user is added to the selected list with default contributor values
8. On save, `onSaveIndividualContributorsDetailClick()` builds contributor objects and calls `onSaveContributorDetails()`

#### 2.2.2 Team Goal Flow (`goalTypeId === 1`)

1. User clicks the **"+ Add Contributor"** button
2. `getUserTeams()` calls `getOwnerTeamsData` API with `teamId`, `sourceId`, `goalKeyId`, `isMetricChanged`
3. `prepareTeamData()` processes the API response into a hierarchical tree structure:
   - Parent nodes = Teams (organization units)
   - Child nodes = Team members (employees)
   - External contributors = Separate group
4. The `TeamsKr` component opens as a drawer
5. User expands teams and selects individual members or entire teams
6. Already-aligned members appear as disabled checkboxes
7. On save, `onSaveTeamContributorsDetailClick()` builds contributor objects and calls `onSaveContributorDetails()`

### 2.3 Managing Contributors

1. User clicks **"Manage Contributors"** button (`onHandleShowAllContributors`)
2. The `ManageContributorList` component opens in a drawer
3. Displays all existing contributors with editable fields for:
   - Start value
   - Target value
   - Due date
4. The KR owner is always listed first and cannot be deleted
5. Group target toggle available
6. On save, `onSaveContributorDetails()` triggers under/over assignment validation

### 2.4 Editing a Single Contributor

1. User triggers edit via `onDeleteContributor(event, contributor, 'Edit', isGroupTarget)`
2. For Individual goals: `AddEditContributorDetail` form opens inline
3. For Team goals: `TeamsKr` drawer re-opens, scrolling to the specific contributor
4. User modifies values and saves

### 2.5 Deleting Contributors

The `deleteContributorFromKR()` method handles deletion with two paths:

#### Soft Delete (new/unsaved contributors)
- Contributor is removed from local state only
- Target value is redistributed to the KR owner

#### Hard Delete (existing/saved contributors)
- API call: `deleteContributor(goalKeyId=${goalId}&employeeId=${employeeId})`
- On success: contributor removed from state, target redistributed
- On error: snackbar error notification displayed

**Target Redistribution Logic:**
```
1. Calculate: differenceValue = |ownerTarget - ownerStart| - sum(|contributorTarget - contributorStart|)
2. If differenceValue > 0, add to KR owner:
   - Positive flow (start < target): add to owner's targetValue
   - Negative flow (start > target): add to owner's startValue
3. If differenceValue <= 0: no redistribution
```

### 2.6 Under/Over Assignment Validation

When saving contributors, `onSaveContributorDetails()`:

1. Builds payload with all contributor start/target values
2. Calls `underAssign()` API (`POST /underAssigned`)
3. If `deviationValue !== 0` AND not a group target:
   - Shows `underAssignAlert` or `overAssignAlert` modal with deviation amount
   - **User confirms (OK):** Proceeds with save; if over-assigned, excess absorbed by KR owner
   - **User cancels:** Returns to editing with adjusted owner values
4. If `deviationValue === 0` or `isGroupTarget`: proceeds directly with save

### 2.7 Alignment Status Check

`userAligned()` calls the alignment status API:
- **API:** `GET /checkAlignStatus?sourceType=2&sourceId={id}&employeeId={id}&isMetricChange={bool}`
- **Responses:**
  - `isAligned: false` — User can be added
  - `isAligned: true, alignStatus: 1` — Pending: shows info snackbar, user blocked
  - `isAligned: true, alignStatus: 3` — Declined: shows info snackbar, user blocked
  - `isAligned: true, alignStatus: 2` — Already aligned: shows info snackbar, user blocked

---

## 3. UI States

### 3.1 Initial / Empty State

| Condition | UI Rendered |
|---|---|
| No contributors, Team goal | "+" add button + "Contributors" label + disabled "Manage Contributors" + info text: `ifNoContributors` |
| No contributors, Individual goal | "+" add button + "Contributors" label + disabled "Manage Contributors" |
| No metric selected | Greyed-out "+" button + "Contributors" label + message: `noMetricContributor` |
| Goal type is 0 (unset) | Greyed-out "+" button + "Contributors" label + message: `noGoalTypeContributor` |
| Objective is private | Component not rendered |
| No permission (`assignOkr`) | Component not rendered |
| `isLocked` is true | All buttons disabled, component in read-only mode |
| `isDefaultGoalKey` is true | All buttons disabled |

### 3.2 Contributors Present State

| Element | Behavior |
|---|---|
| `UserAvatarGroup` | Displays up to 10 contributor avatars with hover tooltips |
| "+" button (add more) | Visible if user has `assignOkr` permission and `checkTargetValue()` returns true |
| "Manage Contributors" button | Enabled if contributors exist and `checkTargetValue()` is truthy |
| Contributor popover on hover | Shows name, designation, email, progress, start/target values |

### 3.3 Drawer / Popover States

| State | Component | Trigger |
|---|---|---|
| Individual selection open | `IndividualKr` | Click "+" on individual goal |
| Team selection open | `TeamsKr` | Click "+" on team goal |
| Manage list open | `ManageContributorList` | Click "Manage Contributors" |
| Edit contributor inline | `AddEditContributorDetail` | Edit action on individual contributor |
| Delete confirmation modal | `AlertDialog` | Delete action on contributor |
| Under/over assign alert | `AlertDialog` | Save triggers deviation |

### 3.4 CSS Classes & Visual States

| Class | Applied When |
|---|---|
| `add-contributor-open` | Drawer/popover is open or component is locked |
| `no-pointer` | Add/manage buttons when another panel is already open |
| `grey-out-section` | Disabled state for goal type 0 |
| `disabled` | Various disabled states |

---

## 4. Data Flow

### 4.1 Props In (from KeyResultAttributes)

| Prop | Type | Purpose |
|---|---|---|
| `keyData` | object | Original KR data from server |
| `kr` | object | KR-specific details from `goalDetail` |
| `okr` | object | Parent objective details |
| `okrMasterData` | object | Master data (metrics, currencies, assignment types) |
| `keyAttribute` | object | Current KR attribute state (editable) |
| `objectiveDetail` | object | Objective name, owner, goalTypeId, etc. |
| `selectedMetricDetail` | object | `{ selectedMetric, selectedCurrencyDetail }` |
| `contributorDetails` | array | Current list of contributors (state) |
| `setContributorDetails` | function | Setter for contributor list |
| `updateKeyAttrDetail` | function | Updates KR attributes (key-value) |
| `deleteContributor` | function | API call for hard-deleting a contributor |
| `checkAlignStatus` | function | API call to check alignment status |
| `getOwnerTeamsData` | function | API call to fetch team hierarchy |
| `underAssign` | function | API call for under/over assignment check |
| `globalSearchAPIWithTeam` | function | API for searching users |
| `goalTypeId` | number | 1 = Team, 2 = Individual |
| `actionType` | string | `'editKR'` or `'addNewKr'` etc. |
| `isContributorOnly` | boolean | Whether user is contributor-only |
| `isLocked` | boolean | Lock state of the KR |
| `checkTargetValue` | function | Validates start/target values are set and different |
| `updateGroupTargetValue` | function | Toggle group target on key attribute |
| `isKeyResultDrawer` | boolean | true if editing published KR |
| `year` | number | Financial year |
| `objectiveStartDate` | date | Objective start date constraint |
| `objectiveEndDate` | date | Objective end date constraint |

### 4.2 Contributor Object Structure

```typescript
{
  employeeId: number,          // 0 for new, actual ID for existing
  designation: string,
  emailId: string,
  firstName: string,
  lastName: string,
  fullName: string,
  imagePath: string,
  krStatusId: number,          // 1=Pending, 2=Accepted, 3=Declined
  krStatusName: string,
  assignmentTypeId: number,    // 1=Parent, 2=Child
  goalStatusId: number,        // 1=Draft, 2=Public
  goalTypeId: number,          // 1=Team, 2=Individual
  keyResult: string,           // KR description
  score: number,
  startDate: string,
  dueDate: string,
  startValue: number,
  targetValue: number,
  ownStartValue: number,       // Owner's own contribution start
  ownTargetValue: number,      // Owner's own contribution target
  krAssignerMessage: string,   // Message from assigner
  metricName: string,
  currencyName: string,
  objectiveName: string,
  cycleId: number,
  year: number,
  isAddedNew: boolean,         // true if not yet saved to server
  isActive: boolean,
  isKrOwner: boolean,          // true for the KR owner entry
  isExternal: boolean,         // true if from different team
  isTeamSelected: boolean,     // true if entire team selected
  teamId: string | number,
  teamName: string,
  backGroundColorCode: string,
  colorCode: string,
  isGroupTarget: boolean,
  isSelfCreation: boolean,
  isAlreadyAligned: boolean,
  goalId: number,
}
```

### 4.3 State Flow Diagram

```
[User Action] --> [AssignContributors State Update]
                       |
                       v
              [contributorDetails updated]
                       |
                       v
              [updateKeyAttrDetail('contributors', data)]
                       |
                       v
              [keyAttribute updated in KeyResultAttributes]
                       |
                       v
              [Saved via handleDrawerClose('save') in parent]
```

### 4.4 API Integration Summary

| API | Method | Endpoint | Trigger |
|---|---|---|---|
| Get Owner Teams | GET | `/getOwnerTeams?teamId={}&sourceId={}&goalKeyId={}&isMetricChanged={}` | Opening team contributor selection |
| Check Align Status | GET | `/checkAlignStatus?sourceType=2&sourceId={}&employeeId={}&isMetricChange={}` | Before adding a user as contributor |
| Delete Contributor | DELETE | `/contributors?goalKeyId={}&employeeId={}` | Hard deleting an existing contributor |
| Under Assign | POST | `/underAssigned` (body: `{ krStartValue, krTargetValue, underAssignAndOverAssign[] }`) | Saving contributor list |
| Global Search | GET | Search endpoint with team filter | Searching users in individual flow |

---

## 5. Dependencies

### 5.1 External Libraries

| Library | Usage |
|---|---|
| `@material-ui/core` | Box, FormLabel, Typography, TextField, FormControl |
| `react-i18next` | `useTranslation()` for i18n strings |
| `notistack` | `useSnackbar()` for toast notifications |
| `moment` | Date comparisons (`getMinDate`) |

### 5.2 Internal Components

| Component | Path | Purpose |
|---|---|---|
| `OKRButton` | `src/components/Common/OKRButton` | Styled button with icon/text/tooltip |
| `UserAvatarGroup` | `src/components/Common/UserAvatarGroup` | Avatar group display |
| `TeamsKr` | `src/components/Goals/TeamsKr/TeamsKr` | Team contributor selection drawer |
| `IndividualKr` | `src/components/Goals/IndividualKr/IndividualKr` | Individual contributor selection |
| `AddEditContributorDetail` | `src/components/Goals/TeamsKr/AddEditContributorDetail` | Single contributor edit form |
| `ManageContributorList` | `src/components/Goals/TeamsKr/ManageContributorList` | Manage all contributors drawer |
| `AlertDialog` | `src/components/Common/Dialog` | Confirmation modal dialog |

### 5.3 Utility Functions

| Function | Source | Usage |
|---|---|---|
| `formatDate` | `src/config/utils` | Date formatting |
| `getCurrencyIcon` | `src/config/utils` | Currency icon rendering |
| `getFullName` | `src/config/utils` | Full name from first/last name |
| `checkPermission` | `src/config/rolePermission` | Permission checking |
| `getLocalStorageItem` | `src/services/StorageService` | Callout/onboarding state |

### 5.4 Enums Used

| Enum | Value | Meaning |
|---|---|---|
| `Enums.ZERO` | 0 | Default/empty |
| `Enums.ONE` | 1 | Pending status / Percentage metric |
| `Enums.TWO` | 2 | Accepted status / Currency metric |
| `Enums.THREE` | 3 | Declined status / Numbers metric |
| `Enums.FOUR` | 4 | Boolean metric |
| `Enums.FIVE` | 5 | NoUnits metric |
| `Enums.STATUS_SUCCESS` | 200 | API success |
| `Enums.STATUS_BAD_REQUEST` | 400 | API bad request |
| `Enums.STATUS_SERVER_ERROR` | 500 | API server error |
| `Enums.GOAL_STATUS_DRAFT` | 1 | Draft goal status |

---

## 6. Validation Rules

### 6.1 Pre-Conditions for Rendering

| # | Rule | Implementation |
|---|---|---|
| V1 | Metric must be selected before assigning contributors | `selectedMetricDetail?.selectedMetric?.metricId` must be truthy |
| V2 | User must have `assignOkr` permission | `checkPermission(getPermissionResult?.employeePermissions, assignOkr)` |
| V3 | Objective must not be private | `checkObjectiveIsPrivate()` returns false |
| V4 | Goal type must not be 0 (unset) | `goalTypeId !== 0` in parent |

### 6.2 Target Value Validations

| # | Rule | Implementation |
|---|---|---|
| V5 | Start value and target value must not be equal (non-Boolean metrics) | `checkTargetValue()` in KeyResultAttributes: returns true only if `startValue !== targetValue` and at least one is > 0 |
| V6 | Only integers allowed for Numbers metric | Regex: `/^[0-9\b]+$/` |
| V7 | Decimals allowed for Currency metric | Regex: `/^(\d*\.)?\d+$/` |
| V8 | Max length enforced on start/target fields | `Enums.MAX_LENGTH_CURRENT_TARGET` |

### 6.3 Contributor Validations

| # | Rule | Implementation |
|---|---|---|
| V9 | Alignment check before adding a contributor | `userAligned()` API call prevents duplicate alignment |
| V10 | Under/over assignment detection | `underAssign()` API validates total contributor targets vs KR target |
| V11 | KR owner cannot be deleted | Owner entry (`isKrOwner: true`) is always retained |
| V12 | Already-aligned team members shown as disabled | `isAlreadyAligned` flag disables checkbox in tree |
| V13 | Contributor dates must fall within KR date range | Start date >= KR start date, Due date <= KR due date |
| V14 | Empty start/target values default to 0 | `contData.startValue = contData.startValue === '' ? 0 : contData.startValue` |

### 6.4 Permission & State Validations

| # | Rule | Implementation |
|---|---|---|
| V15 | Locked KR disables all contributor actions | `isLocked` prop disables buttons |
| V16 | Default goal key disables contributor actions | `keyAttribute.isDefaultGoalKey` disables buttons |
| V17 | "Manage Contributors" requires valid target | Disabled when `checkTargetValue()` returns false |
| V18 | Cannot open two panels simultaneously | `no-pointer` CSS class applied when a panel is already open |

---

## 7. Error Handling Scenarios

### 7.1 API Error Handling

| Scenario | Error Type | Handling |
|---|---|---|
| Delete contributor API fails (400) | Bad Request | Extracts error messages from `response.data.messageList` and displays each as error snackbar |
| Delete contributor API fails (500) | Server Error | Displays generic `goalAddedFail` error snackbar |
| Get owner teams API returns no data | Empty Response | Sets `teamDetails` to empty array; UI shows empty tree |
| Check align status API error | Network/Server | Not explicitly handled; may throw unhandled error |
| Under assign API fails | Network/Server | Not explicitly handled at the `onSaveContributorDetails` level |

### 7.2 UI Error States

| Scenario | Behavior |
|---|---|
| No metric selected | Shows disabled placeholder: "Please select a measurement metric to assign contributors" |
| Goal type is 0 | Shows disabled placeholder: "Goal type must be set before assigning contributors" |
| No permission | Component not rendered at all |
| User already aligned | Snackbar info notification with alignment status |
| Over-assignment detected | Modal alert with deviation value; user can confirm or cancel |
| Under-assignment detected | Modal alert with deviation value; user can confirm or cancel |

### 7.3 Edge Cases

| Edge Case | Behavior |
|---|---|
| Metric changed with existing contributors | Parent (`KeyResultAttributes`) shows confirmation modal (`AddKRContributor` type); if confirmed, all non-owner contributors removed, start/target values reset to 0 |
| Target value changed on published KR with contributors | Modal alert (`changeTargetValue`) shown before allowing the change |
| Delete last non-owner contributor | `isListEnabled` set to false (manage list closes) |
| Contributor with `isAddedNew: true` deleted | Soft delete only (no API call); target redistributed locally |
| External contributors in team view | Grouped under a separate "external" section in the tree |
| Group target enabled | Under/over assignment check skipped (`isGroupTarget` bypasses deviation check) |
| Become contributor flow (`isBecomeContributor`) | Skips under/over assignment validation entirely |
| Contributor has `isActive: false` | Treated as inactive; visual indication in the list |
| Empty `contributorDetails` on mount | Falls back to `keyData.contributors` if available |

---

## 8. Functional Flow Checklist

### 8.1 Component Initialization

- [ ] Component receives all required props from `KeyResultAttributes`
- [ ] `contributorObject` default is created with correct defaults based on `goalTypeId` and `okr`
- [ ] `useEffect` on mount: if `isAddContributor` is true, auto-opens contributor selection
- [ ] `useEffect` on `actionType === 'editKR'`: updates `selectedContributorDetails` with objective name, goal status, assignment type, and cycle ID
- [ ] `useEffect` on `resetTeamListData`: clears `completeOrgData` to force re-fetch on next open
- [ ] Initial `contributorDetails` populated from `keyAttribute.contributors` or `keyData.contributors`

### 8.2 Rendering Conditions (KeyResultAttributes)

- [ ] Private objective hides the entire contributor section
- [ ] Missing `assignOkr` permission hides the contributor section
- [ ] `goalTypeId === 0` shows disabled placeholder with `noGoalTypeContributor` message
- [ ] Non-owner on non-`addNewKr`/non-`isContributorOnly` hides the section
- [ ] Missing metric shows disabled placeholder with `noMetricContributor` message
- [ ] Valid state renders `AssignContributors` with all props
- [ ] `isDefaultGoalKey` disables all interactive elements
- [ ] `isLocked` disables all interactive elements

### 8.3 Add Contributor - Individual Flow

- [ ] Click "+" button triggers `onHandleAddUserClick`
- [ ] `goalTypeId === 2` (or `isContributorOnly`) triggers individual path
- [ ] `prepareIndividualData()` transforms `contributorDetails` into tree node format
- [ ] `selectedValues` populated with existing contributor employee IDs
- [ ] `IndividualKr` component receives tree data and opens
- [ ] User search calls `globalSearchAPIWithTeam`
- [ ] Selecting a user triggers `userAligned()` alignment check
- [ ] Already-aligned users show appropriate snackbar (Pending/Declined/Already Aligned)
- [ ] Non-aligned users added to selection with default values
- [ ] Save triggers `onSaveIndividualContributorsDetailClick()`
- [ ] Contributor objects built with `assignmentTypeId: 2`, correct status, metric details
- [ ] Empty start/target values default to 0
- [ ] `onSaveContributorDetails()` called with contributor list and type `'individual'`
- [ ] Success snackbar `contributorsAddedMsg` displayed

### 8.4 Add Contributor - Team Flow

- [ ] Click "+" button triggers `onHandleAddUserClick`
- [ ] `goalTypeId === 1` triggers team path
- [ ] `setShowTeamsOkr(true)` opens the team drawer
- [ ] `getUserTeams()` called if `completeOrgData` is empty
- [ ] API call: `getOwnerTeamsData` with teamId, sourceId, goalKeyId, isMetricChanged
- [ ] On API success: `prepareTeamData()` processes response
- [ ] External contributors (`isExternal`) grouped separately
- [ ] Already-aligned members added to `disabledNodes` list
- [ ] Tree structure built with parent (team) and child (member) nodes
- [ ] Existing contributors pre-checked in tree
- [ ] Cached data (`completeOrgData`) reused on subsequent opens
- [ ] `TeamsKr` component receives tree data and opens as drawer
- [ ] User expands teams and selects members
- [ ] Save triggers `onSaveTeamContributorsDetailClick()`
- [ ] Contributor objects built with team details, assignmentTypeId, metric info
- [ ] `onSaveContributorDetails()` called with contributor list and type `'team'`
- [ ] Success snackbar `contributorsAddedMsg` displayed

### 8.5 Under/Over Assignment Validation

- [ ] `onSaveContributorDetails()` builds payload with all contributor start/target values
- [ ] `isBecomeContributor` flow skips validation entirely
- [ ] `isGroupTarget` skips deviation check
- [ ] API call: `underAssign()` (POST)
- [ ] `deviationValue === 0`: proceeds directly to `closeDrawer()`
- [ ] `deviationValue > 0` (over-assigned): shows `overAssignAlert` modal
- [ ] `deviationValue < 0` (under-assigned): shows `underAssignAlert` modal
- [ ] Modal message includes formatted deviation value with correct metric icon
- [ ] User confirms: proceeds with save
- [ ] User cancels with over-assignment: adjusts owner's target and closes
- [ ] User cancels with under-assignment and negative deviation: owner target adjusted by deviation value

### 8.6 Manage Contributors

- [ ] "Manage Contributors" button visible when contributors exist
- [ ] Button disabled when `checkTargetValue()` returns false
- [ ] Button disabled when `isDefaultGoalKey` or `isLocked`
- [ ] Click triggers `onHandleShowAllContributors()` which opens contributor selection + sets `openScreen = 1`
- [ ] `ManageContributorList` drawer opens with `isListEnabled = true`
- [ ] Displays all contributors with editable start/target values and dates
- [ ] KR owner always first in list; cannot be deleted
- [ ] Group target toggle available
- [ ] Sorting by columns supported
- [ ] Save triggers `onSaveContributorDetails()` with type `'manage'`
- [ ] Close updates `contributorDetails` and `keyAttribute.contributors`
- [ ] `isContributorUpdated` set to true on save

### 8.7 Edit Contributor

- [ ] Edit action (`onDeleteContributor(event, contributor, 'Edit', isGroupTarget)`)
- [ ] For Individual goals (`goalTypeId === 2`):
  - [ ] `selectedContributorDetails` set to the contributor
  - [ ] Popover closed, `hideDefaultButton = true`
  - [ ] `AddEditContributorDetail` rendered inline
  - [ ] User edits values and saves via `onSaveContributorDetailClick`
  - [ ] Existing contributor updated in array (not duplicated)
- [ ] For Team goals (`goalTypeId === 1`):
  - [ ] `selectedContributorDetails` set to the contributor
  - [ ] `TeamsKr` drawer opens, scrolling to the specific contributor
  - [ ] Tree data re-fetched with `callTreeNodes(event, contributor.employeeId)`

### 8.8 Delete Contributor

- [ ] Delete action triggers `onDeleteContributor(event, contributor, 'Delete', isGroupTarget)`
- [ ] Confirmation modal shown with appropriate message:
  - [ ] Group target: `deleteKRContributorGroupTarget`
  - [ ] Become contributor / no target: `deleteNewKRContributor`
  - [ ] Has target value: `deleteKRContributor` with formatted target amount
- [ ] User confirms: `deleteContributorFromKR()` called with `hardDelete = true`
- [ ] **New contributor** (`isAddedNew: true`): soft delete only
- [ ] **Existing contributor**: API call `DELETE /contributors?goalKeyId={}&employeeId={}`
- [ ] On API success:
  - [ ] Contributor removed from `contributorDetails`
  - [ ] Target value redistributed to KR owner
  - [ ] `updateKeyAttrDetail('contributors', updatedList)` called
  - [ ] Tree node data updated
  - [ ] If no contributors remain: `isListEnabled = false`
- [ ] On API 400 error: error messages displayed as snackbar
- [ ] On API 500 error: generic error snackbar
- [ ] `isDeleteInProgress` flag prevents concurrent deletes

### 8.9 Target Redistribution on Delete

- [ ] Calculate `isPositiveFlow`: `ownerStart < ownerTarget`
- [ ] Calculate total difference: `|ownerTarget - ownerStart|`
- [ ] Subtract each remaining contributor's `|target - start|`
- [ ] If remainder > 0: add to owner (targetValue for positive flow, startValue for negative)
- [ ] If remainder <= 0: no redistribution
- [ ] Tree node data updated to reflect new owner values

### 8.10 Alignment Status Check

- [ ] `userAligned()` called before adding individual/team contributors
- [ ] API: `GET /checkAlignStatus?sourceType=2&sourceId={}&employeeId={}&isMetricChange={}`
- [ ] `isAligned: false`: user can be added (returns false)
- [ ] `isAligned: true, alignStatus: 1` (Pending): shows info snackbar, returns true
- [ ] `isAligned: true, alignStatus: 3` (Declined): shows info snackbar, returns true
- [ ] `isAligned: true, alignStatus: 2` (Accepted): shows info snackbar, returns true
- [ ] `isAligned: true` (no status): shows generic "already aligned" snackbar, returns true

### 8.11 Onboarding Callouts

- [ ] Callout at index 4 targets `inputRefAssign` (contributor section)
- [ ] Callout at index 5 targets contributor title field in `AddEditContributorDetail`
- [ ] Callout at index 6 targets contributor target field
- [ ] Callout at index 7 targets contributor date field
- [ ] Navigation between callouts via `nextCallout()` / `prevCallout()`
- [ ] Callouts only shown when `showCallouts` is true and `activeOnboardingPanel === 'krDrawer'`
- [ ] Callouts dismissed when contributor actions performed

### 8.12 Metric Change Impact

- [ ] In `KeyResultAttributes`, changing metric with existing contributors shows confirmation modal
- [ ] If editing KR (non-draft): only KR owner retained, all other contributors removed
- [ ] All contributor start/target values reset to 0
- [ ] Metric name and currency name updated on owner entry
- [ ] `isMetricChanged` flag set to true on `keyAttribute`

### 8.13 Date Change Impact

- [ ] In `KeyResultAttributes`, changing KR dates propagates to contributors
- [ ] If editing KR with contributors: each contributor's dates updated
- [ ] Confirmation modal shown before date propagation if contributors exist

### 8.14 Group Target Behavior

- [ ] `isGroupTarget` flag on contributor bypasses under/over assignment check
- [ ] `updateGroupTargetValue()` updates `keyAttribute.isGroupTarget`
- [ ] Group target toggle visible in `ManageContributorList` and `ContributorList`
- [ ] When enabled: contributors share a common target rather than individual splits
- [ ] Delete confirmation message differs for group target: `deleteKRContributorGroupTarget`

### 8.15 Permission & Lock State

- [ ] `isLocked`: all buttons disabled, `add-contributor-open` CSS class applied
- [ ] `isDefaultGoalKey`: all buttons disabled
- [ ] No `assignOkr` permission: "+" add more button hidden (only in avatar section)
- [ ] Imported KR (`importedId > 0`): metric buttons disabled in parent

### 8.16 Snackbar Notifications

- [ ] Contributor added successfully: `contributorsAddedMsg` (success, 5s)
- [ ] Already aligned user: `{name} alreadyAlign` (info, 3s)
- [ ] Pending alignment: `pendingUserMessage {name}` (info, 3s)
- [ ] Declined alignment: `{name} declinedUserMessage` (info, 3s)
- [ ] Delete API 400 error: error message from response (error, 5s)
- [ ] Delete API 500 error: `goalAddedFail` (error, 5s)

### 8.17 Cleanup & Cancel

- [ ] Cancel action (`onHandleCancelClick`): resets `hideDefaultButton`, `isButtonDisable`, `selectedContributorDetails`, clears callouts
- [ ] Close team drawer: `setShowTeamsOkr(false)`
- [ ] Close individual popover: `setAddContributorOpen(false)`
- [ ] Close manage list: `setIsListEnabled(false)`, `setOpenScreen(0)`, `setCurrentScreen(0)`
- [ ] Parent drawer close: calls `handleDrawerClose(event, 'close')`, resets callout panel

---

## Appendix A: i18n Keys Used

| Key | Context |
|---|---|
| `contributorsLabel` | Section label |
| `manageContributor` | Manage button text |
| `addMoreContributors` | Add button tooltip |
| `ifNoContributors` | Empty state for team goals |
| `noMetricContributor` | Placeholder when no metric selected |
| `noGoalTypeContributor` | Placeholder when goal type is 0 |
| `acceptedOkr` | Default KR status name |
| `deleteKRContributor` | Delete confirmation with target value |
| `deleteNewKRContributor` | Delete confirmation for new/no-target contributor |
| `deleteKRContributorGroupTarget` | Delete confirmation for group target |
| `underAssignAlert` | Under-assignment modal |
| `overAssignAlert` | Over-assignment modal |
| `contributorsAddedMsg` | Success notification |
| `alreadyAlign` | Already aligned info |
| `pendingUserMessage` | Pending alignment info |
| `declinedUserMessage` | Declined alignment info |
| `goalAddedFail` | Generic API error |
| `metricChangeAlert` | Metric change with contributors |
| `allContributors` | All contributors will be removed |
| `contributionLost` | Current contribution will be lost |
| `futureCycleMetricUpdate` | Future cycle metric update message |
| `changeTargetValue` | Target value change warning |
| `changeTargetValueGroupTarget` | Target value change warning for group target |

## Appendix B: Style Reference

**Primary SCSS file:** `src/styles/pages/drawer/assignContributorPanel.scss`

Key selectors:
- `.kr-assign-contributor` — Main container
- `.assign-contributor-label` — Header with add/manage buttons
- `.add-more-contri` — Avatar group + add more button
- `.kr-attribute-avatar-list` — Avatar list container
- `.add-contributor-open` — State when drawer/popover is open
- `.kr-no-contributors-text` — Empty state message
