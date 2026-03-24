# Goals Module — MUI v4 → Native HTML + Tailwind CSS Migration

**Branch:** `feature/goals-migration-new`
**Last Updated:** 2026-03-19
**Status: Phase 9 of 10 complete — ~92% done**

---

## Overview

The Goals module is being migrated from **Material-UI v4** to **native HTML elements styled with Tailwind CSS**. The rest of the app remains on MUI v4; this is a Goals-scoped migration only.

### Why
- MUI v4 is unmaintained and blocks React 18 / MUI v5 upgrade paths
- Tailwind gives us predictable, utility-first styling with no runtime JS overhead
- Goals is the highest-traffic module — performance gains here matter most

### Scope
- **In scope:** Everything under `src/components/Goals/`
- **Out of scope:** Other modules (`Admin/`, `Cfr/` at app level, `Dashboard/`, etc.)
- **Bridge components:** Complex shared components keep their MUI internals but are wrapped/isolated

### Build Command
```bash
NODE_OPTIONS="--openssl-legacy-provider --max_old_space_size=4096" npx craco build
```

---

## Migration Strategy

**Inside-out:** Convert shared/utility components first, then feature files.

```
NativeMui wrappers  →  Goals/common/ components  →  Feature TSX files  →  SCSS cleanup
     (done)                   (done)                  (in progress)         (partial)
```

**Key decisions:**
- **Goals-scoped Tailwind config** — `content: ['./src/components/Goals/**/*.{ts,tsx}']` prevents utility class bleed into other modules
- **Hybrid approach** — SCSS class names are preserved in stable sections; Tailwind is used for new/converted sections. This lets us ship incrementally without big-bang rewrites.
- **Drop-in re-exports** — `export { GoalsButton as OKRButton }` means consumer files don't need to change their import paths
- **Bridge pattern** — Complex third-party or cross-module components keep MUI internally but are wrapped in a `#goals-bridge` boundary
- **MUI class compat** — NativeMui wrappers emit select MUI class names (`.Mui-selected`, `.MuiTooltip-arrow`) so existing SCSS rules keep working during the transition

---

## Phase History

| Phase | Description | Files Changed | Status |
|:---:|-------------|:---:|:---:|
| 1 | Replace MUI Box/Typography/Grid with native HTML (`<div>`, `<p>`, `<span>`) | 72 | ✅ Done |
| 2 | Create 15 NativeMui wrapper components using Floating UI for positioning | 30+ | ✅ Done |
| 3 | Fix NativeMui bugs (Floating UI arrow, transitions, ResizeObserver) | 8 | ✅ Done |
| 4 | SCSS audit — document all MUI class selectors; add hybrid Tailwind | 5 | ✅ Done |
| 5 | Create GoalsButton (→ 46 files), GoalsDrawer (→ 15), GoalsPopperMenu (→ 4) | 65 | ✅ Done |
| 6 | Remove 20 dead SCSS rules targeting MuiTouchRipple and removed components | 5 | ✅ Done |
| 7 | Create GoalsDialog (→ 33 files), GoalsDialogComponent (→ 2 files) | 35 | ✅ Done |
| 8 | Create Goals-specific simple shared components (Loader, NoRecord, etc.) | 10+ new | ✅ Done |
| 9 | Create Goals-specific medium shared components (UserAvatarGroup, KrConfidence, etc.) | 4+ new | ✅ Done |
| 10 | Convert 35+ SCSS class names in feature TSX files → Tailwind; final SCSS cleanup | ~76 files | 🔄 Next |

---

## Current Status: Zero MUI Imports, Zero Active MUI Class Names

```bash
# Verify: this should return no results
grep -r "@material-ui" src/components/Goals/

# Verify: zero active MUI class names in TSX (commented-out code doesn't count)
grep -rE 'className.*Mui' src/components/Goals/ --include="*.tsx"

# Verify: zero active MUI CSS selectors in Goals stylesheet
grep -nE '^\s+\.Mui[A-Z]' src/components/Goals/style.scss
```

**Result: 0 files / 0 active occurrences** — The Goals module has:
- Zero direct `@material-ui` imports
- Zero active MUI class names in TSX (2 occurrences are in commented-out JSX)
- Zero active MUI CSS selectors in `style.scss` (all replaced with `/* Removed: ... */` comments)

All MUI-dependent rendering goes through bridge components that live outside the Goals tree.

---

## Component Status

### Goals/common/ — 17 Components (All Migrated)

| Component | Replaces | Consumer Files | Notes |
|-----------|----------|:--------------:|-------|
| **GoalsButton** | `OKRButton` | 46 | Re-exported as `OKRButton` for drop-in compat |
| **GoalsDrawer** | `OKRDrawer` | 15 | Native CSS transform + transition; re-exported |
| **GoalsDialog** | `Common/Dialog AlertDialog` | 33 | Native flex/fixed backdrop, no MUI Portal |
| **GoalsDialogComponent** | `Admin/DialogComponent` | 2 | Full native rewrite |
| **GoalsPopperMenu** | `PopperMenu` | 4 | Uses NativePopper + NativeGrow + NativePaper |
| **GoalsProgressLabel** | Inline MUI Badge/Typography | — | Simple styled badge |
| **GoalsDeltaKrPopper** | Inline MUI Popper | — | Uses NativePopper + NativeTooltip |
| **GoalsLoader** | `Common/Loader` | 3 | Native animated progress bar |
| **GoalsNoRecord** | `Common/NoRecord` | 2 | Uses `AnimatedIcon` bridge (light) |
| **GoalsNoSearchRecord** | `Common/NoSearchRecord` | 6 | Pure native |
| **GoalsInformationMessage** | Inline MUI Tooltip | 3 | Uses NativeTooltip |
| **GoalsCommonMessages** | `Common/CommonMessages` | 2 | Uses NativeCollapse |
| **GoalsNumberFormat** | `react-number-format` wrapper | 3 | Thin wrapper (no MUI) |
| **GoalsCallOutTooltip** | `CallOutTooltip` | 2 | Uses NativePopper + GoalsDialog |
| **GoalsKrConfidence** | `KrConfidence` | 3 | Radio group with emoji icons, GoalsButton |
| **GoalsListTooltip** | `ListTooltip` | 3 | Text overflow detection + NativePopper |
| **GoalsUserAvatarGroup** | `UserAvatarGroup` | 8 | Native avatar circles; ContributorsListPopover is a bridge |

### Goals/utils/NativeMui.tsx — 15 Wrappers (All Tailwind)

These are drop-in replacements for MUI components using native HTML + Tailwind. They accept the same props as their MUI counterparts.

| Wrapper | Replaces | Implementation Notes |
|---------|----------|----------------------|
| **NativeCheckbox** | `Checkbox` | Custom SVG icons; `data-checked` attribute |
| **NativeSwitch** | `Switch` | Tailwind toggle: `relative inline-flex h-[38px] w-[58px]` |
| **NativeFormControlLabel** | `FormControlLabel` | `inline-flex items-center gap-2` |
| **NativeSlider** | `Slider` | Rail/track/thumb as inline spans; click+drag handlers |
| **NativeCollapse** | `Collapse` | Height animation via `requestAnimationFrame` |
| **NativeChip** | `Chip` | `inline-flex items-center rounded-full` + delete button |
| **NativePopper** | `Popper` | Floating UI `useFloating` for positioning |
| **NativeGrow** | `Grow` | CSS opacity/scale transition wrapper |
| **NativePaper** | `Paper` | `bg-white rounded shadow-md` |
| **NativeTabs** | `Tabs` | `ResizeObserver` indicator; `flex` container |
| **NativeTab** | `Tab` | Watches `.Mui-selected` class for active state |
| **NativeTablePagination** | `TablePagination` | `flex items-center justify-end` + arrow icons |
| **NativeSkeleton** | `Skeleton` | `bg-gray-200 animate-pulse rounded` |
| **NativeAvatarGroup** | `AvatarGroup` | `flex -space-x-2` |
| **NativeTooltip** | `Tooltip` | Floating UI with arrow; emits `MuiTooltip-arrow` for SCSS compat |

### Feature TSX Files

| Metric | Count |
|--------|-------|
| Total TSX/TS files in Goals/ | 103 |
| Subdirectories | 13 |
| `@material-ui` imports | **0** |
| Files using Goals/common/ components | 76+ |
| Active SCSS class names (kebab-case) | ~35 |

---

## What Remains

### 1. Active MUI Selectors in `Goals/style.scss`

**✅ RESOLVED (2026-03-19)** — All active MUI CSS selectors have been removed:

| Selector | Resolution |
|----------|-----------|
| `.search-dialog .MuiDialog-*` | Removed — `Goals/index.tsx` already uses native HTML + Tailwind |
| `.search-dialog.signalR` block | Removed — no TSX file uses this class combination |
| `.goal-okr-filter .MuiAvatar-root` | Removed — `GoalOkrFilter` uses native `<span>`, no MUI avatar |
| `.goal-okr-filter .MuiTypography-body1` | Removed — filter chips use native `<span>` |
| `.kr-attribute-avatar-list .MuiAvatarGroup-avatar` | Removed — `GoalsUserAvatarGroup` uses Tailwind `-space-x-2` |
| `.nudge-bar .MuiTypography-root` | Removed — `OkrCard` uses `<p className='text-okr-h6'>` |

### 2. Remaining MUI Class Name References in TSX

**✅ RESOLVED (2026-03-19)** — All active MUI class names removed from NativeMui.tsx:

- `MuiTooltip-popperArrow` → replaced with `data-has-arrow='true'` attribute
- `MuiTooltip-arrow` → replaced with `data-tooltip-arrow='true'` attribute

**Note:** `OkrCard.tsx` contains 2 lines with `MuiTypography-body2` but they are inside a `{/* ... */}` commented-out JSX block and do not render.

### 3. SCSS → Tailwind in Feature TSX Files (~35 class names)

The feature files (OkrListing, CreateObjective, etc.) still use kebab-case SCSS class names for layout and spacing. These should be replaced with Tailwind utilities file-by-file.

**Active SCSS classes used in Goals TSX:**

| Class | Used In | Notes |
|-------|---------|-------|
| `.okr-field-actions` | 22+ files | Button group containers |
| `.popper-menu-list` / `.okr-list-popper-menu` | 8+ files | Popper menu lists |
| `.goal-okr-filter` | Multiple | OKR filter chip area |
| `.my-obj-listing` | OkrListing | Objective list wrapper |
| `.kr-assign-contributor` | Multiple | KR contributor section |
| `.kr-contributor-listing` | Multiple | Contributor list table |
| `.search-dialog` | Multiple | Search dialog container |
| `.pad-container` | Multiple | Padding wrapper |
| `.alignment-map-filter` | Multiple | Alignment map filter |
| `.team-filter-list-menu` | Multiple | Team filter menu |
| … and ~25 more | — | See `style.scss` |

**Conversion priority (by file size):**
1. `OkrListing/index.tsx` — 2,750 lines
2. `OkrListing/ObjectiveList.tsx` — 2,165 lines
3. `Goals/index.tsx` — 990 lines
4. `OkrCard.tsx` — 946 lines
5. Remaining files alphabetically

### 4. External Bridge Components (Intentional — No Change Needed)

These components live outside `Goals/` or are too complex to rewrite. They keep their MUI internals. Their output is visually isolated from Goals-scoped Tailwind.

| Component | Used In Goals | Strategy | Reason |
|-----------|:---:|----------|--------|
| **ContributorsListPopover** | GoalsUserAvatarGroup | Bridge | Complex popover with MUI internals |
| **CkEditor** | Cfr, WeeklyCheckIns, CreateObjective | Bridge | Third-party rich text editor |
| **AnimatedIcon** | GoalsNoRecord | Bridge | Lightweight, low risk |
| **OkrProgressBar** | Multiple | Bridge | MUI LinearProgress dependency |
| **OKRListProgressBar** | OkrListing | Bridge | Same as above |
| **GlobalSearch** | Multiple | Bridge | Third-party typeahead |
| **ReactDateRangePicker** | Multiple | Bridge | Third-party calendar |
| **OkrPopperMenu** | Multiple | Bridge | 1,269 LOC — too complex to rewrite now |
| **KrConfidence / KrWeight** | Multiple | Bridge | Radio groups with MUI |
| **CallOutTooltip** | Multiple | Bridge | Onboarding tooltip |
| **CycleDropdownQuickLinks** | 1 file | Bridge | Complex dropdown |
| **CreateAlignOkr** | 5 files | Bridge | Cross-module feature |
| **Feedback** | 3 files | Bridge | App-wide system |

---

## Tailwind Configuration

**File:** `tailwind.config.js`
**Scope:** `content: ['./src/components/Goals/**/*.{ts,tsx,jsx}']`

### Custom Color Tokens (40+)
```
okr-primary: #0664b1       — primary blue
okr-completed: #0cbc74     — green for on-track
okr-on-track: #008000      — dark green
okr-lagging: #ff9401       — orange warning
okr-priority-low/medium/high
okr-bg-form/info/teamstag/tag/dot/…
okr-border-tile/info/krscore
okr-text-selection/info/teamtag
```

### Custom Typography
```
okr-page-head: 32px    okr-tile-head: 28px
okr-h1: 26px           okr-h2: 20px
okr-h4: 16px           okr-h6: 12px
okr-base: 14px (default body)
okr-subtitle2: 10px
```

### Custom Line Heights
```
okr-1: 30px   okr-2: 22px   okr-3: 20px   okr-4: 18px   okr-5: 16px
```

---

## Next Steps (Prioritized)

### High Priority
1. **Convert `.search-dialog` MUI selectors** — Replace `MuiDialog-*` selectors in `style.scss` lines 404–443 and 564–607 with native CSS or Tailwind classes inside the component using GoalsDialog
2. **Clean up filter avatar/text** — Remove `.goal-okr-filter .MuiAvatar-root` (lines 250–253) and `.MuiTypography-body1` (lines 278–279) from `style.scss`; apply sizes inline in the component

### Medium Priority
3. **Replace SCSS classes in feature TSX files** — Work through files in priority order (OkrListing/index.tsx first). For each file: find all kebab-case class names, look up the SCSS rules, replace with equivalent Tailwind utilities
4. **Remove MUI class refs in NativeMui tooltip** — Replace `MuiTooltip-popperArrow` and `MuiTooltip-arrow` with `data-tooltip-arrow` / `data-tooltip-popper` attributes; update the 2 SCSS rules that target them

### Low Priority / Future
5. **OkrPopperMenu decision** — This 1,269-line component is the largest remaining MUI dependency inside Goals. Options: (a) create GoalsPopperMenu as a full rewrite, (b) wrap in bridge and leave, (c) refactor incrementally
6. **SCSS comment cleanup** — Remove 34 inline `/* Removed */` comment blocks from `style.scss` once the migration is verified stable
7. **Goals-scope audit** — Final audit confirming zero MUI class names emitted by any Goals component (except bridge wrappers)

---

## Verification Commands

```bash
# 1. Full build — must pass with zero errors
NODE_OPTIONS="--openssl-legacy-provider --max_old_space_size=4096" npx craco build

# 2. Confirm zero @material-ui imports in Goals
grep -r "@material-ui" src/components/Goals/

# 3. Count remaining MUI class refs in Goals TSX
grep -rE 'className.*Mui' src/components/Goals/ --include="*.tsx"
# Expected: 2 (NativeMui.tsx tooltip arrows only)

# 4. Count active SCSS MUI selectors in Goals stylesheet
grep -E '\.(Mui|MuiButton|MuiDialog|MuiAvatar|MuiTypography)' src/components/Goals/style.scss
# Expected: 8 lines (the 6 selector blocks listed above)

# 5. List all Goals common components
ls src/components/Goals/common/
# Expected: 17 files
```

---

## File Index

| File | Purpose | Size |
|------|---------|------|
| `src/components/Goals/utils/NativeMui.tsx` | 15 MUI component replacements | 19.9 KB |
| `src/components/Goals/common/GoalsButton.tsx` | Button (→ 46 files) | 2.8 KB |
| `src/components/Goals/common/GoalsDrawer.tsx` | Drawer (→ 15 files) | 8.8 KB |
| `src/components/Goals/common/GoalsDialog.tsx` | Dialog (→ 33 files) | 4.9 KB |
| `src/components/Goals/common/GoalsDialogComponent.tsx` | DialogComponent (→ 2 files) | 7.5 KB |
| `src/components/Goals/common/GoalsPopperMenu.tsx` | PopperMenu (→ 4 files) | 2.3 KB |
| `src/components/Goals/common/GoalsUserAvatarGroup.tsx` | AvatarGroup (→ 8 files) | 8.7 KB |
| `src/components/Goals/style.scss` | Goals-scoped SCSS | 608 lines |
| `src/components/Goals/tailwind.css` | Tailwind entry point | 62 B |
| `tailwind.config.js` | Tailwind config (Goals-scoped) | — |
| `src/components/Goals/OkrListing/index.tsx` | Largest feature file | 2,750 lines |
| `src/components/Goals/OkrListing/ObjectiveList.tsx` | Second largest | 2,165 lines |
