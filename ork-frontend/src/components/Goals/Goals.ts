/**
 * Goals public barrel export (Phase 2G).
 *
 * Import the Goals module and its public surface from here:
 *
 *   import { Goals, GoalsButton, OKRButton } from 'src/components/Goals/Goals';
 *   import type { GoalsStoreAdapter } from 'src/components/Goals/Goals';
 *
 * one-guru (Phase 3): adjust the import path to
 *   'src/features/okr/goals/Goals'
 */

// ── Root component ──────────────────────────────────────────────────────────
export { Goals } from './index';

// ── Store adapter interface (host-app contract) ──────────────────────────────
export type { GoalsStoreAdapter } from './store/GoalsStoreAdapter';

// ── Adapter implementations ──────────────────────────────────────────────────
export { useOneGuruAdapter } from './store/oneGuruAdapter';

// ── Shared UI components (usable outside Goals) ──────────────────────────────
export { GoalsButton, OKRButton } from './common/GoalsButton';
export { OKRDrawer } from './common/GoalsDrawer';
export { PopperMenu } from './common/GoalsPopperMenu';
export { default as AlertDialog } from './common/GoalsDialog';
export { DialogComponent } from './common/GoalsDialogComponent';

// ── Utilities ────────────────────────────────────────────────────────────────
export {
	getUserDetails,
	getCurrentUserDetails,
	getUserName,
	getFullName,
	getRandomBackgroundColor,
	getRandomColor,
} from './utils/goalUtils';
export {
	getLocalStorageItem,
	setLocalStorageItem,
	removeLocalStorageItem,
} from './utils/storage';
export { Enums } from './config/enums';
export { HOME, USER_VIEW, TEAM_VIEW, PEOPLEMAPS, SECRET_LOGIN } from './config/routes';
